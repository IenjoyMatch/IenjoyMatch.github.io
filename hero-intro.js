// The portrait frame follows page scroll. The background and titles animate independently.
(() => {
  const root = document.documentElement;
  const scrollArea = document.querySelector('.hero-scroll');
  const hero = document.querySelector('.hero-scroll .hero');
  const target = document.querySelector('.hero-portrait .portrait-inner');
  const intro = document.querySelector('.hero-intro');
  const picture = document.querySelector('.hero-intro__art');
  const clip = document.querySelector('#hero-intro-clip path');
  if (!scrollArea || !hero || !target || !intro || !picture || !clip) return;

  const westContour = intro.querySelector('.hero-intro__contour--west');
  const eastContour = intro.querySelector('.hero-intro__contour--east');
  const system = intro.querySelector('.hero-intro__system');
  const orbitClearance = intro.querySelector('.hero-intro__orbit-clearance');
  const clearance = intro.querySelector('.hero-intro__clearance');
  const titleTracks = hero.querySelectorAll('.hero-title__track');

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const viewport = window.visualViewport;
  let active = false;
  let skyMoving = true;
  let contourField;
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
    const y = besideBird ? height * .21 : belowBird + lowerSpace / 2;
    const tilt = besideBird ? 19 : -19;
    const transform = `translate(${x} ${y}) scale(${scale}) rotate(${tilt})`;
    system.setAttribute('transform', transform);
    orbitClearance.setAttribute('transform', transform);
  }

  function setSkyMotion(moving) {
    contourField?.setPlaying(moving);
    if (moving === skyMoving) return;
    skyMoving = moving;
    if (moving) intro.unpauseAnimations();
    else intro.pauseAnimations();
  }

  // Both halves contain the same whole number of phrases and cover the viewport.
  function fillTitleTracks() {
    for (const track of titleTracks) {
      const groups = track.querySelectorAll('.hero-title__group');
      const phrase = groups[0]?.firstElementChild;
      const width = track.parentElement.clientWidth;
      const phraseWidth = phrase?.getBoundingClientRect().width;
      if (!width || !phraseWidth) continue;

      const copies = Math.ceil((width + 1) / phraseWidth);
      for (const group of groups) {
        while (group.children.length < copies) group.append(phrase.cloneNode(true));
        while (group.children.length > copies) group.lastElementChild.remove();
      }

      const groupWidth = groups[0].getBoundingClientRect().width;
      const viewportPeriod = width <= 700 ? 20 : 25;
      track.style.setProperty('--hero-title-period', `${groupWidth / width * viewportPeriod}s`);
    }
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
    fillTitleTracks();
    layoutSky(width, height);
    if (active && width > 0 && height > 0) {
      if (contourField === undefined) contourField = createContourField();
      contourField?.resize(width, height);
    }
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
    hero.style.setProperty('--hero-intro-progress', progress);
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

  function createContourField() {
    const canvas = intro.querySelector('.hero-intro__contour-canvas');
    const gl = canvas?.getContext('webgl2', {
      alpha: true,
      antialias: false,
      depth: false,
      premultipliedAlpha: false,
      powerPreference: 'low-power'
    });
    if (!gl) return null;
    const viewportLimit = gl.getParameter(gl.MAX_VIEWPORT_DIMS);

    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
      gl.deleteShader(shader);
      return null;
    }

    const vertex = compile(gl.VERTEX_SHADER, `#version 300 es
      void main() {
        vec2 point = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
        gl_Position = vec4(point, 0.0, 1.0);
      }
    `);
    const fragment = compile(gl.FRAGMENT_SHADER, `#version 300 es
      precision highp float;
      precision highp int;
      uniform vec2 resolution;
      uniform float pixelScale;
      uniform float seconds;
      uniform vec3 cursor;
      uniform sampler2D revealTrail;
      uniform vec2 viewportSize;
      uniform vec2 birdRadius;
      uniform mat3 viewToOrbit;
      out vec4 color;

      float gradientAt(ivec3 cell, vec3 offset) {
        uint key = uint(cell.x) * 1597334677u ^ uint(cell.y) * 3812015801u ^ uint(cell.z) * 2798796415u;
        key = (key ^ (key >> 16u)) * 2246822519u;
        key ^= key >> 13u;
        vec3 gradient = vec3(float(key & 1u), float((key >> 1u) & 1u), float((key >> 2u) & 1u)) * 2.0 - 1.0;
        gradient[int((key >> 3u) % 3u)] = 0.0;
        return dot(gradient, offset) * 0.7071;
      }

      float fieldAt(vec3 point) {
        ivec3 cell = ivec3(floor(point));
        vec3 f = fract(point);
        vec3 weight = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
        float a = mix(gradientAt(cell, f),
          gradientAt(cell + ivec3(1, 0, 0), f - vec3(1, 0, 0)), weight.x);
        float b = mix(gradientAt(cell + ivec3(0, 1, 0), f - vec3(0, 1, 0)),
          gradientAt(cell + ivec3(1, 1, 0), f - vec3(1, 1, 0)), weight.x);
        float c = mix(gradientAt(cell + ivec3(0, 0, 1), f - vec3(0, 0, 1)),
          gradientAt(cell + ivec3(1, 0, 1), f - vec3(1, 0, 1)), weight.x);
        float d = mix(gradientAt(cell + ivec3(0, 1, 1), f - vec3(0, 1, 1)),
          gradientAt(cell + ivec3(1, 1, 1), f - vec3(1, 1, 1)), weight.x);
        return mix(mix(a, b, weight.y), mix(c, d, weight.y), weight.z);
      }

      void main() {
        float cursorRadius = min(115.0 * pixelScale, min(resolution.x, resolution.y) * 0.24);
        float cursorDistance = length(gl_FragCoord.xy - cursor.xy * resolution);
        float t = clamp(cursorDistance / max(cursorRadius, 1.0), 0.0, 1.0);
        float falloff = 1.0 - t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
        float pullSize = min(4.2 * pixelScale, cursorRadius * 0.045);
        vec2 pull = vec2(0.82, -0.57) * (pullSize * falloff * cursor.z);
        vec2 position = (gl_FragCoord.xy - pull - resolution * 0.5) / min(resolution.y, resolution.x * 1.5);
        float phase = seconds * 0.10;
        // Sample consecutive slices through a smoothly warped three-dimensional field.
        float bend = fieldAt(vec3(position + vec2(12.7, 8.2), 2.7 + phase * 0.13));
        vec2 terrain = position * 1.58 + bend * vec2(0.49, 0.36) + vec2(5.3, 11.7);
        float bands = (0.5 + fieldAt(vec3(terrain, 7.43 + phase))) * 5.8;
        float distanceToLine = abs(fract(bands + 0.5) - 0.5);
        float changePerPixel = max(length(vec2(dFdx(bands), dFdy(bands))), 0.0001);
        float coverage = 1.0 - smoothstep(0.16 * pixelScale, 0.43 * pixelScale + 0.50,
          distanceToLine / changePerPixel);
        float ink = texture(revealTrail, gl_FragCoord.xy / resolution).a;
        // The shared reveal mask changes both the terrain fill and its outline.
        // Contour edges inside the ink become a lighter warm grey.
        vec3 inkPaper = vec3(0.96, 0.96, 0.94);
        vec3 inkOutline = vec3(0.91, 0.915, 0.88);
        vec3 inkFill = mix(inkPaper, inkOutline, mod(floor(bands), 2.0));
        vec3 inkColor = mix(inkFill, inkOutline, coverage);
        vec2 viewPoint = vec2(gl_FragCoord.x / resolution.x,
          1.0 - gl_FragCoord.y / resolution.y) * viewportSize;
        vec2 orbitPoint = (viewToOrbit * vec3(viewPoint, 1.0)).xy / vec2(266.0, 138.0);
        float orbitClear = smoothstep(0.83, 1.0, length(orbitPoint));
        float birdClear = smoothstep(0.52, 1.0,
          length((viewPoint - viewportSize * 0.5) / max(birdRadius, vec2(1.0))));
        float lineAlpha = coverage * 0.55 * orbitClear * birdClear;
        float alpha = lineAlpha * (1.0 - ink) + ink;
        vec3 premultiplied = vec3(0.72, 0.69, 0.62) * lineAlpha * (1.0 - ink)
          + inkColor * ink;
        color = vec4(premultiplied / max(alpha, 0.0001), alpha);
      }
    `);
    if (!vertex || !fragment) {
      if (vertex) gl.deleteShader(vertex);
      if (fragment) gl.deleteShader(fragment);
      return null;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return null;
    }
    gl.useProgram(program);
    const resolution = gl.getUniformLocation(program, 'resolution');
    const pixelScale = gl.getUniformLocation(program, 'pixelScale');
    const seconds = gl.getUniformLocation(program, 'seconds');
    const cursorUniform = gl.getUniformLocation(program, 'cursor');
    const viewportUniform = gl.getUniformLocation(program, 'viewportSize');
    const birdRadiusUniform = gl.getUniformLocation(program, 'birdRadius');
    const orbitUniform = gl.getUniformLocation(program, 'viewToOrbit');
    const revealTexture = gl.createTexture();
    if (!revealTexture) {
      gl.deleteProgram(program);
      return null;
    }
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, revealTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.uniform1i(gl.getUniformLocation(program, 'revealTrail'), 0);

    let scheduled = 0;
    let elapsed = 0;
    let previous;
    let paintedAt = -Infinity;
    let visible = false;
    let lost = false;
    const cursor = {
      x: { value: .5, target: .5, velocity: 0 },
      y: { value: .5, target: .5, velocity: 0 },
      strength: 0,
      inside: false
    };
    const followRate = 24;

    function followAxis(axis, delta, decay) {
      // The closed-form critically damped spring keeps velocity continuous.
      const error = axis.value - axis.target;
      const slope = axis.velocity + followRate * error;
      axis.value = axis.target + (error + slope * delta) * decay;
      axis.velocity = (axis.velocity - followRate * slope * delta) * decay;
    }

    function moveCursor(event) {
      if (event.pointerType !== 'mouse' || !scheduled) return;
      const box = hero.getBoundingClientRect();
      if (box.width === 0 || box.height === 0) return;
      cursor.x.target = clamp((event.clientX - box.left) / box.width);
      cursor.y.target = 1 - clamp((event.clientY - box.top) / box.height);
      if (cursor.strength === 0) {
        cursor.x.value = cursor.x.target;
        cursor.y.value = cursor.y.target;
        cursor.x.velocity = 0;
        cursor.y.velocity = 0;
      }
      cursor.inside = true;
    }

    function releaseCursor() {
      cursor.inside = false;
    }

    function paint() {
      gl.uniform1f(seconds, elapsed);
      gl.uniform3f(cursorUniform, cursor.x.value, cursor.y.value, cursor.strength);
      gl.uniform2f(birdRadiusUniform, clearance.rx.baseVal.value, clearance.ry.baseVal.value);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!visible) {
        intro.classList.add('hero-intro--contour-field');
        visible = true;
      }
    }

    function updateRevealMask(event) {
      if (lost) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, revealTexture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, event.detail);
      paint();
    }

    function tick(now) {
      const delta = previous === undefined ? 0 : Math.min(now - previous, 50) / 1000;
      elapsed += delta;
      previous = now;

      const decay = Math.exp(-followRate * delta);
      followAxis(cursor.x, delta, decay);
      followAxis(cursor.y, delta, decay);
      const targetStrength = cursor.inside ? 1 : 0;
      const ease = 1 - Math.exp(-delta / (cursor.inside ? .16 : .26));
      cursor.strength += (targetStrength - cursor.strength) * ease;
      const fading = Math.abs(targetStrength - cursor.strength) > .004;
      if (!fading) cursor.strength = targetStrength;
      const tracking = cursor.inside && (
        Math.abs(cursor.x.target - cursor.x.value) + Math.abs(cursor.y.target - cursor.y.value) > .00035
      );

      if (now - paintedAt >= (fading || tracking ? 14 : 30)) {
        paint();
        paintedAt = now;
      }
      scheduled = requestAnimationFrame(tick);
    }

    function setPlaying(playing) {
      if (playing && !lost) {
        if (!scheduled) scheduled = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(scheduled);
        scheduled = 0;
        previous = undefined;
        cursor.strength = 0;
        releaseCursor();
      }
    }

    hero.addEventListener('pointermove', moveCursor, { passive: true });
    hero.addEventListener('hero-reveal-mask', updateRevealMask);
    hero.addEventListener('pointerleave', releaseCursor);
    hero.addEventListener('pointercancel', releaseCursor);
    window.addEventListener('blur', releaseCursor);
    canvas.addEventListener('webglcontextlost', () => {
      lost = true;
      setPlaying(false);
      hero.removeEventListener('pointermove', moveCursor);
      hero.removeEventListener('hero-reveal-mask', updateRevealMask);
      hero.removeEventListener('pointerleave', releaseCursor);
      hero.removeEventListener('pointercancel', releaseCursor);
      window.removeEventListener('blur', releaseCursor);
      intro.classList.remove('hero-intro--contour-field');
    });

    return {
      resize(width, height) {
        if (lost) return;
        // Match physical display pixels. Enlarging a 1600px backing surface on
        // wide or high-density screens makes the thin contour edges stair-step.
        const ratio = Math.min(devicePixelRatio || 1,
          viewportLimit[0] / width, viewportLimit[1] / height);
        const w = Math.max(1, Math.round(width * ratio));
        const h = Math.max(1, Math.round(height * ratio));
        if (canvas.width !== w) canvas.width = w;
        if (canvas.height !== h) canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(resolution, w, h);
        gl.uniform1f(pixelScale, ratio);
        gl.uniform2f(viewportUniform, width, height);
        const matrix = system.transform.baseVal.consolidate().matrix.inverse();
        gl.uniformMatrix3fv(orbitUniform, false, new Float32Array([
          matrix.a, matrix.b, 0, matrix.c, matrix.d, 0, matrix.e, matrix.f, 1
        ]));
        paint();
      },
      setPlaying
    };
  }

  window.addEventListener('scroll', () => { if (active) schedule(); }, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('load', () => {
    resize();
    document.fonts?.ready.then(resize);
  }, { once: true });
  window.addEventListener('pageshow', resize);
  document.addEventListener('visibilitychange', schedule);
  if (viewport) viewport.addEventListener('resize', resize, { passive: true });
  if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', syncMotion);
  else reducedMotion.addListener(syncMotion);
  syncMotion();
})();
