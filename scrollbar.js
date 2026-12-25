// A passive desktop scroll indicator. Touch and forced-colors modes use the native scrollbar.
(() => {
  const bar = document.querySelector('#page-scrollbar');
  const thumb = bar?.querySelector('.page-scrollbar-thumb');
  if (!bar || !thumb || !window.matchMedia || !window.requestAnimationFrame) return;

  const root = document.documentElement;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const forcedColors = matchMedia('(forced-colors: active)');
  let frame = 0;
  let hideTimer = 0;

  function update() {
    frame = 0;
    const viewport = root.clientHeight;
    const pageHeight = Math.max(root.scrollHeight, document.body.scrollHeight);
    const scrollRange = Math.max(0, pageHeight - viewport);
    const enabled = finePointer.matches && !forcedColors.matches && scrollRange > 0;
    root.classList.toggle('has-page-scrollbar', enabled);
    bar.hidden = !enabled;
    if (!enabled) {
      clearTimeout(hideTimer);
      bar.classList.remove('is-visible');
      return;
    }

    const trackHeight = bar.clientHeight;
    const thumbHeight = Math.min(trackHeight, Math.max(48, trackHeight * viewport / pageHeight));
    const travel = Math.max(0, trackHeight - thumbHeight);
    const progress = Math.max(0, Math.min(1, window.scrollY / scrollRange));
    thumb.style.height = `${thumbHeight}px`;
    thumb.style.transform = `translate3d(0,${progress * travel}px,0)`;
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function onScroll() {
    scheduleUpdate();
    if (bar.hidden) return;
    bar.classList.add('is-visible');
    clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => bar.classList.remove('is-visible'), 500);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  for (const media of [finePointer, forcedColors]) {
    if (media.addEventListener) media.addEventListener('change', scheduleUpdate);
    else media.addListener(scheduleUpdate);
  }
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(root);
    observer.observe(document.body);
  }
  if (document.fonts?.ready) document.fonts.ready.then(scheduleUpdate);
  update();
})();
