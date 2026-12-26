import * as THREE from 'three';
import { W, natural } from './track.js';

const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const C = h => new THREE.Color(h);
const HAZE = 0xf3c9a0;
// Un color liso por triángulo, para que el suelo se vea facetado y no borroso
function facet(g) {
  const o = g.toNonIndexed(), c = o.attributes.color;
  for (let i = 0; i < c.count; i += 3) { const v = k => (c.getComponent(i, k) + c.getComponent(i + 1, k) + c.getComponent(i + 2, k)) / 3, r = v(0), gr = v(1), b = v(2); for (let j = 0; j < 3; j++) c.setXYZ(i + j, r, gr, b); }
  o.computeVertexNormals(); return o;
}

export function makeWorld(scene, track) {
  const rand = rng(7), solid = (color, o) => new THREE.MeshLambertMaterial({ color, flatShading: true, ...o });
  scene.fog = new THREE.Fog(HAZE, 110, 480);

  // Cielo
  const sg = new THREE.SphereGeometry(900, 24, 16), sc = [], top = C(0x2b8fb8), mid = C(0x9fd3cf), low = C(HAZE);
  for (let i = 0; i < sg.attributes.position.count; i++) {
    const h = sg.attributes.position.getY(i) / 900, c = h < .16 ? low.clone().lerp(mid, Math.max(0, h) / .16) : mid.clone().lerp(top, Math.min(1, (h - .16) / .5));
    sc.push(c.r, c.g, c.b);
  }
  sg.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3));
  const sky = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  sky.renderOrder = -1; scene.add(sky);

  scene.add(new THREE.HemisphereLight(0xcfeaf2, 0xa8623a, 1.5));
  const sun = new THREE.DirectionalLight(0xffdfb0, 3);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -32, right: 32, top: 32, bottom: -32, near: 1, far: 160 });
  sun.shadow.bias = -.0008; sun.shadow.normalBias = .06;
  scene.add(sun, sun.target);

  // Pista: cinta detallada, en trozos para no dibujar lo que no se ve
  const lat = [-16, -13, -10, -8, -7, -6, -4.5, -3, -1.6, -.6, .6, 1.6, 3, 4.5, 6, 7, 8, 10, 13, 16], m = lat.length;
  const dirt = C(0xa9562f), dirtD = C(0x81391f), dirtL = C(0xcd8450), lip = C(0xe0a06a), grass = C(0x8d9a4c), grass2 = C(0xb3a559);
  const trackMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  const isLip = s => track.feats.some(f => !f.n && s > f.at + f.up - 1.6 && s < f.at + f.up + .6);
  const col = new THREE.Color();
  for (let a = 0; a < track.n - 1; a += 60) {
    const b = Math.min(track.n - 1, a + 60), P = [], Q = [], I = [];
    for (let i = a; i <= b; i++) for (let j = 0; j < m; j++) {
      const d = lat[j], p = track.pos(i, d), edge = Math.abs(d);
      P.push(p.x, track.heightAt(p.x, p.z, i, d) - (edge > 15 ? .25 : 0), p.z);
      if (edge <= 7) {
        col.copy(dirt).lerp(rand() < .5 ? dirtD : dirtL, rand() * .55);
        const rut = Math.sin(i * .05) * 1.5; if (Math.abs(d - rut) < 1.3) col.lerp(dirtD, .5);
        if (edge > 5) col.lerp(dirtL, .45);
        if (isLip(i)) col.lerp(lip, .8);
      } else col.copy(edge < 8.5 ? dirtL : grass).lerp(grass2, rand() * .6);
      Q.push(col.r, col.g, col.b);
      if (i < b && j < m - 1) { const k = (i - a) * m + j; I.push(k, k + m, k + 1, k + 1, k + m, k + m + 1); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(Q, 3)); g.setIndex(I);
    const o = new THREE.Mesh(facet(g), trackMat); o.receiveShadow = true; scene.add(o);
  }

  // Terreno alrededor
  const xs = track.X, zs = track.Z, x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, far = (x, z) => Math.hypot(Math.max(x0 - x, x - x1, 0), Math.max(z0 - z, z - z1, 0));
  const hill = (x, z) => { const f = Math.max(0, far(x, z) - 45); return natural(x, z) + Math.min(1, f / 260) * (55 + 38 * Math.sin(x * .019 + 2) * Math.cos(z * .023) + 14 * Math.sin(x * .06 - z * .05)); };
  const cell = 5, sx = Math.ceil((x1 - x0 + 620) / cell), sz = Math.ceil((z1 - z0 + 620) / cell);
  const near = (x, z) => { let q = 1e9; for (let i = 0; i < track.n; i += 3) { const e = (x - xs[i]) ** 2 + (z - zs[i]) ** 2; if (e < q) q = e; } return Math.sqrt(q); };
  const tg = new THREE.PlaneGeometry(sx * cell, sz * cell, sx, sz); tg.rotateX(-Math.PI / 2); tg.translate(cx, 0, cz);
  const tp = tg.attributes.position, tc = [], rock = C(0xb4694a), rock2 = C(0xd79a72);
  for (let i = 0; i < tp.count; i++) {
    const x = tp.getX(i) , z = tp.getZ(i), f = far(x, z), n = f < 20 ? near(x, z) : 99;
    tp.setY(i, hill(x, z) - (n < 8.5 ? 7 : n < 17 ? .3 : 0));
    col.copy(grass).lerp(grass2, rand() * .7);
    if (f > 60) col.lerp(rand() < .5 ? rock : rock2, Math.min(1, (f - 60) / 90) * (.6 + rand() * .4));
    tc.push(col.r, col.g, col.b);
  }
  tg.setAttribute('color', new THREE.Float32BufferAttribute(tc, 3));
  const terrain = new THREE.Mesh(facet(tg), trackMat); terrain.receiveShadow = true; scene.add(terrain);

  // Objetos repetidos
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ');
  const inst = (geo, material, list, shadow = true) => {
    const o = new THREE.InstancedMesh(geo, material, list.length);
    list.forEach((p, i) => { q.setFromEuler(e.set(p.rx || 0, p.r || 0, 0)); M.compose(new THREE.Vector3(p.x, p.y, p.z), q, new THREE.Vector3(p.sx ?? p.k ?? 1, p.sy ?? p.k ?? 1, p.k ?? 1)); o.setMatrixAt(i, M); if (p.c) o.setColorAt(i, C(p.c)); });
    o.castShadow = shadow; o.frustumCulled = false; scene.add(o); return o;
  };
  const trees = [], rocks = [], bushes = [];
  for (let i = 0; i < 5200; i++) {
    const x = x0 - 130 + rand() * (x1 - x0 + 260), z = z0 - 130 + rand() * (z1 - z0 + 260), n = near(x, z), t = rand();
    const clump = Math.sin(x * .045) * Math.cos(z * .05) > -.15;
    const p = { x, z, y: hill(x, z), r: rand() * 6 };
    if (t < .2 && n > 21 && clump) trees.push({ ...p, k: .8 + rand() * .8 });
    else if (t < .27 && n > 18) rocks.push({ ...p, k: .5 + rand() * rand() * 3 });
    else if (t > .75 && n > 12 && n < 60) bushes.push({ ...p, y: p.y - .1, k: .4 + rand() * .8, c: rand() < .5 ? 0x6f8443 : 0x9aa052 });
  }
  // Pinos mediterráneos: copa ancha y plana
  inst(new THREE.CylinderGeometry(.16, .32, 5, 5).translate(0, 2.4, 0), solid(0x7a4a32), trees);
  inst(new THREE.IcosahedronGeometry(2.7, 1).scale(1, .5, 1).translate(0, 5.5, 0), solid(0x4c7a45), trees);
  inst(new THREE.IcosahedronGeometry(1.7, 0).scale(1, .55, 1).translate(.7, 6.7, .3), solid(0x64934f), trees);
  inst(new THREE.DodecahedronGeometry(1, 0).scale(1, .7, 1.2), solid(0xc07f5c), rocks);
  inst(new THREE.IcosahedronGeometry(.9, 0).scale(1, .8, 1), solid(0xffffff), bushes, false);

  // Valla baja a ras de pista: marca hasta dónde se puede llegar
  const fence = [];
  for (const d of [-W - .1, W + .1]) for (let i = 0, s = 2; s < track.L - 2; s += 2, i++) {
    const a = track.pos(s - 1, d), b = track.pos(s + 1, d), p = track.pos(s, d);
    const ya = track.heightAt(a.x, a.z, s - 1, d), yb = track.heightAt(b.x, b.z, s + 1, d), len = Math.hypot(b.x - a.x, b.z - a.z);
    fence.push({ x: p.x, y: (ya + yb) / 2, z: p.z, r: Math.atan2(b.x - a.x, b.z - a.z), rx: -Math.atan2(yb - ya, len), k: 1, sy: 1, c: i % 6 < 3 ? 0xf4f1e8 : 0x12b8aa, len });
  }
  const rail = inst(new THREE.BoxGeometry(.3, .55, 1).translate(0, .28, 0), solid(0xffffff), fence, false);
  fence.forEach((p, i) => { q.setFromEuler(e.set(p.rx, p.r, 0)); rail.setMatrixAt(i, M.compose(new THREE.Vector3(p.x, p.y, p.z), q, new THREE.Vector3(1, 1, Math.hypot(p.len, 2 * Math.tan(p.rx)) + .08))); });

  // Público junto a los saltos, la salida y la meta
  const fans = [], shirts = [0xff5a1f, 0x12b8aa, 0xf6c945, 0xf4f1e8, 0x3f5fa8, 0xc93a4b];
  const crowd = (s, len, n) => { for (let i = 0; i < n; i++) { const S = s + rand() * len, d = (rand() < .5 ? -1 : 1) * (W + 3.4 + rand() * 3), p = track.pos(S, d); fans.push({ x: p.x, z: p.z, y: track.heightAt(p.x, p.z, S, d), r: p.yaw + (d > 0 ? -1 : 1) * Math.PI / 2, k: .9 + rand() * .2, c: shirts[rand() * 6 | 0] }); } };
  for (const f of track.feats) if (!f.n) crowd(f.at + f.up, f.top + f.down, f.h > 4 ? 34 : 13);
  crowd(4, 26, 24); crowd(track.finish - 12, 30, 34);
  const plain = fans.map(({ c, ...p }) => p);
  inst(new THREE.BoxGeometry(.3, .8, .24).translate(0, .4, 0), solid(0x2e3340), plain, false);
  const bodies = inst(new THREE.BoxGeometry(.46, .62, .28).translate(0, 1.1, 0), solid(0xffffff), fans);
  inst(new THREE.IcosahedronGeometry(.16, 0).translate(0, 1.58, 0), solid(0xc98a62), plain, false);
  const arms = [-1, 1].map(k => inst(new THREE.BoxGeometry(.1, .62, .1).rotateZ(-k * .3).translate(k * .32, 1.62, 0), solid(0xc98a62), plain, false));

  // Arcos y carteles
  const label = (text, bg, fg, w = 1024, h = 160) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `italic 900 ${h * .74}px Impact, "Arial Black", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h * .54);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.MeshBasicMaterial({ map: t });
  };
  const arch = (s, text, color, hex) => {
    const g = new THREE.Group(), p = track.pos(s), mt = solid(color); g.position.set(p.x, track.ground(p.x, p.z, s), p.z); g.rotation.y = p.yaw;
    for (const x of [-8.2, 8.2]) { const o = new THREE.Mesh(new THREE.BoxGeometry(1.3, 9, 1.3), mt); o.position.set(x, 3.2, 0); o.castShadow = true; g.add(o); }
    const o = new THREE.Mesh(new THREE.BoxGeometry(17.7, 1.9, 1.3), [mt, mt, mt, mt, mt, label(text, hex, '#fff6e6')]); o.position.y = 7.4; o.castShadow = true; g.add(o); scene.add(g);
  };
  arch(track.start + 5, 'SALIDA', 0xe2491a, '#e2491a'); arch(track.finish, 'META', 0x0c9c90, '#0c9c90');
  track.feats.forEach((f, i) => { if (f.n) return;
    const s = f.at - 26, d = (i % 2 ? 1 : -1) * (W + 5), p = track.pos(s, d), o = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.3, .15), [0, 0, 0, 0, 0, 0].map((_, k) => k === 5 ? label(f.h > 4 ? '¡A FONDO!' : 'SALTO', f.h > 4 ? '#e2491a' : '#f6c945', f.h > 4 ? '#fff6e6' : '#2a1a12', 560, 158) : solid(0x54362a)));
    o.position.set(p.x, track.heightAt(p.x, p.z, s, d) + 1.7, p.z); o.rotation.y = p.yaw; o.castShadow = true; scene.add(o);
    for (const x of [-1.8, 1.8]) { const l = new THREE.Mesh(new THREE.BoxGeometry(.14, 2, .14), solid(0x54362a)); l.position.set(x, -1.2, 0); o.add(l); }
  });

  // Flechas en las curvas
  const arrows = { '«': [], '»': [] };
  for (let s = 20; s < track.L - 20; s += 8) { const k = track.curv(s); if (Math.abs(k) < .021) continue; const d = -Math.sign(k) * (W + 4), p = track.pos(s, d); arrows[k > 0 ? '«' : '»'].push({ x: p.x, z: p.z, y: track.heightAt(p.x, p.z, s, d) + 1.5, r: p.yaw - Math.sign(k) * .45 }); }
  for (const [t, list] of Object.entries(arrows)) { const c = document.createElement('canvas'); c.width = 220; c.height = 160; const g = c.getContext('2d');
    g.fillStyle = '#24150e'; g.fillRect(0, 0, 220, 160); g.strokeStyle = '#ffcf45'; g.lineWidth = 30; if (t === '«') { g.translate(220, 0); g.scale(-1, 1); }
    for (const x of [45, 115]) { g.beginPath(); g.moveTo(x, 22); g.lineTo(x + 55, 80); g.lineTo(x, 138); g.stroke(); }
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; const m = new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide });
     inst(new THREE.PlaneGeometry(2.2, 1.6).rotateY(Math.PI), m, list, false); }

  const sunDir = new THREE.Vector3(-.62, .62, .48).normalize();
  return { update(p, time) {
    sky.position.set(p.x, 0, p.z);
    sun.target.position.copy(p); sun.position.copy(p).addScaledVector(sunDir, 80);
    for (const a of arms) a.position.y = Math.max(0, Math.sin(time * 9)) * .12; bodies.position.y = Math.max(0, Math.sin(time * 9)) * .05;
  } };
}

// Polvo y terrones
// Con `bright`, chispas: opacas y sin sombra para que se vean sobre la tierra
export function makeDust(scene, bright = false) {
  const N = 260, o = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), bright ? new THREE.MeshBasicMaterial({ toneMapped: false }) : new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true, transparent: true, opacity: .5, depthWrite: false }), N);
  o.frustumCulled = false; scene.add(o);
  const P = Array.from({ length: N }, () => ({ t: 1, life: 1, x: 0, y: -99, z: 0, vx: 0, vy: 0, vz: 0, k: 0, clod: false })), M = new THREE.Matrix4(), c = new THREE.Color();
  for (let i = 0; i < N; i++) o.setColorAt(i, c.set(0xc88657));
  let next = 0;
  return {
    emit(x, y, z, vx, vy, vz, k, life, clod, color) { const i = next, p = P[next]; next = (next + 1) % N; Object.assign(p, { t: 0, life, x, y, z, vx, vy, vz, k, clod }); o.setColorAt(i, c.set(color || (clod ? 0x7c391f : 0xc07a4c))); o.instanceColor.needsUpdate = true; },
    update(dt) {
      for (let i = 0; i < N; i++) {
        const p = P[i]; p.t += dt; const u = p.t / p.life;
        if (u < 1) { if (p.clod) p.vy -= 13 * dt; else { const d = Math.exp(-2.5 * dt); p.vx *= d; p.vy *= d; p.vz *= d; } p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; }
        const s = u >= 1 ? 0 : p.k * (p.clod ? 1 : Math.sin(Math.PI * Math.sqrt(u)));
        M.makeScale(s, s, s); M.setPosition(p.x, p.y, p.z); o.setMatrixAt(i, M);
      }
      o.instanceMatrix.needsUpdate = true;
    },
  };
}
