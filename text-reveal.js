(() => {
  if (!window.matchMedia || !window.IntersectionObserver || !Element.prototype.animate) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;

  const root = document.documentElement;
  const targets = [...document.querySelectorAll([
    '.section-index > span',
    'main .section h2',
    '.about-copy > h3',
    '.about-copy > p',
    '.facts h4',
    '.facts strong',
    '.facts p',
    '.section-intro',
    '.experience-list .date',
    '.experience-list .exp-title > h3',
    '.experience-list .exp-title > span',
    '.experience-list article p',
    '.footer-eyebrow',
    '.footer-quote',
    '.footer-label',
    '.footer-side .footer-link',
    '.footer-message',
    '.footer-mail-label',
    '.footer-mail',
  ].join(','))];

  const running = new Map();
  const svgNamespace = 'http://www.w3.org/2000/svg';
  const clipDefinitions = document.createElementNS(svgNamespace, 'defs');
  const clipSvg = document.createElementNS(svgNamespace, 'svg');
  clipSvg.setAttribute('width', '0');
  clipSvg.setAttribute('height', '0');
  clipSvg.setAttribute('aria-hidden', 'true');
  clipSvg.style.position = 'absolute';
  clipSvg.append(clipDefinitions);
  document.body.append(clipSvg);
  let clipNumber = 0;
  let observer;

  const resizeObserver = window.ResizeObserver ? new ResizeObserver(entries => {
    for (const { target } of entries) {
      const active = running.get(target);
      if (!active) continue;
      const { width, height } = target.getBoundingClientRect();
      if (Math.abs(width - active.width) > .5 || Math.abs(height - active.height) > .5) finish(target);
    }
  }) : null;

  // Use the browser's actual line boxes, including mixed fonts and responsive wrapping.
  function measureLines(target, lineHeight, style, bounds) {
    const roller = target.querySelector('.footer-roll');
    if (roller) return [roller.getBoundingClientRect()];

    const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const fragments = [];
    while (walker.nextNode()) {
      if (!walker.currentNode.textContent.trim()) continue;
      range.selectNodeContents(walker.currentNode);
      for (const rect of range.getClientRects()) {
        if (rect.width > 0 && rect.height > 0) fragments.push(rect);
      }
    }

    const lines = [];
    fragments.sort((a, b) => (a.top + a.bottom) - (b.top + b.bottom) || a.left - b.left);
    for (const rect of fragments) {
      const center = (rect.top + rect.bottom) / 2;
      const line = lines.at(-1);
      if (!line || Math.abs(center - line.center) > lineHeight * .45) {
        lines.push({ left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, center });
        continue;
      }
      line.left = Math.min(line.left, rect.left);
      line.right = Math.max(line.right, rect.right);
      line.top = Math.min(line.top, rect.top);
      line.bottom = Math.max(line.bottom, rect.bottom);
    }

    // Font metric rectangles can extend far beyond the painted line height.
    // Match each cover to the actual row of the original text block.
    if (style.display !== 'inline' && lines.length) {
      const contentTop = bounds.top + target.clientTop + parseFloat(style.paddingTop);
      const contentBottom = bounds.bottom - parseFloat(style.borderBottomWidth) - parseFloat(style.paddingBottom);
      const rowHeight = (contentBottom - contentTop) / lines.length;
      if (rowHeight > 0) lines.forEach((line, index) => {
        line.top = contentTop + index * rowHeight;
        line.bottom = contentTop + (index + 1) * rowHeight;
      });
    }
    return lines;
  }

  function finish(target) {
    observer?.unobserve(target);
    resizeObserver?.unobserve(target);
    const active = running.get(target);
    if (active) {
      target.style.clipPath = active.previousClip;
      for (const cover of active.covers) cover.remove();
      active.clip.remove();
      running.delete(target);
    }
    target.classList.remove('text-reveal-positioned');
    target.dataset.textReveal = 'done';
  }

  function reveal(target) {
    if (target.dataset.textReveal !== 'pending') return;
    observer?.unobserve(target);

    try {
      const style = getComputedStyle(target);
      const fontSize = parseFloat(style.fontSize);
      const lineHeight = parseFloat(style.lineHeight) || fontSize * 1.2;
      const bounds = target.getBoundingClientRect();
      const lines = measureLines(target, lineHeight, style, bounds);
      if (!lines.length) {
        finish(target);
        return;
      }

      const padding = Math.max(1, fontSize * .018);
      const verticalPadding = Math.min(padding, 1.25);
      const duration = 450;
      const stagger = 110;
      const covers = [];
      const completions = [];
      const clip = document.createElementNS(svgNamespace, 'clipPath');
      clip.id = `text-reveal-clip-${++clipNumber}`;
      clip.setAttribute('clipPathUnits', 'userSpaceOnUse');
      clipDefinitions.append(clip);

      if (style.position === 'static') target.classList.add('text-reveal-positioned');
      running.set(target, {
        covers,
        clip,
        previousClip: target.style.clipPath,
        width: bounds.width,
        height: bounds.height,
      });
      target.style.clipPath = `url(#${clip.id})`;
      target.dataset.textReveal = 'playing';

      lines.forEach((line, index) => {
        const left = line.left - bounds.left - padding;
        const top = line.top - bounds.top - verticalPadding;
        const width = line.right - line.left + padding * 2;
        const height = line.bottom - line.top + verticalPadding * 2;
        const delay = index * stagger;
        const opening = document.createElementNS(svgNamespace, 'rect');
        opening.setAttribute('x', left);
        opening.setAttribute('y', top);
        opening.setAttribute('width', '0');
        opening.setAttribute('height', height);
        clip.append(opening);

        const cover = document.createElement('span');
        cover.className = 'text-reveal-cover';
        cover.setAttribute('aria-hidden', 'true');
        cover.style.left = `${left - target.clientLeft}px`;
        cover.style.top = `${top - target.clientTop}px`;
        cover.style.width = `${width}px`;
        cover.style.height = `${height}px`;
        target.append(cover);
        covers.push(cover);

        const expansion = opening.animate([
          { width: '0px' },
          { width: `${width}px` },
        ], {
          duration,
          delay,
          easing: 'cubic-bezier(.215,.61,.355,1)',
          fill: 'both',
        });
        completions.push(expansion.finished.catch(() => {}));

        const animation = cover.animate([
          { transform: 'scaleX(1)' },
          { transform: 'scaleX(0)' },
        ], {
          duration,
          delay: delay + duration / 2,
          easing: 'cubic-bezier(.645,.045,.355,1)',
          fill: 'both',
        });
        completions.push(animation.finished.catch(() => {}));
      });

      resizeObserver?.observe(target);
      Promise.all(completions).then(() => finish(target));
    } catch (_) {
      finish(target);
    }
  }

  function observePending() {
    if (root.classList.contains('is-site-loading') || document.hidden || motion.matches) return;
    observer?.disconnect();
    observer = new IntersectionObserver(entries => {
      if (document.hidden) return;
      for (const entry of entries) {
        if (entry.isIntersecting) reveal(entry.target);
      }
    }, { rootMargin: `0px 0px -${Math.round(window.innerHeight * .1)}px 0px` });
    for (const target of targets) {
      if (target.dataset.textReveal === 'pending') observer.observe(target);
    }
    revealAtPageEnd();
  }

  // The last footer lines can stay below the 90% trigger at the scroll limit.
  function revealAtPageEnd() {
    if (root.classList.contains('is-site-loading') || document.hidden || motion.matches) return;
    const scrolling = document.scrollingElement;
    if (scrolling.scrollHeight - scrolling.scrollTop - scrolling.clientHeight > 2) return;
    for (const target of targets) {
      if (target.dataset.textReveal !== 'pending') continue;
      const bounds = target.getBoundingClientRect();
      if (bounds.bottom > 0 && bounds.top < window.innerHeight) reveal(target);
    }
  }

  const loading = new MutationObserver(() => {
    if (root.classList.contains('is-site-loading')) return;
    loading.disconnect();
    observePending();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) observer?.disconnect();
    else observePending();
  });
  window.addEventListener('resize', observePending, { passive: true });
  window.addEventListener('scroll', revealAtPageEnd, { passive: true });
  document.addEventListener('focusin', event => {
    const target = event.target.closest('[data-text-reveal="pending"], [data-text-reveal="playing"]');
    if (target) finish(target);
  });
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    loading.disconnect();
    observer?.disconnect();
    for (const target of targets) finish(target);
  });

  for (const target of targets) target.dataset.textReveal = 'pending';
  if (root.classList.contains('is-site-loading')) loading.observe(root, { attributes: true, attributeFilter: ['class'] });
  else observePending();
})();
