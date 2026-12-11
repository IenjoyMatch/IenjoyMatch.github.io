// The frame follows actual page scroll. Without motion or JavaScript, the
// complete portrait and both titles remain visible as an ordinary hero.
(() => {
  const root = document.documentElement;
  const scrollArea = document.querySelector('.hero-scroll');
  const hero = scrollArea?.querySelector('.hero');
  const intro = hero?.querySelector('.hero-intro');
  const target = hero?.querySelector('.portrait-inner');
  const frame = intro?.querySelector('.hero-intro__frame');
  const picture = frame?.querySelector('picture');
  const clip = intro?.querySelector('#hero-intro-clip path');
  const name = hero?.querySelector('.hero-intro__line--name');
  const ideas = hero?.querySelector('.hero-intro__line--ideas');
  if (!scrollArea || !hero || !intro || !target || !frame || !picture || !clip || !name || !ideas || !window.matchMedia) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const compactScreen = matchMedia('(max-width: 700px)');
  let active = false;
  let request = 0;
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

  function render() {
    request = 0;
    if (!active) return;
    const scrollBounds = scrollArea.getBoundingClientRect();
    const heroBounds = hero.getBoundingClientRect();
    const introBounds = intro.getBoundingClientRect();
    const targetBounds = target.getBoundingClientRect();
    const distance = Math.max(1, scrollArea.offsetHeight - hero.offsetHeight);
    const progress = clamp((heroBounds.top - scrollBounds.top) / (distance * 0.8));
    hero.classList.toggle('hero-intro-active', progress < 0.995);

    // First reach the final circle's bounding square, then round that fixed
    // square into the circle; both stages have zero velocity at their join.
    const shrink = smooth(0, 0.62, progress);
    const round = smooth(0.62, 1, progress);
    const targetX = targetBounds.left - introBounds.left + targetBounds.width / 2;
    const targetY = targetBounds.top - introBounds.top + targetBounds.height / 2;
    const centerX = mix(introBounds.width / 2, targetX, shrink);
    const centerY = mix(introBounds.height / 2, targetY, shrink);
    const radiusX = mix(introBounds.width / 2, targetBounds.width / 2, shrink);
    const radiusY = mix(introBounds.height / 2, targetBounds.height / 2, shrink);
    const imageSize = Math.min(introBounds.width, introBounds.height);
    const scale = mix(imageSize, targetBounds.width, shrink) / imageSize;
    const offsetX = centerX - introBounds.width / 2;
    const offsetY = centerY - introBounds.height / 2;
    const portraitReveal = smooth(0.94, 1, progress);
    const travel = compactScreen.matches ? 16 : 38;

    clip.setAttribute('d', roundedFrame(centerX, centerY, radiusX, radiusY, round));
    picture.style.transform = `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), 0) scale(${scale})`;
    frame.style.opacity = `${1 - portraitReveal}`;
    name.style.transform = `translate3d(calc(-50% + ${(0.5 - progress) * travel}vw), 0, 0)`;
    ideas.style.transform = `translate3d(calc(-50% + ${(progress - 0.5) * travel}vw), 0, 0)`;
    hero.style.setProperty('--hero-word-opacity', smooth(0.12, 0.36, progress));
    hero.style.setProperty('--hero-portrait-opacity', portraitReveal);
  }

  function schedule() {
    if (active && !request) request = requestAnimationFrame(render);
  }

  function syncMotion() {
    if (reducedMotion.matches || !window.CSS || !CSS.supports('clip-path', 'url(#hero-intro-clip)')) {
      active = false;
      if (request) cancelAnimationFrame(request);
      request = 0;
      root.classList.remove('has-hero-intro');
      hero.style.removeProperty('--hero-word-opacity');
      hero.style.removeProperty('--hero-portrait-opacity');
      hero.classList.remove('hero-intro-active');
      return;
    }
    active = true;
    root.classList.add('has-hero-intro');
    hero.classList.add('hero-intro-active');
    render();
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('load', schedule, { once: true });
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', syncMotion);
  else reducedMotion.addListener(syncMotion);
  syncMotion();
})();
