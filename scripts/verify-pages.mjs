import assert from 'node:assert/strict';
import { createReadStream, existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = fileURLToPath(new URL('../', import.meta.url));
const sourceDir = existsSync(path.join(root, 'dist', 'index.html')) ? path.join(root, 'dist') : root;
const publishedDir = path.join(root, '.pages-build');
const externalUrl = process.argv[2];

const mimeTypes = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.ttf': 'font/ttf', '.woff2': 'font/woff2'
};

async function serve(directory) {
  const resolved = path.resolve(directory);
  const server = http.createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      const filename = path.resolve(resolved, `.${pathname === '/' ? '/index.html' : pathname}`);
      if (!filename.startsWith(resolved + path.sep) || !(await fs.stat(filename)).isFile()) {
        throw new Error('File not found');
      }
      response.writeHead(200, {
        'Content-Type': mimeTypes[path.extname(filename)] ?? 'application/octet-stream',
        'Cache-Control': 'no-store'
      });
      createReadStream(filename).pipe(response);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return { server, url: `http://127.0.0.1:${server.address().port}/` };
}

const viewports = [
  { width: 2560, height: 1346 },
  { width: 1707, height: 898 },
  { width: 1512, height: 900 },
  { width: 1280, height: 720 },
  { width: 820, height: 1024 },
  { width: 761, height: 820 },
  { width: 701, height: 800 },
  { width: 390, height: 844, phone: true },
  { width: 360, height: 640, phone: true }
];

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  await page.waitForTimeout(120);
}

async function load(page, url, errors) {
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400 && new URL(response.url()).origin === new URL(url).origin) {
      errors.push(`${response.status()} ${new URL(response.url()).pathname}`);
    }
  });
  const response = await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  assert(response?.ok(), `Unable to open ${url}`);
  await page.waitForFunction(() => !document.documentElement.classList.contains('is-site-loading') &&
    !document.documentElement.classList.contains('footer-bird-loading') &&
    getComputedStyle(document.querySelector('.site-loader')).display === 'none', null, { timeout: 30000 });
  await settle(page);
}

async function snapshot(page) {
  return page.evaluate(() => {
    const properties = [
      'display', 'position', 'visibility', 'boxSizing', 'fontFamily', 'fontSize', 'fontWeight',
      'fontStyle', 'lineHeight', 'letterSpacing', 'whiteSpace', 'gap', 'gridTemplateColumns',
      'gridTemplateRows', 'padding', 'margin', 'alignItems', 'justifyContent', 'objectFit',
      'borderRadius', 'color', 'backgroundColor'
    ];
    const number = value => Math.round(value * 64) / 64;
    const rect = value => [value.x, value.y, value.width, value.height].map(number);
    const bounds = element => rect(element.getBoundingClientRect());
    const elements = [document.body, ...document.body.querySelectorAll('*')].filter(element =>
      (element instanceof HTMLElement || element instanceof SVGSVGElement) &&
      !element.closest('.site-loader') && !element.matches('script, style, template'));

    const layout = elements.map(element => {
      const style = getComputedStyle(element);
      const lines = [];
      for (const node of element.childNodes) {
        if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        lines.push(...Array.from(range.getClientRects(), rect));
      }
      return {
        label: `${element.localName}${element.id ? '#' + element.id : ''}${element.classList.length ? '.' + element.classList[0] : ''}`,
        box: bounds(element),
        styles: properties.map(property => style[property]),
        lines
      };
    });

    return {
      pageSize: [document.documentElement.scrollWidth, document.documentElement.scrollHeight, window.scrollY],
      layout,
      icons: Array.from(document.querySelectorAll('.tool-mark img'), image => bounds(image).slice(2)),
      footerAvatar: bounds(document.querySelector('.footer-avatar')).slice(2),
      footerTitle: getComputedStyle(document.querySelector('.footer-quote')).fontSize
    };
  });
}

function equalNumbers(expected, actual, label) {
  assert.equal(actual.length, expected.length, label);
  expected.forEach((value, index) => {
    assert(Math.abs(value - actual[index]) <= .25,
      `${label}: expected ${expected.join(', ')}, got ${actual.join(', ')}`);
  });
}

async function compareLayout(reference, published, label) {
  const [expected, actual] = await Promise.all([snapshot(reference), snapshot(published)]);
  try {
    equalNumbers(expected.pageSize, actual.pageSize, `${label} page dimensions and scroll`);
    assert.equal(actual.layout.length, expected.layout.length, `${label} number of layout elements`);
    for (const [index, original] of expected.layout.entries()) {
      const generated = actual.layout[index];
      assert.equal(generated.label.split('.')[0], original.label.split('.')[0], `${label} element ${index}`);
      equalNumbers(original.box, generated.box, `${label} ${original.label} bounds`);
      assert.deepEqual(generated.styles, original.styles, `${label} ${original.label} computed style`);
      assert.equal(generated.lines.length, original.lines.length, `${label} ${original.label} text lines`);
      original.lines.forEach((line, i) => equalNumbers(line, generated.lines[i], `${label} ${original.label} text line ${i + 1}`));
    }
  } catch (error) {
    console.error(JSON.stringify({
      reference: { icons: expected.icons, footerAvatar: expected.footerAvatar, footerTitle: expected.footerTitle },
      published: { icons: actual.icons, footerAvatar: actual.footerAvatar, footerTitle: actual.footerTitle }
    }));
    throw error;
  }
  return expected.layout.length;
}

