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
  if (!canvas || !ink || !hero || !intro || !art || !window.HeroInkFluid) return;
  const output = canvas.getContext('2d');
  const inkContext = ink.getContext('2d');
  if (!output || !inkContext) return;

  const SIZE = 1080;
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
  const fluid = new window.HeroInkFluid();
  if (!fluid.available) return;
  let gold;
  let ready = false;
  let loading = false;
  let failed = false;
  let frame = 0;
  let visible = false;
  let automaticAllowed = false;
  let touchId = null;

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
    if (ready || loading || failed || motion.matches || root.classList.contains('is-site-loading')) return;
    loading = true;
    try {
      gold = new Image();
      const special = new Image();
      gold.src = new URL('assets/hero-bird.webp', document.baseURI).href;
      special.src = new URL('assets/hero-bird-special.webp', document.baseURI).href;
      await Promise.all([gold.decode(), special.decode()]);
      if (special.naturalWidth !== 1254 || special.naturalHeight !== 1254) throw new Error('Unexpected reveal artwork dimensions');
      registerArtwork(special);
      output.drawImage(gold, 0, 0, SIZE, SIZE);
      ready = true;
      intro.classList.add('hero-intro--reveal-ready');
      syncVisibility();
    } catch {
      failed = true;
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
    if (!ready || !visible || (event.pointerType !== 'mouse' && event.pointerId !== touchId)) return;
    if (event.target.closest('a, button, input, select, textarea')) return;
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
      skyOpacity > SKY_VISIBILITY_CUTOFF;
    const allowAutomatic = show && progress <= .00001;
    if (allowAutomatic !== automaticAllowed) {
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
  window.addEventListener('scroll', syncVisibility, { passive: true });
  window.addEventListener('resize', syncVisibility, { passive: true });
  document.addEventListener('visibilitychange', syncVisibility);
  motion.addEventListener('change', syncVisibility);
  new MutationObserver(syncVisibility).observe(root, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(syncVisibility).observe(hero, { attributes: true, attributeFilter: ['class', 'style'] });
  new MutationObserver(() => {
    // Existing trails stay in artwork coordinates and therefore shrink with
    // both images. A new gesture is measured against the resized viewport.
    fluid.artPoint = null;
    if (ready) composite(performance.now());
  }).observe(art, { attributes: true, attributeFilter: ['x', 'y', 'width', 'height'] });
  initialize();
})();
