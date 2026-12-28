// Project Zero — mobile touch controls (no-skill VALORANT-style touch HUD).
// Hidden on desktop; auto-enables on touch devices or on the first touch input.
// Pointer Events are used so multi-touch (move + aim + fire) works without Pointer Lock.

const STICK_ACTION = 0.10;   // knob dead-zone (0..1 of travel)
const STICK_RUN = 0.85;      // push this far to run; below is the walk band

export class TouchControls {
  constructor({ root, weaponRail, actions }) {
    this.root = root || document.getElementById('touch-hud');
    this.weaponRail = weaponRail || document.getElementById('weapon-rail');
    this.actions = actions || {};

    this.enabled = false;
    // Shared state read by main.js every frame (player movement / crouch / walk).
    this.state = { moving: false, x: 0, y: 0, mag: 0, walk: false, crouch: false };

    this.aimPointers = new Map();  // pointerId -> { x, y } (right-side drag + fire-button drag)
    this.firePointers = new Set(); // pointerIds currently holding a fire button
    this.holds = new Map();        // pointerId -> { release() } for jump / E hold
    this.pressEls = new Map();     // pointerId -> element showing pressed feedback
    this.stickId = null;
    this.stickCenter = { x: 0, y: 0 };
    this.stickMax = 40;
    this._lastUi = {};

    if (!this.root) return;
    this._cache();
    this._bind();
    this._detect();
  }

  // -------------------------------------------------------------------------
  // DOM / detection
  // -------------------------------------------------------------------------
  _cache() {
    const q = sel => this.root.querySelector(sel);
    this.aimEl = q('#touch-aim');
    this.stickEl = q('#touch-stick');
    this.knobEl = q('#touch-stick-knob');
    this.fireEl = q('[data-touch="fire"]');
    this.fireAltEl = q('[data-touch="fire-alt"]');
    this.altEl = q('[data-touch="alt"]');
    this.reloadEl = q('[data-touch="reload"]');
    this.jumpEl = q('[data-touch="jump"]');
    this.crouchEl = q('[data-touch="crouch"]');
    this.actionEl = q('[data-touch="action"]');
    this.walkEl = q('[data-touch="walk"]');
    this.pauseEl = q('[data-touch="pause"]');
    this.altLabelEl = q('#tbtn-alt-label');
    this.altSubEl = q('#tbtn-alt-sub');
    this.actionSubEl = q('#tbtn-action-sub');
  }

  _detect() {
    const mq = window.matchMedia ? window.matchMedia.bind(window) : null;
    const coarse = !!(mq && mq('(hover: none) and (pointer: coarse)').matches);
    const anyCoarse = !!(mq && mq('(any-pointer: coarse)').matches);
    const touchPoints = (navigator.maxTouchPoints || 0) > 0;
    if (coarse || (anyCoarse && touchPoints)) this.enable();
  }

  enable() {
    if (this.enabled) return;
    this.enabled = true;
    document.body.classList.add('is-touch');
    document.documentElement.classList.add('is-touch');
    if (this.actions.onEnable) this.actions.onEnable();
  }

  // -------------------------------------------------------------------------
  // Event wiring
  // -------------------------------------------------------------------------
  _on(el, type, fn) {
    if (el) el.addEventListener(type, fn);
  }

  _accept(e) {
    if (e.pointerType === 'mouse') return false;
    if (!this.enabled) this.enable();
    if (this.actions.isPlaying && !this.actions.isPlaying()) return false;
    return true;
  }

