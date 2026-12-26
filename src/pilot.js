// Piloto automático compartido por las pruebas y por ?auto
import { wrap } from './physics.js?v=5ca1bb9';
export function pilot(b, { air = true, turbo = false, flip = false } = {}) {
  const t = b.track, ahead = Math.min(t.L, b.s + 7 + b.speed * .35), a = t.pos(ahead, t.line(ahead));
  const e = wrap(Math.atan2(a.x - b.x, a.z - b.z) - b.yaw);
  const inp = { steer: b.grounded ? Math.max(-1, Math.min(1, -e * 5)) : 0, up: false, down: false };
  if (b.grounded) {
    const k = Math.abs(t.curv(b.s + 6));
    inp.down = k > .022 && b.speed > 26.5 && Math.abs(inp.steer) > .35;   // derrapa en las curvas cerradas
    inp.up = turbo && !inp.down && b.turbo > .05 && Math.abs(t.curv(b.s + 25)) < .005 && !b.off;
  }
  else if (air && !b.down) {
    const p = b.predict();
    let err = wrap(p.pitch - b.pitch - b.pitchVel * .16);
    if (flip && p.t + b.airT > 1.5 && b.rot < 4.6) err = 1;
    inp.up = err < -.05; inp.down = err > .05;
  }
  return inp;
}
