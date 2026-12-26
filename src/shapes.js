// Herramientas para modelar piezas curvas sin archivos externos.
import * as THREE from 'three';
const spline = (pts, tension = .5) => new THREE.CatmullRomCurve3(pts, false, tension === .5 ? 'centripetal' : 'catmullrom', tension);

const geo = (pos, uv, idx) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
};
const flip = idx => { for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]]; };

// Cuerpo macizo a partir de secciones [x, y, z, medio ancho, medio alto]. n: 2 = ovalada, 4 = casi rectangular
export function loft(st, { n = 2, seg = 12, steps = 0 } = {}) {
  const N = steps || st.length - 1, at = i => { const t = i / N * (st.length - 1), k = Math.min(st.length - 2, Math.floor(t)); return [k, t - k]; };
  const path = spline(st.map(s => new THREE.Vector3(s[0], s[1], s[2]))), pos = [], idx = [], T = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), p = new THREE.Vector3();
  const mix = (k, f, j) => { const s = f * f * (3 - 2 * f); return st[k][j] + (st[k + 1][j] - st[k][j]) * s; };
  const c = [];
  for (let i = 0; i <= N; i++) {
    const [k, f] = at(i), w = mix(k, f, 3), h = mix(k, f, 4); path.getPoint(i / N, p); path.getTangent(i / N, T);
    // La sección mira siempre con su ancho hacia los lados (o hacia el fondo si la pieza va de lado a lado)
    if (Math.abs(T.x) > .9) X.set(0, 1, 0); else X.set(1, 0, 0);
    X.addScaledVector(T, -X.dot(T)).normalize(); Y.crossVectors(T, X); c.push(p.clone());
    for (let j = 0; j < seg; j++) {
      const a = j / seg * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), u = Math.sign(ca) * Math.abs(ca) ** (2 / n) * w, v = Math.sign(sa) * Math.abs(sa) ** (2 / n) * h;
      pos.push(p.x + X.x * u + Y.x * v, p.y + X.y * u + Y.y * v, p.z + X.z * u + Y.z * v);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, b = i * seg + (j + 1) % seg; idx.push(a, b, a + seg, b, b + seg, a + seg); }
  for (const i of [0, N]) { // tapas, con vértices propios para que el canto quede marcado
    const o = pos.length / 3; for (let j = 0; j < seg; j++) pos.push(...pos.slice((i * seg + j) * 3, (i * seg + j) * 3 + 3)); pos.push(c[i].x, c[i].y, c[i].z);
    for (let j = 0; j < seg; j++) { const a = o + j, b = o + (j + 1) % seg; i ? idx.push(a, b, o + seg) : idx.push(b, a, o + seg); }
  }
  // Volumen negativo = caras hacia dentro
  let vol = 0; const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
  for (let i = 0; i < idx.length; i += 3) { A.fromArray(pos, idx[i] * 3).sub(c[0]); B.fromArray(pos, idx[i + 1] * 3).sub(c[0]); C.fromArray(pos, idx[i + 2] * 3).sub(c[0]); vol += A.dot(B.cross(C)); }
  if (vol < 0) flip(idx);
  const g = geo(pos, new Array(pos.length / 3 * 2).fill(0), idx); g.computeVertexNormals(); return g;
}

// Plástico fino y curvo que pasa por varias filas de puntos. out = hacia dónde mira; rect = zona de la calca [u0, v0, u1, v1]
export function patch(rows, out, { nu = 12, nv = 8, t = .005, rect = [0, 1, 1, 0] } = {}) {
  const curves = rows.map(r => spline(r)), P = [], uv = [], idx = [], w = nv + 1;
  for (let i = 0; i <= nu; i++) {
    const cross = spline(curves.map(c => c.getPoint(i / nu)));
    for (let j = 0; j <= nv; j++) { P.push(cross.getPoint(j / nv)); uv.push(rect[0] + (rect[2] - rect[0]) * i / nu, rect[1] + (rect[3] - rect[1]) * j / nv); }
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * w + j; idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); }
  let g = geo(P.flatMap(p => p.toArray()), uv, idx); g.computeVertexNormals();
  let sum = 0; const N = g.attributes.normal, n = new THREE.Vector3(); for (let i = 0; i < N.count; i++) sum += n.fromBufferAttribute(N, i).dot(out);
  if (sum < 0) { flip(idx); g.setIndex(idx); g.computeVertexNormals(); }
  // Cara interior, pegada a la exterior en los bordes
  const pos = [...g.attributes.position.array], nor = [...g.attributes.normal.array], back = [];
  P.forEach((p, k) => { const i = k / w | 0, j = k % w, e = i === 0 || i === nu || j === 0 || j === nv ? 0 : t; n.fromBufferAttribute(g.attributes.normal, k); pos.push(p.x - n.x * e, p.y - n.y * e, p.z - n.z * e); nor.push(-n.x, -n.y, -n.z); });
  for (let i = 0; i < idx.length; i += 3) back.push(idx[i + 1] + P.length, idx[i] + P.length, idx[i + 2] + P.length);
  g = geo(pos, [...uv, ...uv], [...idx, ...back]); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return g;
}

export const tube = (pts, r, steps = 16, seg = 8, tension) => new THREE.TubeGeometry(spline(pts, tension), steps, r, seg);
export const block = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const ball = (x, y, z, a = 16, b = 12) => new THREE.SphereGeometry(1, a, b).scale(x, y, z);
// Aro en el plano de la rueda; flat ensancha o aplana su sección
export const ring = (R, r, flat = 1, a = 24, b = 8) => new THREE.TorusGeometry(R, r, b, a).rotateY(Math.PI / 2).scale(flat, 1, 1);
export function bar(a, b, r1, r2 = r1, seg = 10) {
  const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r2, r1, d.length(), seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  return g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
}

// Junta todas las piezas del mismo material en una sola malla: mucho detalle con muy poco trabajo para el móvil
export function kit(parent, mats, shadow) {
  const bins = new Map(), col = new THREE.Color();
  return {
    // color puede ser una función (x, y, z) → claridad, para degradados
    add(g, mat, color = 0xffffff) { const m = mats[mat]; if (!bins.has(m)) bins.set(m, []); bins.get(m).push([g, color]); },
    done() {
      for (const [m, list] of bins) {
        const pos = [], nor = [], uv = [], rgb = [], idx = [];
        for (const [g, color] of list) {
          const o = pos.length / 3, a = g.attributes, tint = typeof color === 'function' && color; if (!tint) col.set(color);
          for (const v of a.position.array) pos.push(v); for (const v of a.normal.array) nor.push(v); for (const v of a.uv.array) uv.push(v); for (const i of g.index.array) idx.push(i + o);
          for (let i = 0; i < a.position.count; i++) { if (tint) col.setRGB(1, 1, 1).multiplyScalar(tint(a.position.getX(i), a.position.getY(i), a.position.getZ(i))); rgb.push(col.r, col.g, col.b); }
        }
        const g = geo(pos, uv, idx); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(rgb, 3));
        const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = shadow; parent.add(mesh);
      }
    },
  };
}
