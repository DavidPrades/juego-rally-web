// Física arcade de la moto, a paso fijo y sin gráficos.
import { W } from './track.js?v=5ca1bb9';
export const DT = 1 / 120, G = 20;
export const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const LIMIT = W - .5;                    // hasta aquí llega la moto: después está la valla
export const TIERS = [.5, 1.2, 2];              // segundos de derrape para cada nivel
const KICK = [0, 2.5, 4.5, 7];                  // empujón al soltar, según el nivel

export class Bike {
  constructor(track, power = 1) { this.track = track; this.power = power; this.events = []; this.q = {}; this.reset(); }

  reset() { this.turbo = .5; this.clean = 0; this.flow = 0; this.flips = 0; this.crashes = 0; this.place(this.track.start, 0); }

  place(s, speed) {
    const p = this.track.pos(s);
    Object.assign(this, {
      x: p.x, z: p.z, yaw: p.yaw, s, d: 0, y: this.track.ground(p.x, p.z, s),
      vx: Math.sin(p.yaw) * speed, vz: Math.cos(p.yaw) * speed, vy: 0,
      pitch: 0, pitchVel: 0, steer: 0, lean: 0, whip: 0, whipMin: 0, whipMax: 0, rot: 0, soil: null,
      grounded: true, airT: 0, down: 0, boosting: false, braking: false, slip: 0, off: false, drift: 0, dir: 0, tier: 0, brakeT: 0, upLock: false, downLock: false,
    });
    this.pitch = this.slope();
  }

  get speed() { return Math.hypot(this.vx, this.vz); }
  slope(yaw = this.yaw) {
    const fx = Math.sin(yaw) * .7, fz = Math.cos(yaw) * .7, t = this.track;
    return Math.atan2(t.ground(this.x + fx, this.z + fz, this.s) - t.ground(this.x - fx, this.z - fz, this.s), 1.4);
  }

  // Dónde y con qué inclinación caerá si sigue la parábola actual
  predict() {
    let { x, y, z, vy, s } = this, t = 0; const h = .03, o = {};
    while (t < 5) {
      vy -= G * h; x += this.vx * h; z += this.vz * h; y += vy * h; t += h;
      this.track.nearest(x, z, s, o); s = o.s;
      if (y <= this.track.heightAt(x, z, s, o.d)) break;
    }
    const v = this.speed || 1, fx = this.vx / v * .7, fz = this.vz / v * .7;
    return { t, s, pitch: Math.atan2(this.track.ground(x + fx, z + fz, s) - this.track.ground(x - fx, z - fz, s), 1.4) };
  }

  crash() {
    this.crashes++; this.down = .95; this.flow = 0; this.boosting = false; 
    this.events.push({ type: 'crash', vx: this.vx, vy: this.vy, vz: this.vz });
  }

  step(inp) {
    const dt = DT, t = this.track;
    if (this.down > 0) {
      this.down -= dt;
      if (this.down <= 0) { this.place(t.safe(this.s), 17); this.events.push({ type: 'respawn' }); }
      return;
    }
    this.steer += (inp.steer - this.steer) * (1 - Math.exp(-17 * dt));
    if (!inp.up) this.upLock = false;
    if (!inp.down) this.downLock = false;
    if (this.grounded) this.ride(inp, dt); else this.fly(inp, dt);
    if (this.down > 0) return;

    t.nearest(this.x, this.z, this.s, this.q); this.s = this.q.s; this.d = this.q.d;
  }

  // Valla a los dos lados: no deja salir. Rozarla frena y un golpe fuerte corta el ritmo.
  fence(dt) {
    const t = this.track, q = this.q; t.nearest(this.x, this.z, this.s, q);
    const over = Math.abs(q.d) - LIMIT;
    if (over < 0) { this.off = false; return; }
    const side = Math.sign(q.d), p = t.pos(q.s), nx = Math.cos(p.yaw) * side, nz = -Math.sin(p.yaw) * side;
    this.x -= nx * over; this.z -= nz * over;
    const v = this.speed, vn = this.vx * nx + this.vz * nz;
    if (vn > 0) {
      this.vx -= nx * vn * 1.2; this.vz -= nz * vn * 1.2;
      // El frenazo fuerte es solo para los golpes; rozando se pierde poco a poco
      const k = v * (vn > 4 ? 1 - Math.min(.3, vn * .015) : Math.exp(-.35 * dt)) / (this.speed || 1); this.vx *= k; this.vz *= k;
      if (vn > 4) this.events.push({ type: 'wall', v: vn });
      if (vn > 9) { this.flow = 0; this.drift = this.tier = 0; }   // sigue derrapando, pero pierde lo cargado
    }
    const e = wrap(this.yaw - p.yaw);
    if (e * side > 0) this.yaw -= e * (1 - Math.exp(-9 * dt));
    this.off = true;
  }

