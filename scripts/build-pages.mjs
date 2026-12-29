import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import JavaScriptObfuscator from 'javascript-obfuscator';
import { parse as parseHtml } from 'parse5';
import { minify as minifyJavaScript } from 'terser';
import { ORIGINAL_FONT, prepareFonts } from './fonts.mjs';

const projectRoot = await fs.realpath(fileURLToPath(new URL('../', import.meta.url)));
const outputDir = path.join(projectRoot, '.pages-build');
const args = process.argv.slice(2);
if (args.length > 1 || (args.length && !['.', 'dist'].includes(args[0]))) {
  throw new Error('Usage: npm run build:pages -- [.|dist]');
}

// The local editor stores its site under dist. The public repository stores it at its root.
const sourceName = args[0] ?? (existsSync(path.join(projectRoot, 'dist', 'index.html')) ? 'dist' : '.');
const sourceDir = path.resolve(projectRoot, sourceName);
if (await fs.realpath(sourceDir) !== sourceDir || !existsSync(path.join(sourceDir, 'index.html'))) {
  throw new Error(`Expected a regular website directory with index.html: ${sourceDir}`);
}

const buildFiles = new Set(['node_modules', 'scripts', 'package.json', 'package-lock.json', 'dist']);

function hash(content) {
  return createHash('sha256').update(content).digest('hex');
}

// Keep the requested reference brush kernels and settings intact in both the
// editable source and the obfuscated publishing copy.
const fluidReferenceLock = JSON.parse(await fs.readFile(
  path.join(projectRoot, 'scripts/hero-fluid-reference-lock.json'), 'utf8'));
function verifyFluidReference(content, label) {
  const context = vm.createContext({ window: {} });
  new vm.Script(content.toString('utf8'), { filename: label }).runInContext(context, { timeout: 1000 });
  const reference = context.window.HeroInkReference;
  if (!reference || JSON.stringify(reference.options) !== JSON.stringify(fluidReferenceLock.options)) {
    throw new Error(`Reference fluid settings changed: ${label}`);
  }
  for (const [name, digest] of Object.entries(fluidReferenceLock.shaders)) {
    if (typeof reference.shaders[name] !== 'string' || hash(reference.shaders[name]) !== digest) {
      throw new Error(`Reference fluid shader changed: ${label} (${name})`);
    }
  }
}
verifyFluidReference(await fs.readFile(path.join(sourceDir, 'hero-fluid-reference.js')),
  'hero-fluid-reference.js');
const fluidRuntimeSource = await fs.readFile(path.join(sourceDir, 'ink-engine.js'), 'utf8');
for (const [name, digest] of Object.entries(fluidReferenceLock.core)) {
  const start = `/* reference-core:${name}:start */`;
  const end = `/* reference-core:${name}:end */`;
  const content = fluidRuntimeSource.split(start)[1]?.split(end)[0];
  if (!content || hash(content) !== digest) {
    throw new Error(`Original reference brush class changed: ${name}`);
  }
}

async function listSourceFiles(directory = sourceDir, prefix = '') {
  const files = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.') && entry.name !== '.nojekyll') continue;
    if (!prefix && sourceDir === projectRoot && buildFiles.has(entry.name)) continue;

    const relative = prefix + entry.name;
    if (entry.isSymbolicLink()) throw new Error(`Unexpected symbolic link: ${relative}`);
    if (entry.isDirectory()) {
      files.push(...await listSourceFiles(path.join(directory, entry.name), `${relative}/`));
    } else if (entry.isFile()) {
      files.push(relative);
    }
  }
  return files.sort();
}

async function obfuscateJavaScript(source, name, module = false) {
  const compressed = await minifyJavaScript(source, {
    module,
    compress: { toplevel: false },
    mangle: { toplevel: false },
    format: { comments: /@license|@preserve|^!/, inline_script: true },
    sourceMap: false
  });
  if (!compressed.code) return '';

  // Keep global interfaces and property names intact for the site's scripts and browser APIs.
  // Avoid heavyweight transforms in the animation frame callbacks.
  const nameHash = hash(name);
  const result = JavaScriptObfuscator.obfuscate(compressed.code, {
    target: 'browser-no-eval',
    compact: true,
    seed: Number.parseInt(nameHash.slice(0, 8), 16) || 1,
    identifiersPrefix: `_0x${nameHash.slice(0, 6)}_`,
    identifierNamesGenerator: 'mangled-shuffled',
    renameGlobals: false,
    renameProperties: false,
    controlFlowFlattening: false,
    deadCodeInjection: false,
    debugProtection: false,
    selfDefending: false,
    stringArray: source.length >= 3000,
    stringArrayEncoding: [source.length >= 6500 ? 'base64' : 'none'],
    stringArrayThreshold: 0.35,
    stringArrayCallsTransform: false,
    stringArrayRotate: false,
    stringArrayWrappersCount: 1,
    stringArrayWrappersChainedCalls: false,
    splitStrings: false,
    transformObjectKeys: false,
    sourceMap: false
  }).getObfuscatedCode();

  // Shorten the generated local names again without folding the encoded string lookups.
  const published = await minifyJavaScript(result, {
    module,
    compress: false,
    mangle: { toplevel: false },
    format: { comments: /@license|@preserve|^!/, inline_script: true },
    sourceMap: false
  });
  if (!module) new vm.Script(published.code, { filename: name });
  return published.code;
}

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
  if (node.content) yield* elements(node.content);
}

