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
  if (!canvas || !ink || !hero || !intro || !art) return;
  const output = canvas.getContext('2d');
  const inkContext = ink.getContext('2d');
  if (!output || !inkContext) return;

  const SIZE = 1080;
  const TRAIL_LIFETIME = 1250;
  const SWEEP_DURATION = 2500;
  const SWEEP_PAUSE = 3500;
  const IDLE_DELAY = 2400;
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
  const strokes = [];
  const inkBreaks = [];
  let defectDistance = 0;
  let nextDefect = 600 + Math.random() * 600;
  let gold;
  let ready = false;
  let loading = false;
  let failed = false;
  let frame = 0;
  let timer = 0;
  let previous = 0;
  let visible = false;
  let automaticAllowed = false;
  let lastInput = -Infinity;
  let nextSweep = Infinity;
  let sweepProgress = 0;
  let sweepDirection = 1;
  let sweeping = false;
  let touchId = null;
  let lastStamp = null;
  let pendingPoint = null;
  const pointer = { x: 540, y: 90 };
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const smooth = value => value * value * (3 - 2 * value);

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
      nextSweep = performance.now() + IDLE_DELAY;
      syncVisibility();
    } catch {
      failed = true;
    } finally {
      loading = false;
    }
  }

  function stamp(x, y, now, radius, automatic = false) {
    if (lastStamp) {
      const distance = Math.hypot(x - lastStamp.x, y - lastStamp.y);
      const count = Math.max(1, Math.ceil(distance / 18));
      for (let i = 1; i <= count; i++) {
        const t = i / count;
        strokes.push({
          x: lastStamp.x + (x - lastStamp.x) * t,
          y: lastStamp.y + (y - lastStamp.y) * t,
          radius, time: now, automatic
        });
      }
      defectDistance += distance;
      if (defectDistance >= nextDefect) {
        const angle = Math.atan2(y - lastStamp.y, x - lastStamp.x);
        const gap = Math.random() < .06;
        const offset = (Math.random() - .5) * radius;
        inkBreaks.push({
          x: x - Math.sin(angle) * offset,
          y: y + Math.cos(angle) * offset,
          rx: radius * (gap ? .45 : .3 + Math.random() * .5),
          ry: radius * (gap ? 1.15 : .08 + Math.random() * .12),
          angle, time: now, automatic
        });
        defectDistance = 0;
        nextDefect = 600 + Math.random() * 600;
      }
    } else {
      strokes.push({ x, y, radius, time: now, start: true, automatic });
    }
    lastStamp = { x, y };
    // A fast pointer can cover more than a full artwork between two frames.
    if (strokes.length > 420) strokes.splice(0, strokes.length - 420);
  }

  function drawStrokes(ctx, now) {
    ctx.lineCap = ctx.lineJoin = 'round';
    for (let i = 0; i < strokes.length; i++) {
      const point = strokes[i];
      const age = clamp((now - point.time) / TRAIL_LIFETIME, 0, 1);
      const width = point.radius * (1 - smooth(age)) *
        (1 + Math.sin(point.x * .012 + point.y * .009 + age * 2) * .13);
      const previousPoint = point.start ? point : strokes[Math.max(0, i - 1)];
      // Carry older ink along a smooth local flow as the trail thins out.
      const driftX = Math.sin(point.y * .008 + age * 2.2) * 25 * age;
      const driftY = Math.cos(point.x * .007 - age * 2) * 18 * age;
      ctx.globalAlpha = 1 - smooth(clamp((age - .65) / .35, 0, 1));
      ctx.lineWidth = Math.max(.1, width * 2);
      ctx.beginPath();
      ctx.moveTo(previousPoint.x + driftX, previousPoint.y + driftY);
      ctx.lineTo(point.x + driftX + .01, point.y + driftY);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'white';
    // Choose gaps once when the stroke is laid down, then advect the same
    // holes in both masks. Their shapes never flicker between frames.
    for (const gap of inkBreaks) {
      const age = clamp((now - gap.time) / TRAIL_LIFETIME, 0, 1);
      const fade = 1 - smooth(age);
      ctx.save();
      ctx.translate(gap.x + Math.sin(gap.y * .008 + age * 2.2) * 25 * age,
        gap.y + Math.cos(gap.x * .007 - age * 2) * 18 * age);
      ctx.rotate(gap.angle);
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.max(.1, gap.rx * fade), Math.max(.1, gap.ry * fade), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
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
    inkContext.strokeStyle = '#e8e8df';
    drawStrokes(inkContext, now);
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
    while (strokes.length && now - strokes[0].time >= TRAIL_LIFETIME) strokes.shift();
    while (inkBreaks.length && now - inkBreaks[0].time >= TRAIL_LIFETIME) inkBreaks.shift();
    maskContext.clearRect(0, 0, SIZE, SIZE);
    maskContext.strokeStyle = 'white';
    drawStrokes(maskContext, now);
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
    clearTimeout(timer);
    timer = 0;
    frame = requestAnimationFrame(tick);
  }

  function tick(now) {
    frame = 0;
    if (!visible) return;
    const delta = previous ? Math.min(now - previous, 40) : 0;
    previous = now;
    if (pendingPoint && now - lastInput < 100) {
      const follow = 1 - Math.exp(-delta / 45);
      pointer.x += (pendingPoint.x - pointer.x) * follow;
      pointer.y += (pendingPoint.y - pointer.y) * follow;
      stamp(pointer.x, pointer.y, now, 140);
    } else if (automaticAllowed && now - lastInput >= IDLE_DELAY && (sweeping || now >= nextSweep)) {
      if (!sweeping) {
        sweeping = true;
        lastStamp = null;
      }
      sweepProgress = clamp(sweepProgress + sweepDirection * delta / SWEEP_DURATION, 0, 1);
      const scale = art.width.baseVal.value / SIZE;
      const left = -art.x.baseVal.value / scale;
      const right = (intro.clientWidth - art.x.baseVal.value) / scale;
      const across = (1 - Math.cos(sweepProgress * Math.PI * 4)) / 2;
      const x = left + (right - left) * across;
      const y = 65 + sweepProgress * 860;
      stamp(x, y, now, 125, true);
      if ((sweepDirection === 1 && sweepProgress === 1) || (sweepDirection === -1 && sweepProgress === 0)) {
        sweeping = false;
        sweepDirection *= -1;
        nextSweep = now + SWEEP_PAUSE;
        lastStamp = null;
      }
    } else {
      lastStamp = null;
    }
    composite(now);
    if (strokes.length || (automaticAllowed && sweeping) || now - lastInput < 100) {
      frame = requestAnimationFrame(tick);
    } else {
      previous = 0;
      if (automaticAllowed) {
        const delay = Math.max(0, Math.max(nextSweep, lastInput + IDLE_DELAY) - now);
        timer = setTimeout(schedule, delay);
      }
    }
  }

  function move(event) {
    if (!ready || !visible || (event.pointerType !== 'mouse' && event.pointerId !== touchId)) return;
    if (event.target.closest('a, button, input, select, textarea')) return;
    const bounds = art.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const now = performance.now();
    const point = {
      x: (event.clientX - bounds.left) / bounds.width * SIZE,
      y: (event.clientY - bounds.top) / bounds.height * SIZE
    };
    if (!pendingPoint || now - lastInput > 100) {
      pointer.x = point.x;
      pointer.y = point.y;
      lastStamp = null;
    }
    pendingPoint = point;
    lastInput = now;
    nextSweep = now + IDLE_DELAY;
    schedule();
  }

  function release() {
    pendingPoint = null;
    touchId = null;
    lastStamp = null;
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
      sweeping = false;
      lastStamp = null;
      clearTimeout(timer);
      timer = 0;
      // Stop an automatic sweep at the first shrinking frame. Preserve its
      // position and direction so returning to the full hero can continue it.
      for (let i = strokes.length - 1; i >= 0; i--) {
        if (strokes[i].automatic) strokes.splice(i, 1);
      }
      for (let i = inkBreaks.length - 1; i >= 0; i--) {
        if (inkBreaks[i].automatic) inkBreaks.splice(i, 1);
      }
      composite(performance.now());
      if (automaticAllowed) {
        nextSweep = performance.now() + IDLE_DELAY;
        schedule();
      }
    }
    if (show === visible) return;
    visible = show;
    previous = 0;
    if (show) {
      nextSweep = performance.now() + IDLE_DELAY;
      schedule();
    } else {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      frame = timer = 0;
      release();
      strokes.length = 0;
      inkBreaks.length = 0;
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
    pendingPoint = null;
    lastStamp = null;
    if (ready) composite(performance.now());
  }).observe(art, { attributes: true, attributeFilter: ['x', 'y', 'width', 'height'] });
  initialize();
})();