  endDrift(reward = true) {
    const tier = this.tier, time = this.drift;
    this.drift = this.dir = this.tier = 0;
    if (!reward || !tier) return 0;
    this.turbo = Math.min(1, this.turbo + .05 * (tier - 1));
    this.events.push({ type: 'drift', t: time, tier });
    return KICK[tier];
  }

  ride(inp, dt) {
    const t = this.track;
    let sx = Math.sin(this.yaw), cx = Math.cos(this.yaw);
    let f = this.vx * sx + this.vz * cx, l = this.vx * cx - this.vz * sx;
    this.braking = inp.down && !this.downLock && f > 1;
    this.boosting = inp.up && this.turbo > 0 && !this.braking;
    this.brakeT = this.braking ? this.brakeT + dt : 0;
    // Derrape: freno + giro. Una vez empezado, sigue mientras se mantenga el freno,
    // y el giro solo lo cierra (hacia la curva) o lo abre (contramanillar)
    if (!this.dir && this.braking && f > 11 && Math.abs(inp.steer) > .3) this.dir = Math.sign(inp.steer);
    if (this.dir && (!this.braking || f < 8)) f += this.endDrift();
    const sliding = this.dir !== 0;
    if (sliding) {
      this.drift += dt; this.turbo = Math.min(1, this.turbo + (this.off ? 0 : .42) * dt);
      if (this.drift >= TIERS[this.tier]) this.events.push({ type: 'tier', tier: ++this.tier });
    }
    if (this.boosting) this.turbo = Math.max(0, this.turbo - .42 * dt);
    const soil = this.soil = t.soil(this.s, this.d);
    const vmax = Math.min(this.off ? 22 : (this.boosting ? 38 : 29) * (1 + this.flow * .025), soil ? soil.vmax : 99) * this.power, acc = this.boosting ? 30 : 18;
    f += (this.braking ? (sliding ? -4 : f > 6 ? (this.brakeT < .18 ? -9 : -26) : 0) : Math.max(this.off ? -12 : soil ? -soil.drag : -5, acc * (1 - f / vmax))) * dt;
    const sl = this.slope();
    f -= G * .3 * Math.sin(sl) * dt;

    const k = t.curv(this.s), inBerm = -Math.sign(k) * this.d > 2 && Math.abs(k) > .012;
    const rate = (2.7 - 1.15 * clamp(f / 34, 0, 1)) * (this.braking && !sliding ? 1.45 : 1) * (inBerm ? 1.2 : 1) * (soil ? soil.turn : 1) * clamp(f / 5, 0, 1);
    const turn = sliding ? this.dir * (.57 + .42 * this.steer * this.dir) : this.steer;
    this.yaw -= turn * rate * dt;
    // Ayuda suave: sin girar, la moto tiende a seguir la pista
    if (!inp.steer && !sliding) this.yaw += clamp(wrap(t.pos(this.s).yaw - this.yaw), -.6, .6) * 1.4 * dt;

    const grip = (sliding ? 3.2 : this.braking ? 4 : 7.5) * (inBerm ? 1.35 : 1) * (soil ? soil.grip : 1), l0 = Math.abs(l);
    l *= Math.exp(-grip * dt); f += (l0 - Math.abs(l)) * .35; this.slip = l;
    sx = Math.sin(this.yaw); cx = Math.cos(this.yaw);
    this.vx = sx * f + cx * l; this.vz = cx * f - sx * l;

    this.x += this.vx * dt; this.z += this.vz * dt; this.fence(dt);
    const gh = t.ground(this.x, this.z, this.s), gvy = (gh - this.y) / dt, vy = this.vy - G * dt;
    this.lean += (this.steer * clamp(f / 14, 0, 1) * .62 - this.lean) * (1 - Math.exp(-9 * dt));
    // Solo despega si el suelo cae de verdad un poco más adelante. Sin esto, dentro de las
    // curvas la moto daba saltitos que cortaban el derrape y el giro
    const gap = () => this.y + this.vy * .1 - G * .005 - t.ground(this.x + this.vx * .1, this.z + this.vz * .1, this.s);
    if (vy - gvy > .55 && gap() > .1) {
      const kick = this.endDrift() / (this.speed || 1); this.vx *= 1 + kick; this.vz *= 1 + kick;
      this.grounded = false; this.vy = vy; this.y += vy * dt;
      this.airT = 0; this.rot = 0; this.whipMin = this.whipMax = 0; this.soil = null; this.pitchVel = .2;
      this.upLock = inp.up; this.downLock = inp.down; this.boosting = this.braking = false;
      this.events.push({ type: 'jump' });
    } else {
      this.y = gh; this.vy = clamp(gvy, -25, 25);
      this.pitch += wrap(sl - this.pitch) * (1 - Math.exp(-16 * dt));
      this.whip *= Math.exp(-10 * dt);
    }
  }

