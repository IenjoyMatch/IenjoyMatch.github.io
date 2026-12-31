// Layout bridge only. The fluid, pointer handling, idle timeline and renderer
// are the original classes from the reference site's current .05.js bundle.
window.HeroInkFluid = class HeroInkFluid {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.available = Boolean(window.HeroInkReferenceRuntime && window.WebGL2RenderingContext);
    this.active = false;
    this.enabled = false;
    this.automaticAllowed = true;
    this.automaticActive = false;
  }

  configure(world, viewportWidth) {
    if (!this.available) return;
    const width = Math.max(1, Math.round(viewportWidth));
    const height = Math.max(1, Math.round(viewportWidth * world.height / world.width));
    this.viewportWorld = { ...world };
    if (!this.active) this.world = { ...world };
    if (!this.reference) {
      this.world = { ...world };
      this.reference = window.HeroInkReferenceRuntime.create(width, height, `
        precision highp float;
        uniform sampler2D tCursorEffect;
        varying vec2 uv;
        void main() {
          vec4 textureCursorEffect = texture2D(tCursorEffect,
            vec2(0.025 + uv.x * 0.95, 0.025 + uv.y * 0.95));
          textureCursorEffect.rgb = 1.0 - textureCursorEffect.rgb;
          float cursorEffect = step(0.1, textureCursorEffect.r);
          gl_FragColor = vec4(vec3(cursorEffect), cursorEffect);
        }
      `);
      // Leave 2.5 seconds between the downward sweep and its upward return.
      const timeline = this.reference.idle.timeline;
      const sweeps = timeline.getChildren(false, true, false);
      const returnStart = sweeps.find(tween => tween.startTime() > 0).startTime();
      const downwardEnd = Math.max(...sweeps.filter(tween => tween.startTime() < returnStart)
        .map(tween => tween.endTime()));
      timeline.shiftChildren(downwardEnd + 2.5 - returnStart, false, returnStart);
      this.canvas = this.reference.host.renderer.instance.domElement;
      this.width = width;
      this.height = height;
      return;
    }
    if (width === this.width && height === this.height) return;
    this.width = width;
    this.height = height;
    this.world = { ...world };
    const { host, cursor } = this.reference;
    host.sizes.width = width;
    host.sizes.height = height;
    host.sizes.pixelRatio = width > 768 ? Math.min(devicePixelRatio, 1.25) : Math.min(devicePixelRatio, 2);
    host.renderer.resize();
    cursor.resize();
    cursor.sourceTarget.setSize(width, height);
  }

  get isAutomatic() {
    return this.reference && !this.reference.idle.isMoving;
  }

  setAutomaticAllowed(allowed) {
    this.automaticAllowed = allowed;
    if (!this.reference) return;
    if (!allowed) this.pause();
    else if (this.enabled) {
      // The zoom switch resumes the original timeline at its saved position.
      const { idle } = this.reference;
      idle.isMoving = idle.isMovingPrevious = false;
      idle.timeline.play();
    }
  }

  setVisible(visible) {
    this.enabled = visible;
    if (!this.reference) return;
    if (!visible) this.pause();
    else if (this.wasVisible) this.reference.idle.move();
    if (visible) this.wasVisible = true;
  }

  pause() {
    const { idle } = this.reference;
    idle.timeline.pause();
    idle.isMoving = idle.isMovingPrevious = true;
    this.automaticActive = false;
    clearTimeout(idle.initial);
    clearTimeout(idle.moveTimeout);
    clearInterval(idle.idleInterval);
  }

  setPointer(x, y) {
    // The hero sits below the navigation. Convert its coordinates before the
    // original reference input code reads them, including at the initial size.
    this.artPoint = { x, y };
  }

  primePointer(previous, current) {
    if (!this.reference) return;
    const normalize = point => ({
      x: (point.x - this.world.left) / this.world.width * 2 - 1,
      y: -(point.y - this.world.top) / this.world.height * 2 + 1
    });
    const before = normalize(previous), after = normalize(current);
    const { host, cursor } = this.reference;
    host.mouse.normalized.current.set(after.x, after.y);
    for (const pointer of [cursor.mouse, cursor.simulation.externalForce.mouse]) {
      pointer.coords_old.set(before.x, before.y);
      pointer.setCoords(after.x, after.y);
    }
    this.artPoint = current;
  }

  step() {
    if (!this.reference || !this.enabled) return false;
    const { host, idle, cursor } = this.reference;
    if (!this.automaticAllowed) {
      idle.isMoving = true;
      idle.timeline.pause();
    }
    // A paused fromTo timeline can still hold its last tween's initial values.
    // Initialize the original starting frame before its idle update samples it.
    // This also runs when a real gesture hands control back to the idle path.
    if (!idle.isMoving && idle.isMovingPrevious) {
      idle.timeline.seek(0, true);
      idle.timeline.render(0, true, true);
    }
    idle.update();
    // Coordinate adapter: the original automatic path reaches this viewport's
    // edges, rather than the reference site's narrower 75% horizontal range.
    if (!idle.isMoving) {
      idle.idleCursor.x /= .75;
      if (!this.automaticActive) {
        // Relocating to an automatic start/resume point is not a brush move.
        // Prime both original input histories, including when a simulation
        // frame is skipped by the reference engine's 60 Hz clock.
        for (const pointer of [cursor.mouse, cursor.simulation.externalForce.mouse]) {
          pointer.coords.copy(idle.idleCursor);
          pointer.coords_old.copy(idle.idleCursor);
          pointer.diff.set(0, 0);
        }
      }
    }
    this.automaticActive = !idle.isMoving;
    if (this.artPoint && idle.isMoving) {
      const x = (this.artPoint.x - this.world.left) / this.world.width * 2 - 1;
      const y = -(this.artPoint.y - this.world.top) / this.world.height * 2 + 1;
      host.mouse.normalized.current.set(x, y);
      for (const pointer of [cursor.mouse, cursor.simulation.externalForce.mouse]) {
        if (pointer.coords.x !== x || pointer.coords.y !== y) pointer.setCoords(x, y);
      }
    }
    const renderer = host.renderer.instance;
    const before = renderer.info.render.frame;
    cursor.update();
    host.mouse.update();
    this.active = true;
    return renderer.info.render.frame !== before;
  }

  render() {
    if (!this.reference) return;
    const { host, cursor, scene, camera } = this.reference;
    const renderer = host.renderer.instance;
    // Read the reference's color texture using its original inversion and .1
    // threshold. The result is shared by this site's bird, contours and galaxy.
    renderer.setRenderTarget(cursor.sourceTarget);
    renderer.render(cursor.scene, cursor.camera);
    renderer.setRenderTarget(null);
    renderer.render(scene, camera);
  }

  clear() {
    if (!this.reference) return;
    const { host, cursor } = this.reference;
    const renderer = host.renderer.instance;
    for (const target of Object.values(cursor.simulation.fbos)) {
      renderer.setRenderTarget(target);
      renderer.clear();
    }
    renderer.setRenderTarget(null);
    this.active = false;
    this.artPoint = null;
    if (this.viewportWorld) this.world = { ...this.viewportWorld };
  }
};
