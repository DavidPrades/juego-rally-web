// Puntos de estilo: aparte del tiempo, y repetir un truco cada vez puntúa la mitad.
const QUALITY = { perfect: 1.5, good: 1, rough: .5 };
export function trickOf(e) {
  if (e.flips > 1) return e.whip ? ['Doble mortal con whip', 1200] : ['Doble mortal', 900];
  if (e.flips) return e.whip ? ['Mortal con whip', 600] : [e.back ? 'Mortal atrás' : 'Mortal adelante', 350];
  if (e.whip2) return ['Latigazo doble', 250];
  return e.whip ? ['Whip', 100] : null;
}
export function makeStyle() {
  let done = {};
  return {
    total: 0,
    reset() { done = {}; this.total = 0; },
    land(e) {
      const t = trickOf(e); if (!t) return null;
      const [name, base] = t, times = done[name] || 0; done[name] = times + 1;
      const pts = Math.round(base * QUALITY[e.q] * .5 ** times / 10) * 10; this.total += pts;
      return { name, pts, repeated: times > 0 };
    },
  };
}