  fly(inp, dt) {
    const t = this.track;
    this.airT += dt; this.slip = 0;
    const c = (inp.down && !this.downLock ? 1 : 0) - (inp.up && !this.upLock ? 1 : 0);
    if (c) this.pitchVel = clamp(this.pitchVel + c * 28 * dt, -7.4, 7.4);
    else this.pitchVel *= Math.exp(-8 * dt);
    this.pitch += this.pitchVel * dt; this.rot += this.pitchVel * dt;
    this.whip += (this.steer - this.whip) * (1 - Math.exp(-6 * dt));
    this.whipMax = Math.max(this.whipMax, this.whip);
    this.whipMin = Math.min(this.whipMin, this.whip);
    this.lean *= Math.exp(-4 * dt);
    const turn = -this.steer * .35 * dt, co = Math.cos(turn), si = Math.sin(turn);
    this.yaw += turn;
    [this.vx, this.vz] = [this.vx * co + this.vz * si, this.vz * co - this.vx * si];
    this.vy -= G * dt;
    this.x += this.vx * dt; this.z += this.vz * dt; this.y += this.vy * dt; this.fence(dt);
    const gh = t.ground(this.x, this.z, this.s);
    if (this.y > gh) return;

    this.y = gh; this.grounded = true;
    const sl = this.slope(), gvy = Math.tan(this.slope(Math.atan2(this.vx, this.vz))) * this.speed;
    const imp = Math.max(0, gvy - this.vy) * Math.cos(sl), diff = Math.abs(wrap(this.pitch - sl));
    if (this.airT > .4) {
      const flips = Math.floor((Math.abs(this.rot) + 1.1) / (2 * Math.PI));
      const sideways = Math.abs(this.whip) > .8;
      if (diff > .95 || imp > 28) { this.crash(); return; }
      const q = diff < .2 && imp < 17 && !sideways ? 'perfect' : diff < .38 && !sideways ? 'good' : 'rough';
      const whip = Math.max(this.whipMax, -this.whipMin) > .7 && !sideways;
      const whip2 = this.whipMax > .7 && this.whipMin < -.7 && !sideways;   // a un lado y luego al otro
      let mul = 1 - clamp((imp - 11) * .025, 0, .4);
      if (q === 'rough') mul *= .8; else if (q === 'perfect') { mul = Math.max(mul, 1) * 1.08; this.clean++; }
      this.flow = q === 'rough' ? 0 : Math.min(6, this.flow + (q === 'perfect' ? 1 : 0) + (flips || whip ? 1 : 0));
      this.vx *= mul; this.vz *= mul;
      this.turbo = Math.min(1, this.turbo + (q === 'perfect' ? .3 : q === 'good' ? .1 : 0) + (q === 'rough' ? 0 : flips * .5 + (whip ? .15 : 0)));
      this.flips += flips;
      this.events.push({ type: 'land', q, imp, diff, flips, back: this.rot > 0, whip, whip2, airT: this.airT, s: this.s });
    }
    this.pitch = wrap(this.pitch); this.vy = clamp(gvy, -25, 25);
  }
}
