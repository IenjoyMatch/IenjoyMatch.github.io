// The portrait frame follows page scroll. The background and titles animate independently.
(() => {
  const root = document.documentElement;
  const scrollArea = document.querySelector('.hero-scroll');
  const hero = document.querySelector('.hero-scroll .hero');
  const target = document.querySelector('.hero-portrait .portrait-inner');
  const intro = document.querySelector('.hero-intro');
  const picture = document.querySelector('.hero-intro__bird');
  const clip = document.querySelector('#hero-intro-clip path');
  if (!scrollArea || !hero || !target || !intro || !picture || !clip) return;

  const westContour = intro.querySelector('.hero-intro__contour--west');
  const eastContour = intro.querySelector('.hero-intro__contour--east');
  const system = intro.querySelector('.hero-intro__system');
  const orbitClearance = intro.querySelector('.hero-intro__orbit-clearance');
  const clearance = intro.querySelector('.hero-intro__clearance');

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const viewport = window.visualViewport;
  let active = false;
  let skyMoving = true;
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

  function layoutSky(width, height) {
    const imageSize = Math.min(width, height);
    const gutter = Math.max(14, Math.min(32, width * .025));
    // The visible artwork extends about 34% left and 29% down from its center.
    const sideSpace = width / 2 - imageSize * .34 - gutter;
    const besideBird = width >= height && sideSpace >= 180;
    const belowBird = height / 2 + imageSize * .29 + gutter;
    const lowerSpace = Math.max(0, height - gutter - belowBird);
    const contourScale = besideBird
      ? Math.max(width / 720, height / 470)
      : Math.min(width / 281, height / 410);

    westContour.setAttribute('transform', `translate(${width * (besideBird ? -.035 : -.31)} ${height * (besideBird ? .86 : .64)}) rotate(-24) scale(${contourScale})`);
    eastContour.setAttribute('transform', `translate(${width * .96} ${height * .27}) rotate(29) scale(${contourScale * 1.04})`);

    // The rotated orbit is about 400 units wide, with room for the planet
    // markers in 246 units of height. Let a quarter extend past the left edge.
    const orbitWidth = 400;
    const widthLimit = besideBird ? sideSpace : width * .7;
    const heightLimit = besideBird ? height * .34 : lowerSpace;
    const scale = Math.min(widthLimit / (orbitWidth * .75), heightLimit / 246);
    const x = orbitWidth * .25 * scale;
    const y = besideBird ? height * .25 : belowBird + lowerSpace / 2;
    const tilt = besideBird ? 19 : -19;
    const transform = `translate(${x} ${y}) scale(${scale}) rotate(${tilt})`;
    system.setAttribute('transform', transform);
    orbitClearance.setAttribute('transform', transform);
  }

  function setSkyMotion(moving) {
    if (moving === skyMoving) return;
    skyMoving = moving;
    if (moving) intro.unpauseAnimations();
    else intro.pauseAnimations();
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
    layoutSky(width, height);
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
    if (!active) {
      setSkyMotion(false);
      return;
    }
    const { width, height, diameter, distance, viewportHeight } = geometry;
    const area = scrollArea.getBoundingClientRect();
    const stage = hero.getBoundingClientRect();
    const progress = clamp((stage.top - area.top) / distance);
    const wordOpacity = smooth(0.12, 0.36, progress);
    const skyOpacity = 1 - smooth(.12, .63, progress);
    const onScreen = stage.bottom > 0 && stage.top < viewportHeight;
    hero.classList.toggle('hero-titles-moving', wordOpacity > 0 && onScreen);
    setSkyMotion(skyOpacity > 0 && onScreen && !document.hidden);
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
    clearance.setAttribute('rx', imageSize * .47);
    clearance.setAttribute('ry', imageSize * .44);
    hero.style.setProperty('--hero-sky-opacity', skyOpacity);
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

  window.addEventListener('scroll', () => { if (active) schedule(); }, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('load', resize, { once: true });
  window.addEventListener('pageshow', resize);
  document.addEventListener('visibilitychange', schedule);
  if (viewport) viewport.addEventListener('resize', resize, { passive: true });
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', syncMotion);
  else reducedMotion.addListener(syncMotion);
  syncMotion();
})();
