// The SVG frame follows page scroll while the titles run on their own clock.
(() => {
  const root = document.documentElement;
  const scrollArea = document.querySelector('.hero-scroll');
  const hero = document.querySelector('.hero-scroll .hero');
  const target = document.querySelector('.hero-portrait .portrait-inner');
  const avatar = document.querySelector('.hero-portrait img');
  const picture = document.querySelector('.hero-intro image');
  const clip = document.querySelector('#hero-intro-clip path');
  if (!scrollArea || !hero || !target || !avatar || !picture || !clip) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const viewport = window.visualViewport;
  let active = false;
  let request = 0;
  let geometry;
  let lastProgress = -1;
  const clamp = value => Math.max(0, Math.min(1, value));
  const smooth = (start, end, value) => {
    const x = clamp((value - start) / (end - start));
    return x * x * (3 - 2 * x);
  };
  const mix = (from, to, amount) => from + (to - from) * amount;

  // The first stage is an exact rectangle with sharp corners. Once it reaches
  // the target square, a periodic cubic B-spline progressively rounds it. Its
  // Bezier segments share position, tangent and curvature (C2 / G2).
  function roundedFrame(cx, cy, rx, ry, round) {
    if (round < 0.000001) {
      return `M ${cx - rx} ${cy - ry} H ${cx + rx} V ${cy + ry} H ${cx - rx} Z`;
    }
    // The superellipse's diagonal moves continuously from the square's corner
    // to the circle. A high starting exponent keeps the first rounding subtle.
    const diagonal = round * (1 - Math.SQRT1_2);
    const exponent = Math.min(512, Math.max(2, -Math.LN2 / Math.log1p(-diagonal)));
    const count = 64;
    const points = [];
    // Concentrate points around nearly sharp corners. This makes the first
    // rounded frame converge on the preceding square without a visible jump.
    const focus = 1 + 2 * smooth(4, 40, exponent);
    const quadrantSize = count / 4;
    for (let i = 0; i < count; i++) {
      const quadrant = Math.floor(i / quadrantSize);
      const position = (i % quadrantSize) / (quadrantSize / 2) - 1;
      const angle = quadrant * Math.PI / 2 + Math.PI / 4 + Math.sign(position) * Math.PI / 4 * Math.pow(Math.abs(position), focus);
      const c = Math.cos(angle), s = Math.sin(angle);
      const distance = Math.pow(Math.pow(Math.abs(c), exponent) + Math.pow(Math.abs(s), exponent), -1 / exponent);
      points.push([c * distance, s * distance]);
    }
    const normalization = (points[count - 1][0] + 4 * points[0][0] + points[1][0]) / 6;
    const point = index => {
      const p = points[(index + count) % count];
      return [cx + p[0] * rx / normalization, cy + p[1] * ry / normalization];
    };
    const blend = (a, b, c, wa, wb, wc) => [(a[0] * wa + b[0] * wb + c[0] * wc) / 6, (a[1] * wa + b[1] * wb + c[1] * wc) / 6];
    const first = blend(point(-1), point(0), point(1), 1, 4, 1);
    let path = `M ${first[0]} ${first[1]}`;
    for (let i = 0; i < count; i++) {
      const a = point(i), b = point(i + 1);
      const c1 = [(4 * a[0] + 2 * b[0]) / 6, (4 * a[1] + 2 * b[1]) / 6];
      const c2 = [(2 * a[0] + 4 * b[0]) / 6, (2 * a[1] + 4 * b[1]) / 6];
      const end = blend(a, b, point(i + 2), 1, 4, 1);
      path += ` C ${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${end[0]} ${end[1]}`;
    }
    return path + ' Z';
  }

  function syncImage() {
    // Reuse the browser's selected picture source, including its PNG fallback.
    const source = avatar.currentSrc || avatar.src;
    picture.setAttribute('href', source);
    picture.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', source);
  }

  function measure() {
    // Mobile toolbars can cover part of the layout viewport. Center the whole
    // composition in the visible space below the site navigation.
    const viewportHeight = viewport && viewport.scale === 1
      ? Math.min(window.innerHeight, viewport.height)
      : window.innerHeight;
    scrollArea.style.setProperty('--hero-viewport-height', `${viewportHeight}px`);

    const { width, height } = hero.getBoundingClientRect();
    const diameter = target.getBoundingClientRect().width;
    geometry = {
      width,
      height,
      diameter,
      viewportHeight,
      distance: Math.max(1, (scrollArea.offsetHeight - hero.offsetHeight) * 0.86)
    };
  }

  function render() {
    request = 0;
    if (!geometry) measure();
    if (!active) return;
    const { width, height, diameter, distance, viewportHeight } = geometry;
    const area = scrollArea.getBoundingClientRect();
    const stage = hero.getBoundingClientRect();
    const progress = clamp((stage.top - area.top) / distance);
    const wordOpacity = smooth(0.12, 0.36, progress);
    hero.classList.toggle('hero-titles-moving', wordOpacity > 0 && stage.bottom > 0 && stage.top < viewportHeight);
    if (progress === lastProgress) return;
    lastProgress = progress;

    // First reach the final circle's bounding square, then round that fixed
    // square into the circle; both stages have zero velocity at their join.
    const shrink = smooth(0, 0.62, progress);
    const round = smooth(0.62, 1, progress);
    const centerX = width / 2;
    const centerY = height / 2;
    const radiusX = mix(width, diameter, shrink) / 2;
    const radiusY = mix(height, diameter, shrink) / 2;
    const imageSize = mix(Math.min(width, height), diameter, shrink);

    clip.setAttribute('d', roundedFrame(centerX, centerY, radiusX, radiusY, round));
    picture.setAttribute('x', centerX - imageSize / 2);
    picture.setAttribute('y', centerY - imageSize / 2);
    picture.setAttribute('width', imageSize);
    picture.setAttribute('height', imageSize);
    hero.style.setProperty('--hero-word-opacity', wordOpacity);
    hero.style.setProperty('--hero-portrait-opacity', smooth(0.92, 1, progress));
    hero.classList.toggle('hero-intro-settled', progress === 1);
  }

  function schedule() {
    if (!request) request = requestAnimationFrame(render);
  }

  function resize() {
    geometry = null;
    lastProgress = -1;
    schedule();
  }

  function syncMotion() {
    active = !reducedMotion.matches;
    root.classList.toggle('has-hero-intro', active);
    if (request) cancelAnimationFrame(request);
    geometry = null;
    lastProgress = -1;
    render();
  }

  avatar.addEventListener('load', syncImage);
  if (avatar.currentSrc || avatar.complete) syncImage();
  window.addEventListener('scroll', () => { if (active) schedule(); }, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pageshow', resize);
  if (viewport) viewport.addEventListener('resize', resize, { passive: true });
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', syncMotion);
  else reducedMotion.addListener(syncMotion);
  syncMotion();
})();
