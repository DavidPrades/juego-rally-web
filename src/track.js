// Circuito: recorrido por tramos rectos y curvas, relieve y saltos. Sin gráficos, para poder probarlo en Node.
export const W = 6;            // semiancho de la pista
const DS = 1;                  // una muestra por metro
const sm = t => (t = Math.min(1, Math.max(0, t)), t * t * (3 - 2 * t));

// Cada salto: at = metros dentro del tramo, h = altura, up/top/down = subida, hueco y recepción
export const CANTERA = {
  id: 'cantera-1', name: 'La Cantera',
  segs: [
    { l: 200, j: [{ at: 62, h: 1.7, up: 8, top: 14, down: 16 }, { at: 126, h: 2.5, up: 10, top: 19, down: 22 }] },
    { a: -90, r: 30 },
    { l: 140, j: [{ at: 36, h: 2.8, up: 10, top: 28, down: 27, gap: .75 }] },
    { a: -90, r: 30 },
    { l: 205, j: [{ at: 18, n: 6, p: 8, h: .7 }, { at: 98, h: 2.6, up: 10, top: 29, down: 30 }] },
    { a: 180, r: 40 },
    { l: 220, j: [{ at: 78, h: 4.3, up: 13, top: 33, down: 36, gap: .7 }] },
    { a: 75, r: 38 },
    { l: 90, j: [{ at: 16, h: 1.5, up: 8, top: 16, down: 22 }] },
    { a: -110, r: 32 },
    { l: 160, j: [{ at: 40, h: 2.9, up: 10, top: 30, down: 30, gap: .6 }] },
    { a: -75, r: 34 },
    { l: 280, j: [{ at: 14, n: 4, p: 9, h: .7 }, { at: 92, h: 4.8, up: 13, top: 40, down: 42 }] },
  ],
};

export function natural(x, z) {
  return 4.2 * Math.sin(x * .017 + 1.2) * Math.cos(z * .015 + .4)
    + 1.9 * Math.sin(x * .041 + z * .033) + .8 * Math.sin(z * .083 - x * .061);
}

function featureH(f, s) {
  const x = s - f.at;
  if (x <= 0 || x >= f.len) return 0;
  if (f.n) return f.h * (1 - Math.cos(2 * Math.PI * x / f.p)) / 2;
  if (x < f.up) return f.h * Math.pow(x / f.up, 1.5);
  const t = x - f.up;
  if (t < f.top) return f.h * (1 - (f.gap || 0) * Math.min(sm(t / 4), sm((f.top - t) / 7)));
  return f.h * (1 + Math.cos(Math.PI * (t - f.top) / f.down)) / 2;
}

export function buildTrack(def) {
  // Curvatura cruda, suavizada para que las curvas entren progresivas
  let raw = [], feats = [];
  for (const g of def.segs) {
    const start = raw.length * DS;
    const len = g.l ?? Math.abs(g.a) * Math.PI / 180 * g.r;
    const n = Math.round(len / DS);
    const k = g.a ? (g.a * Math.PI / 180) / (n * DS) : 0;
    for (let i = 0; i < n; i++) raw.push(k);
    for (const j of g.j || []) feats.push({ ...j, at: start + j.at, len: j.n ? j.n * j.p : j.up + j.top + j.down });
  }
  const blur = (a, r, pass = 1) => {
    for (let p = 0; p < pass; p++) a = a.map((_, i) => {
      let t = 0, c = 0;
      for (let j = Math.max(0, i - r); j <= Math.min(a.length - 1, i + r); j++) { t += a[j]; c++; }
      return t / c;
    });
    return a;
  };
  const K = blur(raw, 7), n = K.length;
  const X = [0], Z = [0], T = [0];
  for (let i = 1; i < n; i++) {
    T[i] = T[i - 1] + K[i - 1] * DS;
    const m = (T[i] + T[i - 1]) / 2;
    X[i] = X[i - 1] + Math.sin(m) * DS; Z[i] = Z[i - 1] + Math.cos(m) * DS;
  }
  const B = blur(X.map((x, i) => natural(x, Z[i])), 12, 2);
  const L = (n - 1) * DS;
  const at = (a, s) => { const f = Math.min(Math.max(s / DS, 0), n - 1.0001), i = f | 0; return a[i] + (a[i + 1] - a[i]) * (f - i); };

  function nearest(x, z, hint, out = {}) {
    let a = 0, b = n - 1;
    if (hint != null) { a = Math.max(0, (hint | 0) - 12); b = Math.min(n - 1, (hint | 0) + 12); }
    let bi = a, bd = Infinity;
    for (let i = a; i <= b; i++) { const q = (x - X[i]) ** 2 + (z - Z[i]) ** 2; if (q < bd) { bd = q; bi = i; } }
    let best = Infinity;
    for (let i = Math.max(0, bi - 1); i < Math.min(n - 1, bi + 1); i++) {
      const dx = X[i + 1] - X[i], dz = Z[i + 1] - Z[i], l2 = dx * dx + dz * dz;
      const t = Math.min(1, Math.max(0, ((x - X[i]) * dx + (z - Z[i]) * dz) / l2));
      const ex = x - X[i] - dx * t, ez = z - Z[i] - dz * t, q = ex * ex + ez * ez;
      if (q < best) { best = q; out.s = (i + t) * DS; out.d = Math.sqrt(q) * (ex * dz - ez * dx >= 0 ? 1 : -1); }
    }
    return out;           // d > 0: a la izquierda
  }
  function trackH(s) { let h = at(B, s); for (const f of feats) if (s > f.at && s < f.at + f.len) h += featureH(f, s); return h; }
  function heightAt(x, z, s, d) {
    const ad = Math.abs(d), nat = natural(x, z);
    if (ad >= W + 10) return nat;
    const k = at(K, s), outer = -Math.sign(k) * d;
    const berm = outer > 0 ? Math.min(1, Math.abs(k) * 30) * 2 * sm((outer - 2) / (W - 1)) : 0;
    const e = sm((ad - W - 1) / 9);
    return (trackH(s) + berm) * (1 - e) + nat * e;
  }
  const tmp = {};
  const ground = (x, z, hint) => { nearest(x, z, hint, tmp); return heightAt(x, z, tmp.s, tmp.d); };
  const pos = (s, d = 0) => {
    const t = at(T, s);
    return { x: at(X, s) + Math.cos(t) * d, z: at(Z, s) - Math.sin(t) * d, yaw: t };
  };
  // Punto de reaparición: antes del salto, con carrerilla
  const bad = s => feats.some(f => s > f.at - (f.n ? 8 : 30) && s < f.at + f.len + 2);
  const safe = s => { while (s > 14 && bad(s)) s--; return Math.max(14, s); };

  return { def, X, Z, T, K, L, n, feats, start: 14, finish: L - 38, nearest, heightAt, ground, pos, safe, curv: s => at(K, s) };
}
