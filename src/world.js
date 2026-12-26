import * as THREE from 'three';
import { W } from './track.js?v=17';
import { THEMES } from './themes.js?v=17';

const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const C = h => new THREE.Color(h);
// Un color liso por triángulo, para que el suelo se vea facetado y no borroso
function facet(g) {
  const o = g.toNonIndexed(), c = o.attributes.color;
  for (let i = 0; i < c.count; i += 3) { const v = k => (c.getComponent(i, k) + c.getComponent(i + 1, k) + c.getComponent(i + 2, k)) / 3, r = v(0), gr = v(1), b = v(2); for (let j = 0; j < 3; j++) c.setXYZ(i + j, r, gr, b); }
  o.computeVertexNormals(); return o;
}

export function makeWorld(scene, track) {
  const rand = rng(7), solid = (color, o) => new THREE.MeshLambertMaterial({ color, flatShading: true, ...o });
  const th = THEMES[track.def.theme], natural = track.natural;
  scene.fog = new THREE.Fog(th.haze, ...th.fog);

  // Cielo
  const sg = new THREE.SphereGeometry(900, 24, 16), sc = [], top = C(th.top), mid = C(th.mid), low = C(th.haze);
  for (let i = 0; i < sg.attributes.position.count; i++) {
    const h = sg.attributes.position.getY(i) / 900, c = h < .16 ? low.clone().lerp(mid, Math.max(0, h) / .16) : mid.clone().lerp(top, Math.min(1, (h - .16) / .5));
    sc.push(c.r, c.g, c.b);
  }
  sg.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3));
  const sky = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  sky.renderOrder = -1; scene.add(sky);

  scene.add(new THREE.HemisphereLight(...th.hemi));
  const sun = new THREE.DirectionalLight(...th.sun);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(matchMedia('(pointer: coarse)').matches ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -32, right: 32, top: 32, bottom: -32, near: 1, far: 160 });
  sun.shadow.bias = -.0008; sun.shadow.normalBias = .06;
  scene.add(sun, sun.target);

  // De noche: focos junto a la pista. No son luces de verdad (hundirían el móvil):
  // su charco de luz va pintado en el color del suelo y solo el faro de la moto ilumina
  const lamps = [];
  if (th.night) for (let s = 12, i = 0; s < track.L; s += 34, i++) { const d = (i % 2 ? 1 : -1) * (W + 3), p = track.pos(s, d); lamps.push({ x: p.x, z: p.z, y: track.heightAt(p.x, p.z, s, d), r: p.yaw, side: Math.sign(d) }); }
  const lit = (color, x, z) => {
    if (!th.night) return color;
    let l = 0; for (const p of lamps) { const q = (x - p.x) ** 2 + (z - p.z) ** 2; if (q < 900) l += (1 - Math.sqrt(q) / 30) ** 2; }
    l = Math.min(1.1, l); color.r *= .8 + 2.6 * l; color.g *= .8 + 2.1 * l; color.b *= .85 + 1.3 * l; return color;
  };

  // Pista: cinta detallada, en trozos para no dibujar lo que no se ve
  const lat = [-16, -13, -10, -8, -7, -6, -4.5, -3, -1.6, -.6, .6, 1.6, 3, 4.5, 6, 7, 8, 10, 13, 16], m = lat.length;
  const dirt = C(th.dirt), dirtD = C(th.dirtD), dirtL = C(th.dirtL), lip = C(th.lip), grass = C(th.grass), grass2 = C(th.grass2);
  const mud = C(th.mud || 0), wet = C(th.wet || 0), sand = C(th.sand || 0);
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
      const soil = edge <= 7 && track.soil(i, d)?.kind;
      if (soil === 'mud') col.copy(mud).lerp(wet, rand() < .16 ? .8 : rand() * .12);
      else if (soil === 'sand') col.copy(sand).lerp(grass2, rand() * .5);
      lit(col, p.x, p.z);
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
  const hill = (x, z) => { const f = Math.max(0, far(x, z) - 45); return natural(x, z) + Math.min(1, f / 260) * th.hills * (55 + 38 * Math.sin(x * .019 + 2) * Math.cos(z * .023) + 14 * Math.sin(x * .06 - z * .05)); };
  // Costa: a la izquierda de la pista el terreno baja hasta el mar. La pista siempre avanza en z
  const SEA = -6, shore = z => { let i = 0; while (i < track.n - 1 && zs[i] < z) i++; return xs[i] + 19; };
  const shores = th.sea ? Array.from({ length: Math.ceil((z1 - z0 + 800) / 4) + 1 }, (_, i) => shore(z0 - 400 + i * 4)) : null;
  const edge = z => shores[Math.max(0, Math.min(shores.length - 1, Math.round((z - z0 + 400) / 4)))];
  const slopeToSea = (x, z) => th.sea ? Math.max(0, Math.min(1, (x - edge(z)) / 26)) : 0;
  const land = (x, z) => { const e = slopeToSea(x, z), k = e * e * (3 - 2 * e); return k ? hill(x, z) * (1 - k) - 11 * k : hill(x, z); };
  const cell = 5, sx = Math.ceil((x1 - x0 + 620) / cell), sz = Math.ceil((z1 - z0 + 620) / cell);
  const near = (x, z) => { let q = 1e9; for (let i = 0; i < track.n; i += 3) { const e = (x - xs[i]) ** 2 + (z - zs[i]) ** 2; if (e < q) q = e; } return Math.sqrt(q); };
  const tg = new THREE.PlaneGeometry(sx * cell, sz * cell, sx, sz); tg.rotateX(-Math.PI / 2); tg.translate(cx, 0, cz);
  const tp = tg.attributes.position, tc = [], rock = C(th.rock), rock2 = C(th.rock2);
  for (let i = 0; i < tp.count; i++) {
    const x = tp.getX(i) , z = tp.getZ(i), f = far(x, z), n = f < 20 ? near(x, z) : 99;
    tp.setY(i, land(x, z) - (n < 8.5 ? 7 : n < 17 ? .3 : 0));
    col.copy(grass).lerp(grass2, rand() * .7);
    if (f > 60) col.lerp(rand() < .5 ? rock : rock2, Math.min(1, (f - 60) / 90) * (.6 + rand() * .4));
    if (th.sea && x > edge(z) - 5) col.set(th.beach).lerp(grass2, rand() * .15);
    if (f < 20) lit(col, x, z);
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
    if (th.sea && x > edge(z) - 3) continue;
    if (t < th.trees && n > 21 && (clump || th.tree === 'abeto')) trees.push({ ...p, k: .8 + rand() * .8 });
    else if (t < th.trees + th.rocks && n > 18) rocks.push({ ...p, k: .5 + rand() * rand() * 3 });
    else if (t > 1 - th.bushes && n > 12 && n < 60) bushes.push({ ...p, y: p.y - .1, k: .4 + rand() * .8, c: th.bush[rand() < .5 ? 0 : 1] });
  }
  const trunk = solid(th.trunk), leaf = solid(th.leaf), leaf2 = solid(th.leaf2);
  if (th.tree === 'palmera') {
    inst(new THREE.CylinderGeometry(.18, .32, 6, 6).translate(0, 3, 0), trunk, trees);
    for (let i = 0; i < 6; i++) inst(new THREE.ConeGeometry(.5, 3.2, 4).scale(1, 1, .25).rotateZ(-1.85).translate(1.45, 5.9, 0).rotateY(i * Math.PI / 3), i % 2 ? leaf : leaf2, trees);
  } else if (th.tree === 'abeto') {
    inst(new THREE.CylinderGeometry(.18, .34, 3, 5).translate(0, 1.4, 0), trunk, trees);
    inst(new THREE.ConeGeometry(2.3, 4.2, 7).translate(0, 4.3, 0), leaf, trees);
    inst(new THREE.ConeGeometry(1.6, 3.4, 7).translate(0, 6.4, 0), leaf2, trees);
  } else if (th.tree === 'cactus') {
    inst(new THREE.CylinderGeometry(.38, .44, 4.2, 6).translate(0, 2.1, 0), trunk, trees);
    inst(new THREE.CylinderGeometry(.24, .24, 1.9, 6).translate(.95, 3, 0), leaf, trees);
    inst(new THREE.BoxGeometry(.9, .4, .4).translate(.55, 2.2, 0), leaf, trees);
  } else {
    // Pinos mediterráneos: copa ancha y plana
    inst(new THREE.CylinderGeometry(.16, .32, 5, 5).translate(0, 2.4, 0), trunk, trees);
    inst(new THREE.IcosahedronGeometry(2.7, 1).scale(1, .5, 1).translate(0, 5.5, 0), leaf, trees);
    inst(new THREE.IcosahedronGeometry(1.7, 0).scale(1, .55, 1).translate(.7, 6.7, .3), leaf2, trees);
  }
  inst(new THREE.DodecahedronGeometry(1, 0).scale(1, .7, 1.2), solid(th.stone), rocks);
  inst(new THREE.IcosahedronGeometry(.9, 0).scale(1, .8, 1), solid(0xffffff), bushes, false);

  // Mar, espuma en la orilla, veleros y un faro
  let sea = null, foam = null;
  if (th.sea) {
    const g = new THREE.PlaneGeometry(1800, 1800, 90, 90).rotateX(-Math.PI / 2), c = [], a = C(th.sea), b = C(th.sea2);
    for (let i = 0; i < g.attributes.position.count; i++) { col.copy(a).lerp(b, rand() ** 3); c.push(col.r, col.g, col.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    sea = new THREE.Mesh(facet(g), trackMat); sea.position.y = SEA; scene.add(sea);
    const waves = [], boats = [];
    for (let z = z0 - 150; z < z1 + 250; z += 5) { let x = edge(z); while (land(x, z) > SEA && x < edge(z) + 30) x += .5; waves.push({ x: x + .6 + rand(), z, y: SEA + .06, r: Math.atan2(edge(z + 4) - edge(z - 4), 8), k: 1 }); }
    foam = inst(new THREE.BoxGeometry(1.4, .08, 5.4), new THREE.MeshBasicMaterial({ color: 0xf4fbff }), waves, false);
    for (let z = z0 + 60; z < z1 + 200; z += 130) boats.push({ x: edge(z) + 60 + rand() * 110, z: z + rand() * 60, y: SEA, r: rand() * 6, k: 1 + rand() * .6 });
    inst(new THREE.BoxGeometry(1.6, .9, 5).translate(0, .4, 0), solid(0xc93a4b), boats, false);
    inst(new THREE.ConeGeometry(1.8, 7, 3).scale(.12, 1, 1).translate(0, 4.6, 0), solid(0xfffaf0), boats, false);
    const z = z1 + 40, lx = edge(z) + 12, house = [{ x: lx, z, y: SEA - 1 }];
    inst(new THREE.CylinderGeometry(5, 7, 4, 7).translate(0, 2, 0), solid(0x9b8d7a), house, false);
    inst(new THREE.CylinderGeometry(1.6, 2.6, 16, 10).translate(0, 12, 0), solid(0xf4f1e8), house, false);
    inst(new THREE.CylinderGeometry(2, 2.1, 3, 10).translate(0, 13, 0), solid(0xe2491a), house, false);
    inst(new THREE.ConeGeometry(2.3, 2.6, 10).translate(0, 21.3, 0), solid(0xe2491a), house, false);
  }

  // Valla baja a ras de pista: marca hasta dónde se puede llegar
  const fence = [];
  for (const d of [-W - .1, W + .1]) for (let i = 0, s = 2; s < track.L - 2; s += 2, i++) {
    const a = track.pos(s - 1, d), b = track.pos(s + 1, d), p = track.pos(s, d);
    const ya = track.heightAt(a.x, a.z, s - 1, d), yb = track.heightAt(b.x, b.z, s + 1, d), len = Math.hypot(b.x - a.x, b.z - a.z);
    fence.push({ x: p.x, y: (ya + yb) / 2, z: p.z, r: Math.atan2(b.x - a.x, b.z - a.z), rx: -Math.atan2(yb - ya, len), k: 1, sy: 1, c: i % 6 < 3 ? 0xf4f1e8 : 0x12b8aa, len });
  }
  const rail = inst(new THREE.BoxGeometry(.3, .55, 1).translate(0, .28, 0), th.night ? new THREE.MeshBasicMaterial({ color: 0xbbbbbb }) : solid(0xffffff), fence, false);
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
  const gates = [];
  const arch = (s, text, color, hex) => {
    const g = new THREE.Group(), p = track.pos(s), mt = solid(color); g.position.set(p.x, track.ground(p.x, p.z, s), p.z); g.rotation.y = p.yaw;
    for (const x of [-8.2, 8.2]) { const o = new THREE.Mesh(new THREE.BoxGeometry(1.3, 9, 1.3), mt); o.position.set(x, 3.2, 0); o.castShadow = true; gates.push(o); g.add(o); }
    const o = new THREE.Mesh(new THREE.BoxGeometry(17.7, 1.9, 1.3), [mt, mt, mt, mt, mt, label(text, hex, '#fff6e6')]); o.position.y = 7.4; o.castShadow = true; gates.push(o); g.add(o); scene.add(g);
  };
  arch(track.start + 5, 'SALIDA', 0xe2491a, '#e2491a'); arch(track.finish, 'META', 0x0c9c90, '#0c9c90');
  track.feats.forEach((f, i) => { if (f.n) return;
    const s = f.at - 26, d = (i % 2 ? 1 : -1) * (W + 5), p = track.pos(s, d), o = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.3, .15), [0, 0, 0, 0, 0, 0].map((_, k) => k === 5 ? label(f.h > 4 ? '¡A FONDO!' : 'SALTO', f.h > 4 ? '#e2491a' : '#f6c945', f.h > 4 ? '#fff6e6' : '#2a1a12', 560, 158) : solid(0x54362a)));
    o.position.set(p.x, track.heightAt(p.x, p.z, s, d) + 1.7, p.z); o.rotation.y = p.yaw; o.castShadow = true; scene.add(o);
    for (const x of [-1.8, 1.8]) { const l = new THREE.Mesh(new THREE.BoxGeometry(.14, 2, .14), solid(0x54362a)); l.position.set(x, -1.2, 0); o.add(l); }
  });

  // Aviso antes de cada charco, en el lado embarrado
  for (const z of track.mud) {
    const s = z.at - 14, d = z.side * (W + 1.6), p = track.pos(s, d), o = new THREE.Mesh(new THREE.BoxGeometry(3, 1.1, .12), [0, 1, 2, 3, 4, 5].map(k => k === 5 ? label('BARRO', '#30201a', '#ffcf45', 420, 154) : solid(0x54362a)));
    o.position.set(p.x, track.heightAt(p.x, p.z, s, d) + 1.5, p.z); o.rotation.y = p.yaw; o.castShadow = true; scene.add(o);
    const post = new THREE.Mesh(new THREE.BoxGeometry(.14, 1.6, .14), solid(0x54362a)); post.position.y = -1; o.add(post);
  }

  // Flechas en las curvas
  const arrows = { '«': [], '»': [] };
  for (let s = 20; s < track.L - 20; s += 8) { const k = track.curv(s); if (Math.abs(k) < .021) continue; const d = -Math.sign(k) * (W + 4), p = track.pos(s, d); arrows[k > 0 ? '«' : '»'].push({ x: p.x, z: p.z, y: track.heightAt(p.x, p.z, s, d) + 1.5, r: p.yaw - Math.sign(k) * .45 }); }
  for (const [t, list] of Object.entries(arrows)) { const c = document.createElement('canvas'); c.width = 220; c.height = 160; const g = c.getContext('2d');
    g.fillStyle = '#24150e'; g.fillRect(0, 0, 220, 160); g.strokeStyle = '#ffcf45'; g.lineWidth = 30; if (t === '«') { g.translate(220, 0); g.scale(-1, 1); }
    for (const x of [45, 115]) { g.beginPath(); g.moveTo(x, 22); g.lineTo(x + 55, 80); g.lineTo(x, 138); g.stroke(); }
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; const m = new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide });
     inst(new THREE.PlaneGeometry(2.2, 1.6).rotateY(Math.PI), m, list, false); }

  let head = null;
  if (th.night) {
    inst(new THREE.BoxGeometry(.22, 7, .22).translate(0, 3.5, 0), solid(0x4a5068), lamps, false);
    inst(new THREE.BoxGeometry(1.3, .5, .5).translate(0, 7.2, 0), new THREE.MeshBasicMaterial({ color: 0xfff3cf, toneMapped: false }), lamps, false);
    // Halo de cada foco y estrellas: dos nubes de puntos, una llamada de dibujo cada una
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, '#fff6d0ff'); grad.addColorStop(.25, '#ffe9a066'); grad.addColorStop(1, '#ffe9a000'); g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
    const cloud = (list, opts) => { const o = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(list, 3)), new THREE.PointsMaterial({ transparent: true, depthWrite: false, ...opts })); o.frustumCulled = false; return o; };
    scene.add(cloud(lamps.flatMap(p => [p.x, p.y + 7.2, p.z]), { map: new THREE.CanvasTexture(c), size: 7, blending: THREE.AdditiveBlending }));
    const stars = []; for (let i = 0; i < 350; i++) { const a = rand() * 7, h = .12 + rand() * .85, r = Math.sqrt(1 - h * h) * 880; stars.push(Math.cos(a) * r, h * 880, Math.sin(a) * r); }
    sky.add(cloud(stars, { color: 0xdfe8ff, size: 1.6, sizeAttenuation: false, fog: false }));
    // Balizas encendidas en el labio de cada salto, para verlo a tiempo
    const marks = []; for (const f of track.feats) if (!f.n) for (const d of [-W + .3, W - .3]) { const p = track.pos(f.at + f.up, d); marks.push({ x: p.x, z: p.z, y: track.heightAt(p.x, p.z, f.at + f.up, d) }); }
    inst(new THREE.BoxGeometry(.24, 1.1, .24).translate(0, .55, 0), new THREE.MeshBasicMaterial({ color: 0xffcf45, toneMapped: false }), marks, false);
    head = new THREE.SpotLight(0xfff2d8, 45, 48, .55, .7, 1); scene.add(head, head.target);
  }

  const sunDir = new THREE.Vector3(-.62, .62, .48).normalize(), showDir = new THREE.Vector3();
  return { theme: th, update(p, time, yaw, show) {
    if (head) { const x = Math.sin(yaw), z = Math.cos(yaw); head.position.set(p.x + x * .7, p.y + 1.5, p.z + z * .7); head.target.position.set(p.x + x * 14, p.y - .5, p.z + z * 14); }
    sky.position.set(p.x, 0, p.z);
    if (sea) { sea.position.set(p.x, SEA + Math.sin(time * 1.3) * .12, p.z); foam.position.x = Math.sin(time * 1.6) * .5; }
    // En el menú, el sol da a la moto por delante y el arco de salida no le hace sombra
    if (show) showDir.set(Math.sin(yaw + .25), .85, Math.cos(yaw + .25)).normalize();
    for (const o of gates) o.castShadow = !show;
    sun.target.position.copy(p); sun.position.copy(p).addScaledVector(show ? showDir : sunDir, 80);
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