function versionedAssetUrl(value, htmlFile, versions) {
  const base = new URL(htmlFile, 'https://pages-build.invalid/');
  const url = new URL(value, base);
  if (url.origin !== base.origin) return null;

  const version = versions.get(decodeURIComponent(url.pathname.slice(1)));
  if (!version) return null;
  url.searchParams.set('v', version);
  return value.split(/[?#]/, 1)[0] + url.search + url.hash;
}

async function transformHtml(source, name, versions) {
  const document = parseHtml(source, { sourceCodeLocationInfo: true, scriptingEnabled: false });
  const replacements = [];
  let inlineIndex = 0;

  for (const node of elements(document)) {
    const location = node.sourceCodeLocation;
    if (!location) continue;
    const attributes = Object.fromEntries(node.attrs.map(({ name, value }) => [name, value]));

    // Update local JS/CSS URLs using the published bytes to invalidate older browser caches.
    const assetAttribute = node.tagName === 'script' ? 'src' : node.tagName === 'link' ? 'href' : null;
    if (assetAttribute && attributes[assetAttribute]) {
      const versioned = versionedAssetUrl(attributes[assetAttribute], name, versions);
      if (versioned) {
        const { startOffset, endOffset } = location.attrs[assetAttribute];
        const escaped = versioned.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
        replacements.push({ startOffset, endOffset, value: `${assetAttribute}="${escaped}"` });
      }
    }

    const type = (attributes.type ?? '').trim().toLowerCase().split(';', 1)[0];
    const isJavaScript = !type || type === 'module' || /^(text|application)\/(java|ecma)script$/.test(type);
    if (node.tagName === 'script' && !attributes.src && isJavaScript && location.endTag) {
      const startOffset = location.startTag.endOffset;
      const endOffset = location.endTag.startOffset;
      const code = await obfuscateJavaScript(source.slice(startOffset, endOffset), `${name}#${++inlineIndex}`, type === 'module');
      replacements.push({ startOffset, endOffset, value: code.replace(/<\/script/gi, match => `<\\/${match.slice(2)}`) });
    }
  }

  // Apply offsets backwards to keep all remaining positions valid.
  for (const { startOffset, endOffset, value } of replacements.sort((a, b) => b.startOffset - a.startOffset)) {
    source = source.slice(0, startOffset) + value + source.slice(endOffset);
  }

  // Preserve the document's whitespace, SVG markup and inline styles exactly.
  // Only JavaScript bodies and cache-busting asset URLs have been replaced.
  return source;
}

const existingOutput = await fs.lstat(outputDir).catch(error => {
  if (error.code !== 'ENOENT') throw error;
  return null;
});
if (existingOutput) {
  if (!existingOutput.isDirectory() || existingOutput.isSymbolicLink() || await fs.realpath(outputDir) !== outputDir) {
    throw new Error(`Refusing to replace an unexpected output path: ${outputDir}`);
  }
  await fs.rm(outputDir, { recursive: true });
}
await fs.mkdir(outputDir);

const sourceFiles = await listSourceFiles();
const fontPlan = await prepareFonts(sourceDir, sourceFiles);
const sourceHashes = new Map();
const versions = new Map();
const htmlFiles = [];
const sizes = [];

// All transformation takes place inside the disposable output directory.
for (const name of sourceFiles) {
  const original = await fs.readFile(path.join(sourceDir, name));
  const digest = hash(original);
  if (fontPlan.sourceChecks.has(name) && fontPlan.sourceChecks.get(name) !== digest) {
    throw new Error(`Source changed during font preparation: ${name}`);
  }
  sourceHashes.set(name, digest);
  if (name.endsWith('.map') || name === ORIGINAL_FONT) continue;

  const destination = path.join(outputDir, name);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  await fs.writeFile(destination, original);

  if (/\.html?$/i.test(name)) {
    htmlFiles.push(name);
    continue;
  }

  let published = original;
  if (/\.(js|mjs)$/i.test(name) && !/\.min\.js$/i.test(name)) {
    published = Buffer.from(await obfuscateJavaScript(original.toString('utf8'), name, name.endsWith('.mjs')));
  } else if (name === 'style.css') {
    // Replace only the original MiSans font-face with the official webfont ranges.
    published = Buffer.from(fontPlan.css);
  }

  // All layout rules and the remaining stylesheets retain their editable formatting.

  if (published !== original) {
    if (name === 'hero-fluid-reference.js') verifyFluidReference(published, 'published hero-fluid-reference.js');
    await fs.writeFile(destination, published);
    sizes.push({ file: name, source: original.length, published: published.length });
  }
  if (/\.(js|mjs|css)$/i.test(name)) versions.set(name, hash(published).slice(0, 12));
}

for (const [name, data] of fontPlan.files) {
  const destination = path.join(outputDir, name);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  await fs.writeFile(destination, data);
}

for (const name of htmlFiles) {
  const destination = path.join(outputDir, name);
  const original = await fs.readFile(destination, 'utf8');
  const published = await transformHtml(original, name, versions);
  await fs.writeFile(destination, published);
  sizes.push({ file: name, source: Buffer.byteLength(original), published: Buffer.byteLength(published) });
}

await fs.writeFile(path.join(outputDir, '.nojekyll'), '');

// Refuse to publish if any of the original website files changed during the build.
const finalFiles = await listSourceFiles();
if (finalFiles.length !== sourceFiles.length || finalFiles.some((name, index) => name !== sourceFiles[index])) {
  throw new Error('Source file list changed during build. Please run the build again.');
}
for (const name of finalFiles) {
  const current = await fs.readFile(path.join(sourceDir, name));
  if (hash(current) !== sourceHashes.get(name)) throw new Error(`Source changed during build: ${name}`);
}

console.table(sizes);
console.log(`Verified ${sourceFiles.length} unchanged source files. Publish directory: .pages-build`);