  _bind() {
    if (this.aimEl) {
      this.aimEl.addEventListener('pointerdown', e => {
        if (!this._accept(e)) return;
        e.preventDefault();
        e.stopPropagation();
        this._startAim(e);
      });
    }

    if (this.stickEl) {
      this.stickEl.addEventListener('pointerdown', e => {
        if (!this._accept(e) || this.stickId !== null) return;
        e.preventDefault();
        e.stopPropagation();
        this._startStick(e);
      });
    }

    const fireDown = (e, el) => {
      if (!this._accept(e)) return;
      e.preventDefault();
      e.stopPropagation();
      const id = e.pointerId;
      if (this.firePointers.has(id)) return;
      this.firePointers.add(id);
      this._press(id, el);
      // While a fire finger is held, moving it also rotates the camera (aim tracking).
      this._startAim(e);
      if (this.firePointers.size === 1 && this.actions.fireDown) this.actions.fireDown();
    };
    this._on(this.fireEl, 'pointerdown', e => fireDown(e, this.fireEl));
    this._on(this.fireAltEl, 'pointerdown', e => fireDown(e, this.fireAltEl));

    this._on(this.altEl, 'pointerdown', e => {
      if (!this._accept(e)) return;
      if (this.altEl.classList.contains('is-disabled')) return;
      e.preventDefault();
      e.stopPropagation();
      this._press(e.pointerId, this.altEl);
      if (this.actions.altToggle) this.actions.altToggle();
    });

    this._on(this.reloadEl, 'pointerdown', e => {
      if (!this._accept(e)) return;
      e.preventDefault();
      e.stopPropagation();
      this._press(e.pointerId, this.reloadEl);
      if (this.actions.reload) this.actions.reload();
    });

    this._on(this.crouchEl, 'pointerdown', e => {
      if (!this._accept(e)) return;
      e.preventDefault();
      e.stopPropagation();
      this.state.crouch = !this.state.crouch;
      this.crouchEl.classList.toggle('is-active', this.state.crouch);
      this.crouchEl.setAttribute('aria-pressed', this.state.crouch ? 'true' : 'false');
    });

    this._on(this.walkEl, 'pointerdown', e => {
      if (!this._accept(e)) return;
      e.preventDefault();
      e.stopPropagation();
      this.state.walk = !this.state.walk;
      this.walkEl.classList.toggle('is-active', this.state.walk);
      this.walkEl.setAttribute('aria-pressed', this.state.walk ? 'true' : 'false');
    });

    this._on(this.jumpEl, 'pointerdown', e => {
      if (!this._accept(e) || this.holds.has(e.pointerId)) return;
      e.preventDefault();
      e.stopPropagation();
      this._press(e.pointerId, this.jumpEl);
      this.holds.set(e.pointerId, {
        el: this.jumpEl,
        release: () => { if (this.actions.jump) this.actions.jump(false); }
      });
      if (this.actions.jump) this.actions.jump(true);
    });

    this._on(this.actionEl, 'pointerdown', e => {
      if (!this._accept(e) || this.holds.has(e.pointerId)) return;
      e.preventDefault();
      e.stopPropagation();
      this._press(e.pointerId, this.actionEl);
      this.holds.set(e.pointerId, {
        el: this.actionEl,
        release: () => { if (this.actions.actionHold) this.actions.actionHold(false); }
      });
      if (this.actions.actionHold) this.actions.actionHold(true);
    });

    this._on(this.pauseEl, 'pointerdown', e => {
      if (!this._accept(e)) return;
      e.preventDefault();
      e.stopPropagation();
      if (this.actions.pause) this.actions.pause();
    });

    if (this.weaponRail) {
      this.weaponRail.addEventListener('pointerdown', e => {
        if (!this._accept(e)) return;
        const row = e.target && e.target.closest ? e.target.closest('.rail-slot') : null;
        if (!row) return;
        e.preventDefault();
        e.stopPropagation();
        const idx = Number(row.dataset.slot);
        if (Number.isInteger(idx) && idx >= 0 && this.actions.switchWeapon) {
          this.actions.switchWeapon(idx);
          row.classList.add('is-tapped');
          setTimeout(() => row.classList.remove('is-tapped'), 140);
        }
      });
    }

    window.addEventListener('pointermove', e => this._onMove(e), { passive: false });
    window.addEventListener('pointerup', e => this._onUp(e));
    window.addEventListener('pointercancel', e => this._onUp(e));
    window.addEventListener('blur', () => this.reset());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.reset(); });
    // Touch-capable hybrids that did not match the coarse media query: first real touch enables the HUD.
    window.addEventListener('touchstart', () => { if (!this.enabled) this.enable(); }, { capture: true, passive: true });
  }

  // -------------------------------------------------------------------------
  // Press feedback
  // -------------------------------------------------------------------------
  _press(id, el) {
    this.pressEls.set(id, el);
    el.classList.add('is-pressed');
  }

  _releasePress(id) {
    const el = this.pressEls.get(id);
    this.pressEls.delete(id);
    if (!el) return;
    let stillHeld = false;
    for (const other of this.pressEls.values()) {
      if (other === el) { stillHeld = true; break; }
    }
    if (!stillHeld) el.classList.remove('is-pressed');
  }

  // -------------------------------------------------------------------------
  // Aim drag (right-side empty space or a held fire finger)
  // -------------------------------------------------------------------------
  _startAim(e) {
    this.aimPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  }

  _onMove(e) {
    if (!this.enabled) return;
    const id = e.pointerId;
    const aim = this.aimPointers.get(id);
    if (aim) {
      const dx = e.clientX - aim.x;
      const dy = e.clientY - aim.y;
      aim.x = e.clientX;
      aim.y = e.clientY;
      if (dx !== 0 || dy !== 0) {
        if (e.cancelable) e.preventDefault();
        if (!this.actions.isPlaying || this.actions.isPlaying()) {
          if (this.actions.aim) this.actions.aim(dx, dy);
        }
      }
    }
    if (id === this.stickId) {
      if (e.cancelable) e.preventDefault();
      this._updateStick(e.clientX, e.clientY);
    }
  }

  _onUp(e) {
    const id = e.pointerId;
    if (id === this.stickId) this._endStick();

    if (this.firePointers.delete(id)) {
      if (this.firePointers.size === 0 && this.actions.fireUp) this.actions.fireUp();
    }
    this.aimPointers.delete(id);

    const hold = this.holds.get(id);
    if (hold) {
      this.holds.delete(id);
      try { hold.release(); } catch (err) { /* ignore */ }
    }
    this._releasePress(id);
  }

  // -------------------------------------------------------------------------
  // Virtual stick
  // -------------------------------------------------------------------------
  _startStick(e) {
    this.stickId = e.pointerId;
    const rect = this.stickEl.getBoundingClientRect();
    this.stickCenter.x = rect.left + rect.width / 2;
    this.stickCenter.y = rect.top + rect.height / 2;
    const knob = this.knobEl ? this.knobEl.offsetWidth : 0;
    this.stickMax = Math.max(16, rect.width / 2 - knob / 2 - 2);
    this.stickEl.classList.add('is-active');
    this._updateStick(e.clientX, e.clientY);
  }

  _updateStick(cx, cy) {
    const dx0 = cx - this.stickCenter.x;
    const dy0 = cy - this.stickCenter.y;
    const len = Math.hypot(dx0, dy0);
    const max = this.stickMax || 40;
    const clamped = Math.min(len, max);
    const magRaw = clamped / max;
    const mag = magRaw < STICK_ACTION ? 0 : magRaw;
    let dx = 0, dy = 0;
    if (len > 0.001 && mag > 0) {
      dx = dx0 / len * clamped;
      dy = dy0 / len * clamped;
    }
    this.state.x = mag > 0 ? (dx0 / len) * mag : 0;
    this.state.y = mag > 0 ? (-dy0 / len) * mag : 0; // screen up = forward
    this.state.mag = mag;
    this.state.moving = mag > 0;
    if (this.knobEl) this.knobEl.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`;
    if (this.stickEl) {
      this.stickEl.classList.toggle('is-run', mag >= STICK_RUN);
      this.stickEl.classList.toggle('is-walk', mag > 0 && mag < STICK_RUN);
    }
  }

  _endStick() {
    this.stickId = null;
    this.state.moving = false;
    this.state.x = 0;
    this.state.y = 0;
    this.state.mag = 0;
    if (this.knobEl) this.knobEl.style.transform = 'translate(0px, 0px)';
    if (this.stickEl) this.stickEl.classList.remove('is-active', 'is-run', 'is-walk');
  }

  // -------------------------------------------------------------------------
  // Reset transient controls (pause, leave, loading, blur)
  // -------------------------------------------------------------------------
  reset() {
    this.stickId = null;
    this.state.moving = false;
    this.state.x = 0;
    this.state.y = 0;
    this.state.mag = 0;
    this.state.walk = false;
    this.state.crouch = false;
    this.aimPointers.clear();
    this.holds.clear();
    if (this.firePointers.size > 0) {
      this.firePointers.clear();
      if (this.actions.fireUp) this.actions.fireUp();
    }
    for (const id of Array.from(this.pressEls.keys())) this._releasePress(id);
    this.pressEls.clear();
    if (this.knobEl) this.knobEl.style.transform = 'translate(0px, 0px)';
    if (this.stickEl) this.stickEl.classList.remove('is-active', 'is-run', 'is-walk');
    if (this.crouchEl) {
      this.crouchEl.classList.remove('is-active');
      this.crouchEl.setAttribute('aria-pressed', 'false');
    }
    if (this.walkEl) {
      this.walkEl.classList.remove('is-active');
      this.walkEl.setAttribute('aria-pressed', 'false');
    }
  }

  // -------------------------------------------------------------------------
  // Per-frame HUD state sync (called from main.js updateHud)
  // -------------------------------------------------------------------------
  sync(ui) {
    if (!this.enabled || !ui) return;
    const w = ui.weapon;
    const last = this._lastUi;

    let altLabel = 'ADS', altSub = '우클릭', altDisabled = false;
    if (w.type === 'spike') { altLabel = '—'; altSub = '사용 불가'; altDisabled = true; }
    else if (w.type === 'melee') { altLabel = '강공격'; altSub = '우클릭'; }
    else if (w.altBurst) { altLabel = '3점사'; altSub = '우클릭'; }
    else if (w.type === 'sniper') { altLabel = '스코프'; altSub = '우클릭'; }

    if (last.altLabel !== altLabel) {
      if (this.altLabelEl) this.altLabelEl.textContent = altLabel;
      last.altLabel = altLabel;
    }
    if (last.altSub !== altSub) {
      if (this.altSubEl) this.altSubEl.textContent = altSub;
      last.altSub = altSub;
    }
    if (last.altDisabled !== altDisabled) {
      this.altEl.classList.toggle('is-disabled', altDisabled);
      this.altEl.setAttribute('aria-disabled', altDisabled ? 'true' : 'false');
      last.altDisabled = altDisabled;
    }
    const altActive = !altDisabled && w.type !== 'melee' && !w.altBurst && !!ui.aiming;
    if (last.altActive !== altActive) {
      this.altEl.classList.toggle('is-active', altActive);
      last.altActive = altActive;
    }

    const busy = !!ui.reloading;
    if (last.busy !== busy) {
      this.reloadEl.classList.toggle('is-busy', busy);
      last.busy = busy;
    }

    const ready = !!ui.eReady;
    const active = !!ui.eActive;
    if (last.eReady !== ready) {
      this.actionEl.classList.toggle('is-ready', ready);
      last.eReady = ready;
    }
    if (last.eActive !== active) {
      this.actionEl.classList.toggle('is-active', active);
      last.eActive = active;
    }
    const eSub = ui.eSub || '홀드';
    if (last.eSub !== eSub) {
      if (this.actionSubEl) this.actionSubEl.textContent = eSub;
      last.eSub = eSub;
    }
  }
}
