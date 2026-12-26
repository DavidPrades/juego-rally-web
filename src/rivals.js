// Rivales: el piloto automático corre de verdad con la misma física. Su tiempo es la medalla.
import { Bike, DT } from './physics.js?v=5ca1bb9';
import { pilot } from './pilot.js?v=5ca1bb9';
export const RATE = 15;
export const sample = b => [b.x, b.y, b.z, b.yaw + b.whip * .9, b.pitch, b.lean + b.whip * .6, b.s].map(v => Math.round(v * 100) / 100);
const LEVELS = [['Bronce', .86, { air: false }, 0xe08a4a], ['Plata', .88, {}, 0xe6eef2], ['Oro', .96, { turbo: true }, 0xffcf45]];
export function makeRivals(track) {
  return LEVELS.map(([name, power, opts, color]) => {
    const b = new Bike(track, power), ghost = []; let time = 0;
    while (b.s < track.finish && time < 200) {
      b.step(pilot(b, opts)); b.events.length = 0; time += DT;
      if (ghost.length <= time * RATE) ghost.push(sample(b));
    }
    return { name, color, time, ghost, crashes: b.crashes };
  });
}
