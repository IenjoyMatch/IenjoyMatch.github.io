(() => {
  const scene = document.querySelector('.footer-orbits');
  if (!scene) return;

  const card = scene.closest('.footer-card');
  const tracks = scene.querySelectorAll('defs path');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;

  function alignTracks() {
    const { width, height } = card.getBoundingClientRect();
    const style = getComputedStyle(card);
    const centerX = width / 2;
    const centerY = height * parseFloat(style.getPropertyValue('--footer-track-y')) / 100;
    const firstRadius = parseFloat(style.getPropertyValue('--footer-track-first'));
    const spacing = parseFloat(style.getPropertyValue('--footer-track-spacing'));
    if (!width || !height || !Number.isFinite(centerY + firstRadius + spacing)) return;

    const circular = style.getPropertyValue('--footer-track-shape').trim() === 'circle';
    // The gradient's farthest-corner ellipse has the same aspect ratio as its farthest sides.
    const aspect = circular ? 1 : Math.max(centerY, height - centerY) / centerX;
    const start = !circular && width >= 1020 ? 1 : 0;
    const last = circular && centerY < firstRadius + spacing * 2 + 16 ? 1 : 3;
    const initialAngles = circular ? [0, width >= 340 ? -.2 : 0, 0] : [0, 0, .56];

    tracks.forEach((track, index) => {
      const rx = firstRadius + Math.min(start + index, last) * spacing;
      const ry = rx * aspect;
      const dx = rx * Math.cos(initialAngles[index]);
      const dy = ry * Math.sin(initialAngles[index]);
      const from = `${centerX + dx} ${centerY + dy}`;
      const across = `${centerX - dx} ${centerY - dy}`;
      track.setAttribute('d', `M ${from} A ${rx} ${ry} 0 1 1 ${across} A ${rx} ${ry} 0 1 1 ${from}`);
    });
  }

  function syncMotion() {
    const shouldPlay = inView && !motion.matches && !document.hidden;
    if (shouldPlay && scene.animationsPaused()) scene.unpauseAnimations();
    if (!shouldPlay && !scene.animationsPaused()) scene.pauseAnimations();
  }

  alignTracks();
  syncMotion();
  new ResizeObserver(alignTracks).observe(card);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncMotion();
  }).observe(card);
  window.addEventListener('load', alignTracks, { once: true });
  document.addEventListener('visibilitychange', syncMotion);
  motion.addEventListener('change', syncMotion);
})();
