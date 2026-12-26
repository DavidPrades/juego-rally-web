// Circuitos: recorrido por tramos rectos y curvas, relieve, saltos y suelos. Sin gráficos, para poder probarlo en Node.
export const W = 6;            // semiancho de la pista
const DS = 1;                  // una muestra por metro
const sm = t => (t = Math.min(1, Math.max(0, t)), t * t * (3 - 2 * t));

// Suelos que frenan: velocidad máxima, frenada, agarre y giro respecto a la tierra
export const SOILS = {
  mud: { kind: 'mud', vmax: 17, drag: 15, grip: .32, turn: .75, hint: 'Barro: pasa por el lado seco' },
  sand: { kind: 'sand', vmax: 21, drag: 11, grip: .7, turn: .9, hint: 'Arena blanda: vuelve al centro' },
};

// Cada salto (j): at = metros dentro del tramo, h = altura, up/top/down = subida, hueco y recepción; n y p = baches
// Cada charco de barro (m): at y len en metros; side = lado que ocupa (1 izquierda, -1 derecha)
// theme = ambiente (src/themes.js); v = versión del récord, se sube si cambia la pista
export const CANTERA = {
  id: 'cantera-1', slug: 'cantera', v: 4, name: 'La Cantera', theme: 'cantera',
  sub: 'Saltos grandes y curvas amplias. El gas va solo: derrapa, vuela y clava la caída.',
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

export const BOSQUE = {
  id: 'bosque', slug: 'bosque', v: 1, name: 'El Bosque', theme: 'bosque', relief: { amp: .8, freq: 1.1 },
  sub: 'Curvas enlazadas, saltos cortos y barro. Aquí gana quien traza bien.',
  segs: [
    { l: 120, j: [{ at: 55, h: 1.2, up: 7, top: 9, down: 14 }] },
    { a: 40, r: 30 }, { a: -80, r: 30 }, { a: 40, r: 30 },
    { l: 50, m: [{ at: 12, len: 26, side: -1 }] },
    { a: -180, r: 30 },
    { l: 130, m: [{ at: 28, len: 30, side: 1 }], j: [{ at: 80, h: 1.4, up: 7, top: 11, down: 16 }] },
    { a: -35, r: 28 }, { a: 70, r: 28 }, { a: -35, r: 28 },
    { l: 40 },
    { a: 180, r: 30 },
    { l: 70, m: [{ at: 20, len: 28, side: -1 }] },
    { a: 45, r: 30 }, { a: -90, r: 30 }, { a: 45, r: 30 },
    { l: 70, j: [{ at: 28, h: 1.3, up: 7, top: 10, down: 15 }] },
    { a: -180, r: 30 },
    { l: 60, j: [{ at: 14, n: 4, p: 7, h: .45 }] },
    { a: -40, r: 28 }, { a: 80, r: 28 }, { a: -40, r: 28 },
    { l: 70, m: [{ at: 14, len: 30, side: 1 }] },
    { a: 180, r: 30 },
    { l: 190, m: [{ at: 24, len: 24, side: -1 }, { at: 62, len: 24, side: 1 }], j: [{ at: 112, h: 1.6, up: 8, top: 12, down: 18 }] },
  ],
};

export const DUNAS = {
  id: 'dunas', slug: 'dunas', v: 1, name: 'Las Dunas', theme: 'dunas', relief: { amp: 1.15, freq: .85 }, sand: 3.4,
  sub: 'Rápida, ondulada y con vuelos larguísimos. Fuera del centro, la arena te frena.',
  segs: [
    { l: 260, j: [{ at: 60, n: 2, p: 34, h: 1.1 }, { at: 150, h: 3.6, up: 13, top: 27, down: 40 }] },
    { a: -70, r: 80 },
    { l: 250, j: [{ at: 70, h: 5, up: 15, top: 32, down: 48 }] },
    { a: -110, r: 60 },
    { l: 260, j: [{ at: 24, n: 3, p: 32, h: 1.2 }, { at: 150, h: 4.2, up: 14, top: 30, down: 44 }] },
    { a: 90, r: 65 },
    { l: 240, j: [{ at: 70, h: 5.4, up: 15, top: 35, down: 52 }] },
    { a: 75, r: 70 },
    { l: 330, j: [{ at: 20, n: 3, p: 30, h: 1.1 }, { at: 140, h: 5.8, up: 16, top: 41, down: 55 }] },
  ],
};

export const NOCHE = {
  id: 'noche', slug: 'noche', v: 1, name: 'La Nocturna', theme: 'noche', relief: { amp: .7, freq: 1 },
  sub: 'Circuito iluminado con focos. Fíate de las balizas y del faro.',
  segs: [
    { l: 180, j: [{ at: 70, h: 2, up: 9, top: 15, down: 20 }] },
    { a: 90, r: 34 },
    { l: 130, j: [{ at: 40, h: 2.8, up: 10, top: 26, down: 30 }] },
    { a: 90, r: 34 },
    { l: 100, j: [{ at: 30, n: 5, p: 8, h: .65 }] },
    { a: -90, r: 36 },
    { l: 110, j: [{ at: 40, h: 2.4, up: 9, top: 20, down: 26 }] },
    { a: -90, r: 36 },
    { l: 210, j: [{ at: 80, h: 4.2, up: 13, top: 32, down: 36, gap: .6 }] },
    { a: 180, r: 34 },
    { l: 150, j: [{ at: 55, h: 3, up: 11, top: 26, down: 30 }] },
    { a: -60, r: 40 }, { a: 60, r: 40 },
    { l: 170, j: [{ at: 50, h: 3.4, up: 11, top: 30, down: 34 }] },
  ],
};

// Siempre avanza hacia el mismo lado, para que el mar quede a la izquierda toda la carrera
export const COSTA = {
  id: 'costa', slug: 'costa', v: 1, name: 'La Costa', theme: 'costa', relief: { amp: .5, freq: 1 },
  sub: 'Por el borde del mar: curvas largas, saltos y vistas.',
  segs: [
    { l: 170, j: [{ at: 70, h: 2, up: 9, top: 15, down: 20 }] },
    { a: 35, r: 60 }, { a: -35, r: 60 },
    { l: 150, j: [{ at: 50, h: 3, up: 11, top: 25, down: 30 }] },
    { a: -45, r: 55 }, { a: 45, r: 55 },
    { l: 130, j: [{ at: 30, n: 5, p: 8, h: .65 }] },
    { a: 50, r: 45 }, { a: -100, r: 45 }, { a: 50, r: 45 },
    { l: 180, j: [{ at: 60, h: 4.2, up: 13, top: 30, down: 38, gap: .6 }] },
    { a: -40, r: 50 }, { a: 40, r: 50 },
    { l: 120, j: [{ at: 40, h: 2.2, up: 9, top: 17, down: 22 }] },
    { a: 40, r: 50 }, { a: -40, r: 50 },
    { l: 200, j: [{ at: 70, h: 4.5, up: 13, top: 34, down: 40 }] },
  ],
};

export const PISTAS = [CANTERA, BOSQUE, DUNAS, NOCHE, COSTA];
export const bySlug = slug => PISTAS.find(p => p.slug === slug) || CANTERA;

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
  const { amp = 1, freq = 1 } = def.relief || {};
  const nat = (x, z) => amp * natural(x * freq, z * freq);
  // Curvatura cruda, suavizada para que las curvas entren progresivas
  let raw = [], feats = [], mud = [];
  for (const g of def.segs) {
    const start = raw.length * DS;
    const len = g.l ?? Math.abs(g.a) * Math.PI / 180 * g.r;
    const n = Math.round(len / DS);
    const k = g.a ? (g.a * Math.PI / 180) / (n * DS) : 0;
    for (let i = 0; i < n; i++) raw.push(k);
    for (const j of g.j || []) feats.push({ ...j, at: start + j.at, len: j.n ? j.n * j.p : j.up + j.top + j.down });
    for (const m of g.m || []) mud.push({ ...m, at: start + m.at });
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
  const B = blur(X.map((x, i) => nat(x, Z[i])), 12, 2);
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
    const ad = Math.abs(d), around = nat(x, z);
    if (ad >= W + 10) return around;
    const k = at(K, s), outer = -Math.sign(k) * d;
    const berm = outer > 0 ? Math.min(1, Math.abs(k) * 30) * 2 * sm((outer - 2) / (W - 1)) : 0;
    const e = sm((ad - W - 1) / 9);
    return (trackH(s) + berm) * (1 - e) + around * e;
  }
  const tmp = {};
  const ground = (x, z, hint) => { nearest(x, z, hint, tmp); return heightAt(x, z, tmp.s, tmp.d); };
  const pos = (s, d = 0) => {
    const t = at(T, s);
    return { x: at(X, s) + Math.cos(t) * d, z: at(Z, s) - Math.sin(t) * d, yaw: t };
  };
  // Qué hay bajo la rueda: null es tierra firme
  const soil = (s, d) => {
    for (const m of mud) if (s > m.at && s < m.at + m.len && d * m.side > -1) return SOILS.mud;
    return def.sand && Math.abs(d) > def.sand ? SOILS.sand : null;
  };
  // Por dónde conviene pasar (para el piloto automático): esquiva el barro
  const line = s => {
    let d = 0;
    for (const m of mud) d -= m.side * 3.5 * sm((s - m.at + 30) / 20) * sm((m.at + m.len + 10 - s) / 10);
    return Math.max(-3.5, Math.min(3.5, d));
  };
  // Punto de reaparición: antes del salto, con carrerilla
  const bad = s => feats.some(f => s > f.at - (f.n ? 8 : 30) && s < f.at + f.len + 2);
  const safe = s => { while (s > 14 && bad(s)) s--; return Math.max(14, s); };

  return { def, X, Z, T, K, L, n, feats, mud, start: 14, finish: L - 38, nearest, heightAt, ground, natural: nat, pos, soil, line, safe, curv: s => at(K, s) };
}
