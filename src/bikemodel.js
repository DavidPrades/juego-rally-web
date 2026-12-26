import * as THREE from 'three';
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), tmp = V();

// Moto y piloto con primitivas. Miran a +Z; el origen está en el suelo, entre las ruedas.
export function makeRig(col = {}, ghost = false) {
  const c = { body: 0xff5a1f, accent: 0x12d6c5, suit: 0xf4f1e8, dark: 0x1d2027, helmet: 0xff5a1f, suit2: 0xf4f1e8, jersey: 0xff5a1f, ...col };
  const mats = {};
  const mat = (color, o = {}) => mats[color + JSON.stringify(o)] ??= ghost
    ? new THREE.MeshBasicMaterial({ color: 0xbdf6ff, transparent: true, opacity: .2, depthWrite: false })
    : new THREE.MeshStandardMaterial({ color, roughness: .55, flatShading: true, ...o });
  const steel = mat(0xb9bec8, { metalness: .6, roughness: .35 }), dark = mat(c.dark), body = mat(c.body), acc = mat(c.accent), suit = mat(c.suit);
  // Materiales propios para poder repintar en el garaje sin que se tiñan otras piezas
  const own = color => ghost ? mat(color) : new THREE.MeshStandardMaterial({ color, roughness: .55, flatShading: true });
  const paint = { body, helmet: own(c.helmet), suit: own(c.suit2), jersey: own(c.jersey) };
  const mesh = (g, m, p, parent) => { const o = new THREE.Mesh(g, m); if (p) o.position.copy(p); o.castShadow = !ghost; parent.add(o); return o; };
  const box = (w, h, d, m, p, parent, rx = 0) => { const o = mesh(new THREE.BoxGeometry(w, h, d), m, p, parent); o.rotation.x = rx; return o; };
  // Pieza afinada: el extremo +Z más estrecho
  const wedge = (w, h, d, k, m, p, parent, rx = 0) => {
    const g = new THREE.BoxGeometry(w, h, d), a = g.attributes.position;
    for (let i = 0; i < a.count; i++) if (a.getZ(i) > 0) { a.setX(i, a.getX(i) * k); a.setY(i, a.getY(i) * k); }
    const o = mesh(g, m, p, parent); o.rotation.x = rx; return o;
  };
  const put = (o, a, b) => { o.position.copy(a).add(b).multiplyScalar(.5); tmp.copy(b).sub(a); o.scale.y = tmp.length(); o.quaternion.setFromUnitVectors(UP, tmp.normalize()); };
  const limb = (r1, r2, m, parent, a, b) => { const o = mesh(new THREE.CylinderGeometry(r2, r1, 1, 7), m, null, parent); if (a) put(o, a, b); return o; };

  const bike = new THREE.Group(), rider = new THREE.Group();
  const wheel = (r, w, z, parent) => {
    const g = new THREE.Group(); g.position.set(0, r, z); parent.add(g);
    mesh(new THREE.TorusGeometry(r - w, w, 7, 18), dark, null, g).rotation.y = Math.PI / 2;
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; box(w * 1.7, .05, .06, dark, V(0, Math.sin(a) * r * .98, Math.cos(a) * r * .98), g, -a); }
    mesh(new THREE.TorusGeometry(r - w * 1.9, .018, 5, 18), acc, null, g).rotation.y = Math.PI / 2;
    mesh(new THREE.CylinderGeometry(.06, .06, .16, 8), steel, null, g).rotation.z = Math.PI / 2;
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI; box(.012, (r - w * 1.9) * 2, .012, steel, null, g, a); }
    return g;
  };
  const back = wheel(.42, .1, -.72, bike);
  const fork = new THREE.Group(); fork.position.set(0, 1.12, .5); bike.add(fork);
  const front = wheel(.45, .08, 0, fork); front.position.set(0, -.67, .27);
  for (const x of [-.12, .12]) limb(.04, .035, steel, fork, V(x, -.67, .27), V(x, .02, 0));
  wedge(.22, .05, .72, .55, body, V(0, -.08, .34), fork, .06);
  box(.24, .28, .04, suit, V(0, .02, .1), fork, -.25);
  limb(.022, .022, dark, fork, V(-.42, .16, -.1), V(.42, .16, -.1));
  for (const x of [-.36, .36]) limb(.035, .035, acc, fork, V(x - .07, .16, -.1), V(x + .07, .16, -.1));

  for (const x of [-.1, .1]) limb(.03, .04, steel, bike, V(x, .42, -.72), V(x, .5, -.12));
  box(.24, .36, .42, dark, V(0, .55, .05), bike); box(.2, .24, .24, steel, V(0, .82, .1), bike, -.2);
  limb(.04, .04, dark, bike, V(0, .42, .25), V(0, 1.05, .45)); limb(.035, .035, dark, bike, V(0, .95, .4), V(0, .92, -.4));
  wedge(.34, .3, .5, .65, body, V(0, .98, .2), bike, -.12);
  for (const x of [-.19, .19]) { const s = box(.04, .32, .46, body, V(x, .86, .3), bike, .35); s.rotation.y = x > 0 ? .15 : -.15; box(.045, .08, .34, acc, V(x * 1.03, .92, .28), bike, .35); }
  box(.2, .1, .85, dark, V(0, 1.03, -.3), bike, .05);
  const tail = wedge(.24, .05, .62, .6, body, V(0, 1.02, -.85), bike, .2); tail.rotation.y = Math.PI; tail.rotation.x = -.2;
  for (const x of [-.14, .14]) box(.03, .26, .34, suit, V(x, .86, -.52), bike, .1);
  limb(.05, .065, steel, bike, V(.17, .72, -.25), V(.17, .92, -.85));
  limb(.03, .03, steel, bike, V(.12, .6, .25), V(.17, .72, -.25));

  // Piloto
  const torso = mesh(new THREE.CylinderGeometry(.21, .15, 1, 7), paint.suit, null, rider), chest = box(.38, .3, .27, paint.jersey, null, rider);
  const hip = box(.3, .2, .26, dark, null, rider);
  const head = new THREE.Group(); rider.add(head);
  mesh(new THREE.IcosahedronGeometry(.185, 1), paint.helmet, null, head).scale.set(.92, 1, 1.1);
  box(.24, .11, .08, dark, V(0, .02, .16), head); box(.18, .1, .16, suit, V(0, -.11, .17), head); box(.25, .025, .2, acc, V(0, .15, .22), head, -.15);
  const L = [-1, 1].map(k => ({ k,
    thigh: limb(.095, .075, paint.suit, rider), shin: limb(.065, .08, dark, rider), foot: box(.1, .1, .28, dark, V(k * .2, .5, -.02), rider),
    arm: limb(.065, .055, paint.suit, rider), fore: limb(.055, .045, paint.jersey, rider), hand: mesh(new THREE.IcosahedronGeometry(.06, 0), dark, null, rider) }));
  const joint = (a, b, len, dir) => { // articulación entre dos puntos
    const d = a.distanceTo(b), h = Math.sqrt(Math.max(0, len * len - d * d / 4));
    return a.clone().add(b).multiplyScalar(.5).addScaledVector(dir, h);
  };
  // lean: -1 cuerpo adelante … 1 atrás; crouch: 0 de pie … 1 agachado
  const pose = (lean, crouch, steer, side) => {
    fork.rotation.y = -steer * .35;
    const H = V(side * .12, 1.38 - crouch * .2, -.32 - lean * .22), S = V(side * .16, H.y + .42 - Math.abs(lean) * .04, H.z + .4 - lean * .08);
    hip.position.copy(H); put(torso, H, S); chest.position.copy(H).lerp(S, .72); chest.quaternion.copy(torso.quaternion);
    head.position.set(S.x, S.y + .22, S.z + .1); head.rotation.set(.1 - lean * .15, -steer * .35, side * .15);
    for (const l of L) {
      const hipP = V(H.x + l.k * .1, H.y - .04, H.z), foot = V(l.k * .2, .55, -.05), knee = joint(hipP, foot, .5, V(l.k * .35, .25, .9).normalize());
      put(l.thigh, hipP, knee); put(l.shin, foot, knee);
      const sh = V(S.x + l.k * .2, S.y - .02, S.z), hand = V(l.k * .36, 1.29, .4 + l.k * steer * .12), elbow = joint(sh, hand, .33, V(l.k * .9, .3, -.2).normalize());
      put(l.arm, sh, elbow); put(l.fore, elbow, hand); l.hand.position.copy(hand);
    }
  };
  pose(0, 0, 0, 0);
  // Colores elegidos en el garaje
  const dress = look => { if (ghost) return; paint.body.color.set(look.body.color); paint.helmet.color.set(look.helmet.color); paint.suit.color.set(look.suit.color); paint.jersey.color.set(look.suit.extra); };
  return { bike, rider, pose, dress, spin(a) { front.rotation.x += a; back.rotation.x += a; } };
}