async function compareStyleRules(reference, published, label) {
  const rules = page => page.evaluate(() => Array.from(document.styleSheets, sheet =>
    Array.from(sheet.cssRules, rule => rule.cssText)));
  const [expected, actual] = await Promise.all([rules(reference), rules(published)]);
  assert.equal(actual.length, expected.length, `${label} stylesheet count`);
  for (const [index, sheet] of expected.entries()) {
    assert.equal(actual[index].length, sheet.length, `${label} stylesheet ${index} rule count`);
    for (const [ruleIndex, rule] of sheet.entries()) {
      assert(actual[index][ruleIndex] === rule, `${label} stylesheet ${index}, rule ${ruleIndex} was altered`);
    }
  }
}

async function moveTo(pages, scrollY) {
  await Promise.all(pages.map(async page => {
    await page.evaluate(top => window.scrollTo({ top, behavior: 'instant' }), scrollY);
    await settle(page);
  }));
}

async function testScrollIndicator(page, label) {
  await page.bringToFront();
  const indicator = page.locator('#page-scrollbar');
  assert(await indicator.evaluate(element => {
    const style = getComputedStyle(element);
    return !element.hidden && style.pointerEvents === 'none' && style.mixBlendMode === 'difference' &&
      element.tabIndex === -1 && element.getAttribute('aria-hidden') === 'true';
  }), `${label} passive scroll indicator with difference blending`);

  const position = await page.evaluate(() => Math.round((document.documentElement.scrollHeight - innerHeight) * .3));
  await moveTo([page], position);
  await page.waitForFunction(() => document.querySelector('#page-scrollbar').classList.contains('is-visible'));
  const thumb = await page.locator('.page-scrollbar-thumb').boundingBox();
  const x = thumb.x + thumb.width / 2;
  const y = thumb.y + thumb.height / 2;
  assert(await page.evaluate(({ x, y }) => !document.elementFromPoint(x, y)?.closest('#page-scrollbar'), { x, y }),
    `${label} pointer can pass through the indicator`);

  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, Math.min(page.viewportSize().height - 20, y + 120), { steps: 5 });
  await page.mouse.up();
  await page.mouse.click(x, Math.min(page.viewportSize().height - 10, thumb.y + thumb.height + 100));
  await settle(page);
  assert(Math.abs(await page.evaluate(() => window.scrollY) - before) <= 1, `${label} pointer drag and track click leave the scroll position alone`);

  await page.mouse.wheel(0, 300);
  await page.waitForFunction(previous => window.scrollY > previous + 100, before);
  await page.waitForFunction(() => !document.querySelector('#page-scrollbar').classList.contains('is-visible'), null, { timeout: 5000 });
}

async function testPhone(pages, label) {
  for (const page of pages) {
    assert(await page.locator('#page-scrollbar').evaluate(element => element.hidden), `${label} native touch scrolling`);
    const trigger = page.locator('.menu-trigger');
    await trigger.click();
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true', `${label} open menu`);
    await page.locator('#theme-toggle').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark', `${label} theme switch`);
    await page.locator('#material-toggle').click();
    assert.equal(await page.locator('html').getAttribute('data-material'), 'off', `${label} material switch`);
    await settle(page);
  }
  await compareLayout(pages[0], pages[1], `${label} open dark menu`);
  for (const page of pages) {
    await page.locator('#quick-top').click();
    await page.waitForFunction(() => window.scrollY <= 2);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.menu-trigger').getAttribute('aria-expanded'), 'false', `${label} close menu`);
  }
}

const referenceServer = await serve(sourceDir);
const publishedServer = externalUrl ? null : await serve(publishedDir);
const publishedUrl = externalUrl ?? publishedServer.url;
let browser;

try {
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  for (const { width, height, phone } of viewports) {
    const label = `${width}x${height}`;
    const context = await browser.newContext({
      viewport: { width, height },
      reducedMotion: 'reduce',
      colorScheme: 'light',
      ...(phone ? {
        isMobile: true,
        hasTouch: true,
        userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36'
      } : {})
    });
    try {
      const [reference, published] = await Promise.all([context.newPage(), context.newPage()]);
      const errors = [];
      await Promise.all([load(reference, referenceServer.url, errors), load(published, publishedUrl, errors)]);
      const count = await compareLayout(reference, published, `${label} initial`);
      await compareStyleRules(reference, published, label);

      const stops = await reference.evaluate(() => {
        const top = selector => document.querySelector(selector).getBoundingClientRect().top + window.scrollY - 100;
        const hero = document.querySelector('.hero-scroll');
        return [
          ['hero', Math.max(0, hero.offsetHeight - hero.querySelector('.hero').offsetHeight) * .94],
          ['work', top('#work')], ['about', top('#about')], ['tools', top('.facts')],
          ['experience', top('#experience')], ['footer', document.documentElement.scrollHeight]
        ];
      });
      for (const [section, scrollY] of stops) {
        await moveTo([reference, published], scrollY);
        await compareLayout(reference, published, `${label} ${section}`);
      }
      if (width === 1512) {
        await testScrollIndicator(reference, `${label} readable source`);
        await testScrollIndicator(published, `${label} publishing copy`);
      }
      if (phone) await testPhone([reference, published], label);
      assert.deepEqual(errors, [], `${label} browser and resource errors`);
      console.log(`${label}: ${count} layout elements, CSS rules and all sections match the readable source.`);
    } finally {
      await context.close();
    }
  }
} finally {
  await browser?.close();
  referenceServer.server.close();
  publishedServer?.server.close();
}
