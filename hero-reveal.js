// Register the alternate artwork to the gold silhouette, then reveal it through
// one shared trail mask. All coordinates belong to the existing 1080px artwork.
(() => {
  const root = document.documentElement;
  const hero = document.querySelector('.hero-scroll .hero');
  const intro = hero?.querySelector('.hero-intro');
  const art = intro?.querySelector('.hero-intro__art');
  const canvas = art?.querySelector('canvas');
  const ink = intro?.querySelector('.hero-intro__ink-canvas');
  const systemInk = intro?.querySelector('#hero-system-ink');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!canvas || !ink || !hero || !intro || !art || !window.WebGL2RenderingContext) return;
  const output = canvas.getContext('2d');
  const inkContext = ink.getContext('2d');
  if (!output || !inkContext) return;

  const SIZE = 1080;
  // The compact intro frame shown in the supplied scroll reference. Use the
  // same layout progress for wheel, touch and keyboard scrolling.
  const REVEAL_PROGRESS_CUTOFF = .37;
  // hero-intro.js fades the sky from progress .12 to .63.
  const SKY_VISIBILITY_CUTOFF = .05;
  const makeLayer = () => {
    const layer = document.createElement('canvas');
    layer.width = layer.height = SIZE;
    return layer;
  };
  const alternate = makeLayer();
  const work = makeLayer();
  const mask = makeLayer();
  const systemMask = document.createElement('canvas');
  const systemMaskContext = systemMask.getContext('2d');
  const workContext = work.getContext('2d');
  const maskContext = mask.getContext('2d');
  let fluid;
  let gold;
  let ready = false;
  let loading = false;
  let assetPromise = null;
  let retryCount = 0;
  let retryAt = 0;
  let retryTimer = 0;
  let lastPointer = null;
  let priorPointer = null;
  let frame = 0;
  let visible = false;
  let automaticAllowed = false;
  let touchId = null;

  function ensureScript(filename, globalName) {
    if (window[globalName]) return Promise.resolve();
    const existing = [...document.scripts].find(script => script.src &&
      new URL(script.src).pathname.endsWith('/' + filename));
    const url = new URL(existing?.src || filename, document.baseURI);
    url.searchParams.set('retry', retryCount + 1);
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const finish = error => {
        clearTimeout(timeout);
        script.onload = script.onerror = null;
        if (error) {
          script.remove();
          reject(error);
        } else resolve();
      };
      const timeout = setTimeout(() => finish(new Error('Reveal script timed out: ' + filename)), 10000);
      script.onload = () => finish(window[globalName] ? null : new Error('Reveal script unavailable: ' + filename));
      script.onerror = () => finish(new Error('Reveal script failed: ' + filename));
      script.src = url.href;
      document.head.append(script);
    });
  }

  async function loadImage(filename) {
    const image = new Image();
    const url = new URL(filename, document.baseURI);
    if (retryCount) url.searchParams.set('retry', retryCount);
    image.decoding = 'async';
    image.src = url.href;
    let timeout;
    try {
      await Promise.race([image.decode(), new Promise((_, reject) => {
        timeout = setTimeout(() => reject(new Error('Reveal image timed out: ' + filename)), 10000);
      })]);
      return image;
    } catch (error) {
      image.src = '';
      throw error;
    } finally {
      clearTimeout(timeout);
    }
  }

  function prepareAssets() {
    if (!assetPromise) {
      assetPromise = (async () => {
        await ensureScript('ink-engine.js', 'HeroInkReferenceRuntime');
        await ensureScript('hero-fluid.js', 'HeroInkFluid');
        const [gold, special] = await Promise.all([
          loadImage('assets/hero-bird.webp'), loadImage('assets/hero-bird-special.webp')
        ]);
        return { gold, special };
      })().catch(() => {
        assetPromise = null;
        return null;
      });
    }
    return assetPromise;
  }

  function queueRetry() {
    const delays = [400, 1200, 3000];
    const delay = delays[retryCount++] || 5000;
    retryAt = performance.now() + delay;
    clearTimeout(retryTimer);
    if (retryCount <= delays.length) retryTimer = setTimeout(initialize, delay + 1);
  }

  function retryWhenAvailable() {
    if (ready || loading) return;
    retryCount = 0;
    retryAt = 0;
    initialize();
  }

  function registerArtwork(image) {
    const ctx = alternate.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.fillStyle = '#031632';
    ctx.fillRect(0, 0, SIZE, SIZE);
    // Source rectangles were measured on the supplied cutout. Each feature is
    // registered separately so the pupils and smile stay in their gold positions.
    const features = [
      [198, 315, 379, 478, 176, 220, 317, 403],
      [642, 317, 430, 473, 558, 231, 366, 385],
      [420, 709, 377, 345, 364, 555, 318, 293],
      [387, 596, 134, 134, 336, 461, 109, 109],
      [690, 595, 140, 141, 594, 459, 119, 118]
    ];
    for (const rect of features) ctx.drawImage(image, ...rect);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(gold, 0, 0, SIZE, SIZE);
    ctx.globalCompositeOperation = 'destination-over';

    // The cap and detached accents have no gold counterparts. Keep their source
    // contours, positioned relative to the already registered eyebrows.
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(14, -45);
    ctx.lineTo(1067, -45);
    ctx.lineTo(1067, 214);
    ctx.lineTo(769, 223);
    ctx.lineTo(603, 218);
    ctx.lineTo(543, 238);
    ctx.lineTo(484, 215);
    ctx.lineTo(310, 224);
    ctx.lineTo(14, 215);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(image, 14, -45, 1254 * .84, 1254 * .84);
    ctx.restore();
    ctx.globalCompositeOperation = 'source-over';
  }

  async function initialize() {
    if (ready || loading || motion.matches) return;
    const assets = prepareAssets();
    const progress = Number.parseFloat(hero.style.getPropertyValue('--hero-intro-progress') || '0');
    if (root.classList.contains('is-site-loading') || document.hidden ||
      !root.classList.contains('has-hero-intro') || !intro.clientWidth || !intro.clientHeight ||
      progress >= REVEAL_PROGRESS_CUTOFF || performance.now() < retryAt) return;
    loading = true;
    try {
      const prepared = await assets;
      if (!prepared) throw new Error('Reveal assets unavailable');
      if (document.hidden || motion.matches || !intro.clientWidth || !intro.clientHeight ||
        Number.parseFloat(hero.style.getPropertyValue('--hero-intro-progress') || '0') >= REVEAL_PROGRESS_CUTOFF) return;
      const special = prepared.special;
      gold = prepared.gold;
      if (special.naturalWidth !== 1254 || special.naturalHeight !== 1254) throw new Error('Unexpected reveal artwork dimensions');
      fluid ||= new window.HeroInkFluid();
      if (!fluid.available) throw new Error('Reveal renderer unavailable');
      configureFluid();
      if (!fluid.world) throw new Error('Reveal layout not ready');
      fluid.render();
      registerArtwork(special);
      output.drawImage(gold, 0, 0, SIZE, SIZE);
      ready = true;
      retryCount = retryAt = 0;
      clearTimeout(retryTimer);
      intro.classList.add('hero-intro--reveal-ready');
      syncVisibility();
      // Carry the last real movement across asynchronous startup. The original
      // pointer/velocity code still computes the stroke from these coordinates.
      if (visible && lastPointer && performance.now() - lastPointer.time < 250) {
        const bounds = art.getBoundingClientRect();
        const point = event => ({ x: (event.clientX - bounds.left) / bounds.width * SIZE,
          y: (event.clientY - bounds.top) / bounds.height * SIZE });
        const previous = priorPointer && lastPointer.time - priorPointer.time < 100 ? priorPointer : lastPointer;
        fluid.primePointer(point(previous), point(lastPointer));
      }
    } catch {
      ready = false;
      visible = automaticAllowed = false;
      cancelAnimationFrame(frame);
      frame = 0;
      intro.classList.remove('hero-intro--reveal-ready');
      fluid?.setVisible(false);
      queueRetry();
    } finally {
      loading = false;
    }
  }

  function configureFluid() {
    const scale = art.width.baseVal.value / SIZE;
    if (scale <= 0) return;
    fluid.configure({
      left: -art.x.baseVal.value / scale,
      top: -art.y.baseVal.value / scale,
      width: intro.clientWidth / scale,
      height: intro.clientHeight / scale
    }, intro.clientWidth);
  }

  function paintInk(now) {
    const width = intro.clientWidth;
    const height = intro.clientHeight;
    const ratio = Math.min(1, 1200 / Math.max(1, width), 900 / Math.max(1, height));
    const w = Math.max(1, Math.round(width * ratio));
    const h = Math.max(1, Math.round(height * ratio));
    if (ink.width !== w) ink.width = w;
    if (ink.height !== h) ink.height = h;
    inkContext.setTransform(1, 0, 0, 1, 0, 0);
    inkContext.clearRect(0, 0, w, h);
    const scale = art.width.baseVal.value / SIZE;
    inkContext.setTransform(ratio * scale, 0, 0, ratio * scale,
      ratio * art.x.baseVal.value, ratio * art.y.baseVal.value);
    const world = fluid.world;
    inkContext.drawImage(fluid.canvas, world.left, world.top, world.width, world.height);
    inkContext.setTransform(1, 0, 0, 1, 0, 0);
    inkContext.globalCompositeOperation = 'source-in';
    inkContext.fillStyle = '#e8e8df';
    inkContext.fillRect(0, 0, w, h);
    inkContext.globalCompositeOperation = 'source-over';
    if (systemInk && systemMaskContext) {
      const maskWidth = Math.min(512, w);
      const maskHeight = Math.max(1, Math.round(h / w * maskWidth));
      if (systemMask.width !== maskWidth) systemMask.width = maskWidth;
      if (systemMask.height !== maskHeight) systemMask.height = maskHeight;
      systemMaskContext.clearRect(0, 0, maskWidth, maskHeight);
      systemMaskContext.drawImage(ink, 0, 0, maskWidth, maskHeight);
      const url = systemMask.toDataURL();
      if (systemInk.getAttribute('href') !== url) systemInk.setAttribute('href', url);
    }
    hero.dispatchEvent(new CustomEvent('hero-reveal-mask', { detail: ink }));
  }

  function composite(now) {
    configureFluid();
    if (!fluid.world) return;
    fluid.render();
    maskContext.clearRect(0, 0, SIZE, SIZE);
    const world = fluid.world;
    maskContext.drawImage(fluid.canvas, world.left, world.top, world.width, world.height);
    paintInk(now);
    workContext.clearRect(0, 0, SIZE, SIZE);
    workContext.globalCompositeOperation = 'source-over';
    workContext.drawImage(gold, 0, 0, SIZE, SIZE);
    workContext.globalCompositeOperation = 'destination-out';
    workContext.drawImage(mask, 0, 0);
    output.clearRect(0, 0, SIZE, SIZE);
    output.globalCompositeOperation = 'source-over';
    output.drawImage(work, 0, 0);
    workContext.clearRect(0, 0, SIZE, SIZE);
    workContext.globalCompositeOperation = 'source-over';
    workContext.drawImage(alternate, 0, 0);
    workContext.globalCompositeOperation = 'destination-in';
    workContext.drawImage(mask, 0, 0);
    // Add premultiplied halves so a partially revealed edge retains its alpha.
    output.globalCompositeOperation = 'lighter';
    output.drawImage(work, 0, 0);
    output.globalCompositeOperation = 'source-over';
  }

  function schedule() {
    if (!ready || !visible || frame) return;
    frame = requestAnimationFrame(tick);
  }

  function tick(now) {
    frame = 0;
    if (!visible) return;
    configureFluid();
    if (fluid.step()) composite(now);
    frame = requestAnimationFrame(tick);
  }

  function move(event) {
    if (event.pointerType !== 'mouse' && event.pointerId !== touchId) return;
    if (event.target.closest('a, button, input, select, textarea')) return;
    priorPointer = lastPointer;
    lastPointer = { clientX: event.clientX, clientY: event.clientY, time: performance.now() };
    if (!ready) {
      if (performance.now() >= retryAt) initialize();
      return;
    }
    if (!visible) return;
    const bounds = art.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const point = {
      x: (event.clientX - bounds.left) / bounds.width * SIZE,
      y: (event.clientY - bounds.top) / bounds.height * SIZE
    };
    fluid.setPointer(point.x, point.y);
    schedule();
  }

  function release() {
    touchId = null;
    lastPointer = priorPointer = null;
  }

  function syncVisibility() {
    if (!ready) {
      initialize();
      return;
    }
    const bounds = hero.getBoundingClientRect();
    const progress = Number.parseFloat(hero.style.getPropertyValue('--hero-intro-progress') || '0');
    const skyOpacity = Number.parseFloat(hero.style.getPropertyValue('--hero-sky-opacity') || '1');
    const show = !document.hidden && !motion.matches &&
      !root.classList.contains('is-site-loading') && root.classList.contains('has-hero-intro') &&
      !hero.classList.contains('hero-intro-settled') &&
      bounds.bottom > 0 && bounds.top < innerHeight &&
      progress < REVEAL_PROGRESS_CUTOFF &&
      skyOpacity > SKY_VISIBILITY_CUTOFF;
    const allowAutomatic = show && progress <= .00001;
    if (allowAutomatic !== automaticAllowed || fluid.automaticAllowed !== allowAutomatic) {
      automaticAllowed = allowAutomatic;
      if (!allowAutomatic && fluid.isAutomatic) fluid.clear();
      fluid.setAutomaticAllowed(allowAutomatic);
      composite(performance.now());
    }
    if (show === visible) return;
    visible = show;
    fluid.setVisible(show);
    if (show) schedule();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
      release();
      fluid.clear();
      composite(performance.now());
    }
  }

  hero.addEventListener('pointermove', move, { passive: true });
  hero.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') return;
    touchId = event.pointerId;
    move(event);
  }, { passive: true });
  hero.addEventListener('pointerleave', release);
  hero.addEventListener('pointerup', release);
  hero.addEventListener('pointercancel', release);
  window.addEventListener('blur', release);
  window.addEventListener('online', retryWhenAvailable);
  window.addEventListener('focus', retryWhenAvailable);
  window.addEventListener('scroll', syncVisibility, { passive: true });
  window.addEventListener('resize', syncVisibility, { passive: true });
  document.addEventListener('visibilitychange', syncVisibility);
  motion.addEventListener('change', syncVisibility);
  new MutationObserver(syncVisibility).observe(root, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(syncVisibility).observe(hero, { attributes: true, attributeFilter: ['class', 'style'] });
  new MutationObserver(() => {
    // Existing trails stay in artwork coordinates and therefore shrink with
    // both images. A new gesture is measured against the resized viewport.
    if (fluid) fluid.artPoint = null;
    if (ready) composite(performance.now());
  }).observe(art, { attributes: true, attributeFilter: ['x', 'y', 'width', 'height'] });
  initialize();
})();
