(() => {
  const scene = document.querySelector('.footer-orbits');
  if (!scene) return;

  const card = scene.closest('.footer-card');
  const tracks = scene.querySelectorAll('defs path');
  const planets = scene.querySelectorAll('.footer-planet');
  const startingPositions = [
    { side: -1, down: true, desktop: .49, mobile: .44 },
    { side: -1, desktop: .65, mobile: .12 },
    { side: 1, desktop: .46, mobile: .17 },
    { side: -1, desktop: .49, mobile: .42 },
    { side: 1, desktop: .17, mobile: .42 },
    { side: -1, desktop: .55, mobile: .42 },
    { side: 1, desktop: .46, mobile: .42 },
  ];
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
    const firstTrack = !circular && width >= 1020 ? 1 : 0;
    const coreCount = 3;
    const firstPerimeter = firstTrack + coreCount;
    const inset = circular ? 21 : 32;
    const horizontalRoom = centerX - inset;
    const topRoom = centerY - inset;
    const farthestRadius = Math.hypot(horizontalRoom, topRoom / aspect);
    const lastTrack = Math.floor((farthestRadius - firstRadius) / spacing);
    const perimeterCount = Math.max(0, Math.min(tracks.length - coreCount, lastTrack - firstPerimeter + 1));
    const perimeterSpacing = (lastTrack - firstPerimeter) / Math.max(1, perimeterCount - 1);
    const fadePerRing = 62 / Math.max(coreCount, coreCount + perimeterCount - 1);

    tracks.forEach((track, index) => {
      const planet = planets[index];
      const perimeterSlot = index - coreCount;
      if (perimeterSlot >= perimeterCount) {
        planet.style.display = 'none';
        return;
      }
      const trackNumber = perimeterSlot < 0
        ? Math.min(firstTrack + index, Math.max(0, lastTrack))
        : firstPerimeter + Math.round(perimeterSlot * perimeterSpacing);
      const rx = firstRadius + trackNumber * spacing;
      const ry = rx * aspect;
      const position = startingPositions[index];
      const verticalRoom = position.down ? height - centerY - inset : topRoom;
      const nearestSide = Math.acos(Math.min(1, horizontalRoom / rx));
      const nearestCenter = Math.asin(Math.min(1, verticalRoom / ry));
      const fits = nearestSide <= nearestCenter;
      planet.style.display = fits ? '' : 'none';
      if (!fits) return;
      const depth = Math.min(index, Math.max(0, trackNumber - firstTrack));
      planet.style.setProperty('--footer-planet-strength', `${100 - depth * fadePerRing}%`);

      // Start in the visible part of the ring. Outer paths still run a full orbit.
      const fraction = circular ? position.mobile : position.desktop;
      const angle = nearestSide + (nearestCenter - nearestSide) * fraction;
      const dx = position.side * rx * Math.cos(angle);
      const dy = (position.down ? 1 : -1) * ry * Math.sin(angle);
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
