import * as THREE from 'three';
import { weather, weathered, bikeGrime, riderGrime } from './realism.js?v=15';
import { loft, patch, tube, bar, block, ball, ring, kit } from './shapes.js?v=15';
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), tmp = V();
const css = n => '#' + n.toString(16).padStart(6, '0');
const SIDES = [-1, 1];

// Medidas de una moto de cross real, en metros. Mira a +Z (su izquierda es +X); el origen está en el suelo, entre las ruedas.
const REAR = V(0, .37, -.72), FRONT = V(0, .38, .77), HEAD = V(0, 1.06, .42), RAKE = -.44;
const TILT = new THREE.Matrix4().makeRotationX(RAKE).setPosition(HEAD), UNTILT = TILT.clone().invert();
const GRIP = V(.35, .235, -.02); // puño, visto desde la dirección

// Calcas: dibujo de los plásticos y dorsales. Se repinta al cambiar de color en el garaje.
function makeDecals() {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512;
  const g = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const poly = (color, ...p) => { g.fillStyle = color; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.fill(); };
  const text = (t, x, y, size, color) => { g.fillStyle = color; g.font = `italic 900 ${size}px "Arial Black", Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); };
  const draw = c => {
    const body = css(c.body), dark = '#15171c', white = '#dedbd2', acc = css(c.accent);
    for (const k of SIDES) {
      g.save(); g.translate(0, k > 0 ? 0 : 256);
      g.save(); if (k < 0) { g.translate(832, 0); g.scale(-1, 1); }
      // Aleta lateral, con la parte delantera a la izquierda
      g.fillStyle = body; g.fillRect(0, 0, 512, 256);
      poly(dark, 0, 256, 0, 176, 170, 118, 512, 60, 512, 130, 300, 178, 190, 256);
      poly(white, 0, 158, 170, 98, 512, 34, 512, 52, 176, 114, 0, 172);
      poly(acc, 60, 256, 210, 176, 512, 118, 512, 128, 226, 190, 110, 256);
      g.globalAlpha = .5; for (let i = 0; i < 9; i++) poly(dark, 300 + i * 22, 92 - i * 4, 309 + i * 22, 90 - i * 4, 285 + i * 22, 122 - i * 4, 276 + i * 22, 124 - i * 4); g.globalAlpha = 1;
      g.strokeStyle = white; g.lineWidth = 3; g.beginPath(); g.moveTo(24, 256); g.lineTo(196, 158); g.lineTo(512, 100); g.stroke();
      // Placa bajo el asiento
      g.fillStyle = white; g.fillRect(512, 0, 320, 256);
      poly(body, 512, 256, 512, 196, 832, 120, 832, 256); poly(dark, 512, 196, 832, 120, 832, 134, 512, 212);
      g.restore();
      const at = (x) => k > 0 ? x : 832 - x;
      text('MX', at(105), 44, 58, white); text('7', at(640), 92, 150, dark); text('450', at(765), 176, 44, white); text('RACING', at(395), 100, 26, white);
      g.restore();
    }
    g.fillStyle = white; g.fillRect(832, 0, 192, 256); poly(body, 832, 226, 1024, 226, 1024, 256, 832, 256); text('7', 926, 118, 190, dark);
    g.fillStyle = css(c.jersey); g.fillRect(832, 256, 192, 256); text('7', 926, 390, 200, css(c.suit2));
    tex.needsUpdate = true;
  };
  return { tex, draw };
}

// Moto y piloto. env = reflejos del paisaje para la pintura y el metal.
export function makeRig(col = {}, ghost = false, env = null, dirt = 0x8a5030, light = 1) {
  const c = { body: 0xf4600f, accent: 0x0fb3a4, helmet: 0xf4600f, suit2: 0xdedbd2, jersey: 0xf4600f, ...col };
  const decals = ghost ? null : makeDecals(); decals?.draw(c);
  const glass = ghost && new THREE.MeshBasicMaterial({ color: 0xbdf6ff, transparent: true, opacity: .2 });
  const uniforms = { uMud: { value: .5 }, uLight: { value: light }, uDirt: { value: new THREE.Color(dirt).multiplyScalar(.7) } };
  const std = (o, cloth) => ghost ? glass : weathered(new THREE.MeshStandardMaterial({ envMap: env, vertexColors: true, ...o }), uniforms, cloth);
  const M = {
    metal: std({ metalness: .9, roughness: .36, envMapIntensity: 1.25 }), matte: std({ roughness: .72, envMapIntensity: .6 }),
    print: std({ map: decals?.tex, roughness: .9, envMapIntensity: .3 }, true),
    body: std({ color: c.body, roughness: .34 }), decal: std({ map: decals?.tex, roughness: .3 }), helmet: std({ color: c.helmet, roughness: .16, envMapIntensity: 1.2 }),
    suit: std({ color: c.suit2, roughness: .9, envMapIntensity: .3 }, true), jersey: std({ color: c.jersey, roughness: .9, envMapIntensity: .3 }, true), lens: std({ color: 0x1b3f55, metalness: .95, roughness: .1, envMapIntensity: 1.8 }),
  };
  const ALU = 0x9aa0a9, STEEL = 0x7d838d, CAST = 0x5b5f67, BLACK = 0x17191d, RUBBER = 0x1b1b1c, GOLD = 0xc9963a, WHITE = 0xe9e6dc;
  const kitFor = parent => kit(parent, M, !ghost);
  const bike = new THREE.Group(), rider = new THREE.Group();

  // ---- Ruedas: neumático de tacos, llanta, radios cruzados, buje y disco
  const wheel = (R, w, rim, disc, parent, at) => {
    const g = new THREE.Group(), k = kitFor(g); g.position.copy(at); parent.add(g);
    k.add(ring(R - .015 - w, w, 1, 28, 10), 'matte', RUBBER);
    const N = 30; for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, odd = i % 2, knob = (x, r, sx, sy, sz, tip) => { const b = block(sx, sy, sz); b.rotateZ(tip); b.translate(x, r, 0); b.rotateX(a); k.add(b, 'matte', 0x232324); };
      if (odd) knob(0, R - .012, w * .75, .026, .034, 0); else for (const s of SIDES) knob(s * w * .48, R - .015, w * .5, .026, .034, -s * .25);
      for (const s of SIDES) knob(s * w * .95, R - .036, w * .42, .03, .036, -s * .85);
    }
    k.add(ring(rim, .017, w > .05 ? 2.2 : 1.8, 36, 8), 'metal', 0x2a2d33);
    k.add(bar(V(-.05, 0, 0), V(.05, 0, 0), .03), 'metal', c.accent);
    for (const s of SIDES) k.add(bar(V(s * .036, 0, 0), V(s * .044, 0, 0), .052, .052, 16), 'metal', c.accent);
    for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, s = i % 2 ? 1 : -1, b = a + (i % 4 < 2 ? .5 : -.5); k.add(bar(V(s * .04, Math.cos(b) * .05, Math.sin(b) * .05), V(s * .008, Math.cos(a) * rim, Math.sin(a) * rim), .0028, .0028, 4), 'metal', ALU); }
    k.add(ring(disc[1], .02, .12, 28, 6).translate(disc[0], 0, 0), 'metal', STEEL);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; k.add(bar(V(disc[0], Math.cos(a) * .035, Math.sin(a) * .035), V(disc[0], Math.cos(a + .4) * disc[1], Math.sin(a + .4) * disc[1]), .006, .006, 5), 'metal', CAST); }
    return { g, k };
  };
  const rear = wheel(.37, .06, .25, [-.074, .1], bike, REAR), back = rear.g;
  rear.k.add(ring(.092, .018, .16, 30, 6).translate(.074, 0, 0), 'metal', GOLD); rear.k.done();

  // ---- Dirección: gira sobre un eje inclinado, como en una moto de verdad
  const tilt = new THREE.Group(); tilt.position.copy(HEAD); tilt.rotation.x = RAKE; bike.add(tilt);
  const fork = new THREE.Group(); tilt.add(fork);
  const front = wheel(.38, .046, .288, [.062, .115], fork, FRONT.clone().applyMatrix4(UNTILT)); front.k.done();
  const f = kitFor(fork), ax = front.g.position;
  for (const x of [-.098, .098]) {
    f.add(bar(V(x, .06, ax.z), V(x, -.4, ax.z), .027, .029, 14), 'metal', GOLD);
    f.add(bar(V(x, -.4, ax.z), V(x, ax.y, ax.z), .021, .021, 12), 'metal', ALU);
    f.add(block(.045, .09, .06).translate(x, ax.y + .01, ax.z), 'metal', CAST);
    const s = Math.sign(x); // protector de la barra
    f.add(patch([[V(x - s * .03, -.44, ax.z + .02), V(x - s * .034, -.6, ax.z + .025), V(x - s * .03, ax.y + .02, ax.z + .02)], [V(x, -.42, ax.z + .046), V(x, -.6, ax.z + .05), V(x, ax.y, ax.z + .046)], [V(x + s * .032, -.44, ax.z), V(x + s * .036, -.6, ax.z), V(x + s * .032, ax.y + .02, ax.z)]], V(0, 0, 1), { nu: 6, nv: 6 }), 'body');
  }
  f.add(bar(V(-.1, ax.y, ax.z), V(.1, ax.y, ax.z), .012), 'metal', STEEL);
  f.add(block(.035, .09, .07).translate(.075, ax.y + .1, ax.z - .075), 'metal', CAST); // pinza de freno
  f.add(tube([V(.1, ax.y + .14, ax.z - .06), V(.135, -.4, ax.z - .02), V(.12, -.05, .05), V(.24, .2, .03)], .005, 14, 5), 'matte', BLACK);
  for (const y of [.02, -.165]) f.add(loft([[-.128, y, .02, .02, .034], [-.09, y, .022, .022, .042], [0, y, .005, .02, .04], [.09, y, .022, .022, .042], [.128, y, .02, .02, .034]], { n: 4, seg: 12 }), 'metal', CAST);
  f.add(tube([V(-.4, .24, -.03), V(-.22, .225, 0), V(-.11, .115, .012), V(.11, .115, .012), V(.22, .225, 0), V(.4, .24, -.03)], .0125, 30, 8, .2), 'metal', 0x33363c);
  f.add(bar(V(-.19, .2, .006), V(.19, .2, .006), .008), 'metal', 0x33363c); f.add(loft([[-.1, .2, .008, .024, .024], [.1, .2, .008, .024, .024]], { n: 4, seg: 12 }), 'body');
  for (const s of SIDES) {
    f.add(block(.03, .07, .035).translate(s * .05, .08, .012), 'metal', CAST);
    f.add(bar(V(s * .29, .232, -.013), V(s * .405, .24, -.03), .018, .017, 10), 'matte', BLACK); f.add(bar(V(s * .283, .232, -.012), V(s * .29, .232, -.012), .027, .027, 12), 'matte', BLACK);
    f.add(tube([V(s * .255, .228, .015), V(s * .3, .222, .055), V(s * .39, .225, .045)], .006, 8, 5), 'metal', ALU); f.add(block(.04, .035, .04).translate(s * .25, .23, .012), 'metal', CAST);
  }
  // Portanúmeros y guardabarros delantero
  f.add(patch([[V(-.085, .2, .075), V(0, .215, .105), V(.085, .2, .075)], [V(-.115, .08, .085), V(0, .08, .125), V(.115, .08, .085)], [V(-.07, -.07, .08), V(0, -.09, .11), V(.07, -.07, .08)]], V(0, 0, 1), { rect: [834 / 1024, .99, 1022 / 1024, .51], nu: 10, nv: 8 }), 'decal');
  const mud = (rows, m) => { const g = patch(rows, UP, { nu: 22, nv: 10, t: .006 }); return m ? g.applyMatrix4(m) : g; };
  // Guardabarros delantero: perfil a lo largo (z, alto, medio ancho, caída del borde, nervio) y sección con nervio central y faldones
  const smooth = (a, t) => { const i = Math.min(a.length - 2, t | 0), u = t - i, p = a[i], q = a[i + 1], m = i ? (q - a[i - 1]) / 2 : q - p, n = i < a.length - 2 ? (a[i + 2] - p) / 2 : q - p; return p + u * (m + u * (3 * (q - p) - 2 * m - n + u * (2 * (p - q) + m + n))); };
  const FP = [[.35, .45, .58, .74, .9, 1.03, 1.12, 1.165], [.775, .85, .892, .914, .913, .897, .876, .86], [.06, .078, .096, .11, .11, .096, .068, .03], [.028, .044, .052, .056, .052, .042, .026, .01], [.004, .008, .012, .014, .013, .01, .005, 0]];
  const fender = (t, x, up = 0) => { const [z, y, w, d, r] = FP.map(a => smooth(a, t * 7)), k = Math.abs(x); return V(x * w, y + up - d * Math.max(0, (k - .5) / .5) ** 1.8 + r * (1 - Math.min(1, Math.max(0, (k - .14) / .16))), z); };
  const strip = (t0, t1, xs, up, n = 24) => xs.map(x => Array.from({ length: n }, (_, i) => { const u = i / (n - 1); return fender(t0 + (t1 - t0) * u, typeof x === 'function' ? x(u) : x, up); }));
  f.add(patch(strip(0, 1, [-1, -.9, -.78, -.62, -.45, -.3, -.22, -.14, 0, .14, .22, .3, .45, .62, .78, .9, 1], 0, 30), UP, { nu: 30, nv: 24, t: .007 }).applyMatrix4(UNTILT), 'body');
  for (const s of SIDES) { // franja en punta y tornillos
    const inn = u => s * (.36 + .1 * u), wide = u => .4 * Math.sin(Math.PI * Math.min(1, .12 + u * .88)) ** .7;
    f.add(patch(strip(.32, .86, [inn, u => inn(u) + s * wide(u) * .5, u => inn(u) + s * wide(u)], .0035), UP, { nu: 20, nv: 8, t: .002, rect: [850 / 1024, .97, 852 / 1024, .969] }).applyMatrix4(UNTILT), 'decal');
    for (const t of [.2, .29]) { const p = fender(t, s * .5); f.add(bar(p, p.clone().add(V(0, .006, 0)), .008).applyMatrix4(UNTILT), 'metal', STEEL); }
  }
  f.done();

  // ---- Chasis, basculante y motor
  const b = kitFor(bike);
  for (const s of SIDES) {
    b.add(loft([[s * .035, 1, .385, .016, .04], [s * .095, .92, .23, .016, .036], [s * .118, .76, -.03, .016, .036], [s * .112, .62, -.13, .018, .042], [s * .1, .4, -.15, .018, .04]], { n: 4, seg: 10, steps: 16 }), 'metal', ALU);
    b.add(tube([V(0, .72, .345), V(s * .05, .42, .305), V(s * .075, .285, .22), V(s * .08, .25, .02), V(s * .09, .33, -.14)], .015, 24, 7), 'metal', ALU);
    b.add(tube([V(s * .07, .87, -.08), V(s * .075, .905, -.4), V(s * .06, .94, -.68)], .012, 8, 6), 'metal', ALU); b.add(tube([V(s * .1, .62, -.14), V(s * .085, .8, -.4), V(s * .07, .925, -.62)], .011, 8, 6), 'metal', ALU);
    b.add(loft([[s * .085, .465, -.1, .02, .045], [s * .11, .45, -.25, .018, .046], [s * .118, .405, -.52, .015, .034], [s * .116, .37, -.79, .014, .028]], { n: 4, seg: 10, steps: 14 }), 'metal', ALU);
    b.add(bar(V(s * .11, .37, -.72), V(s * .138, .37, -.72), .018, .018, 6), 'metal', STEEL);
    b.add(loft([[s * .11, .425, -.09, .012, .012], [s * .15, .43, -.09, .012, .03], [s * .245, .435, -.09, .012, .03]], { n: 5, seg: 8 }), 'metal', STEEL); // estribera
    b.add(block(.055, .27, .11).rotateX(-.12).translate(s * .145, .8, .315), 'matte', 0x26292e); // radiador
    for (let i = 0; i < 6; i++) b.add(block(.05, .008, .012).rotateX(.5).translate(s * .145, .7 + i * .04, .378 - i * .004), 'metal', STEEL);
  }
  b.add(bar(V(0, 1.06, .42), V(0, .9, .495), .034, .034, 12), 'metal', ALU); b.add(bar(V(0, .96, .4), V(0, .7, .347), .021), 'metal', ALU);
  b.add(loft([[0, .41, .235, .07, .08], [0, .41, .16, .088, .13], [0, .415, .02, .092, .135], [0, .43, -.1, .085, .105], [0, .44, -.15, .06, .07]], { n: 3.4, seg: 18, steps: 12 }), 'metal', CAST);
  b.add(bar(V(.085, .39, .13), V(.112, .39, .13), .088, .078, 22), 'metal', STEEL); b.add(bar(V(-.085, .41, .02), V(-.118, .41, .02), .095, .085, 22), 'metal', STEEL); b.add(bar(V(-.112, .41, .02), V(-.124, .41, .02), .05, .046, 18), 'metal', GOLD);
  b.add(bar(V(-.085, .36, .16), V(-.108, .36, .16), .05, .044, 16), 'metal', CAST);
  for (let i = 0; i < 7; i++) b.add(block(.158 - (i % 2) * .018, .016, .168 - (i % 2) * .018).translate(0, .545 + i * .022, .105 + i * .004), 'metal', i % 2 ? CAST : STEEL);
  b.add(loft([[0, .69, .13, .082, .088], [0, .77, .14, .08, .086], [0, .8, .143, .07, .076], [0, .84, .147, .066, .07], [0, .855, .148, .05, .055]], { n: 4, seg: 16, steps: 8 }), 'metal', 0x3a3d43);
  b.add(loft([[0, .33, .29, .05, .012], [0, .27, .22, .085, .012], [0, .235, .04, .09, .012], [0, .25, -.1, .08, .01]], { n: 5, seg: 12 }), 'matte', BLACK); // cubrecárter
  b.add(tube([V(.11, .4, -.03), V(.135, .385, .03), V(.14, .4, .1)], .008, 6, 6), 'metal', ALU); b.add(tube([V(-.12, .36, -.1), V(-.145, .35, .02), V(-.145, .37, .09)], .008, 6, 6), 'metal', ALU);
  b.add(loft([[0, .82, .06, .055, .06], [0, .8, -.08, .07, .09], [0, .8, -.3, .085, .11], [0, .85, -.5, .075, .07]], { n: 4, seg: 14, steps: 10 }), 'matte', BLACK); // caja del filtro
  b.add(bar(V(0, .52, -.24), V(0, .84, -.13), .014), 'metal', ALU); for (let i = 0; i < 8; i++) b.add(ring(.038, .007, 1, 14, 5).rotateZ(Math.PI / 2).rotateX(.33).translate(0, .57 + i * .028, -.223 + i * .0096), 'matte', c.accent);
  for (const y of [1, -1]) b.add(bar(V(.074, .37 + y * .096, -.72), V(.074, .455 + y * .035, -.12), .007, .007, 5), 'metal', GOLD); // cadena
  b.add(block(.02, .05, .16).translate(.092, .3, -.6), 'matte', BLACK);
  b.add(block(.03, .06, .09).translate(-.088, .45, -.66), 'metal', CAST);
  // Escape: colector curvo y silenciador, a la derecha
  b.add(tube([V(-.02, .72, .22), V(-.05, .7, .285), V(-.12, .63, .3), V(-.155, .6, .2), V(-.15, .62, .04), V(-.14, .66, -.14), V(-.155, .73, -.34)], .021, 40, 10), 'metal', 0xb09a86);
  b.add(loft([[-.155, .725, -.32, .024, .024], [-.165, .75, -.39, .043, .052], [-.165, .845, -.8, .045, .055], [-.163, .86, -.87, .03, .036]], { n: 2.8, seg: 18, steps: 14 }), 'metal', ALU);
  b.add(loft([[-.163, .856, -.85, .036, .044], [-.162, .866, -.9, .026, .03]], { seg: 16 }), 'metal', BLACK); b.add(loft([[-.165, .754, -.41, .046, .055], [-.165, .762, -.44, .046, .056]], { n: 2.8, seg: 18 }), 'metal', BLACK);

  // ---- Plásticos y asiento
  b.add(loft([[0, .98, .345, .05, .05], [0, .985, .28, .085, .068], [0, .98, .12, .1, .075], [0, .95, -.06, .08, .06]], { n: 3, seg: 18, steps: 12 }), 'body'); b.add(bar(V(0, 1.04, .255), V(0, 1.072, .26), .03, .028, 14), 'metal', BLACK);
  b.add(loft([[0, 1.05, .2, .03, .014], [0, 1.025, .12, .065, .035], [0, .98, -.06, .085, .05], [0, .955, -.3, .1, .05], [0, .96, -.55, .1, .043], [0, .98, -.74, .07, .026], [0, .985, -.78, .04, .012]], { n: 3, seg: 18, steps: 24 }), 'matte', 0x202227);
  for (const s of SIDES) {
    const cell = s > 0 ? x => x / 1024 : x => (832 - x) / 1024, top = s > 0 ? .995 : .495, low = s > 0 ? .505 : .005, X = r => r.map(([x, y, z]) => V(s * x, y, z)), out = V(s, 0, 0);
    b.add(patch([X([[.165, 1.0, .475], [.17, 1.035, .25], [.125, 1.025, .02], [.1, .98, -.22]]), X([[.215, .9, .51], [.205, .9, .3], [.155, .92, .07], [.112, .94, -.2]]), X([[.2, .745, .43], [.195, .68, .3], [.165, .76, .12], [.115, .875, -.17]])], out, { nu: 20, nv: 10, t: .006, rect: [cell(3), top, cell(509), low] }), 'decal');
    b.add(patch([X([[.105, .945, -.2], [.115, .945, -.5], [.085, .965, -.84]]), X([[.13, .83, -.23], [.135, .83, -.5], [.1, .895, -.79]]), X([[.115, .69, -.29], [.12, .7, -.46], [.09, .82, -.7]])], out, { nu: 16, nv: 8, t: .006, rect: [cell(515), top, cell(829), low] }), 'decal');
  }
  const rz = [-.5, -.68, -.86, -1, -1.1], ry = [.93, .955, .975, .985, .982], rw = [.1, .112, .108, .095, .066], rd = [.06, .065, .055, .04, .018];
  b.add(mud([-1, -.75, 0, .75, 1].map(x => rz.map((z, i) => V(x * rw[i], ry[i] - (Math.abs(x) === 1 ? rd[i] : x ? .005 : -.004), z)))), 'body');
  b.done();

  // ---- Piloto
  const put = (o, a, b) => { o.position.copy(a).add(b).multiplyScalar(.5); tmp.copy(b).sub(a); o.scale.y = tmp.length(); o.quaternion.setFromUnitVectors(UP, tmp.normalize()); };
  const part = fill => { const g = new THREE.Group(), k = kitFor(g); rider.add(g); fill(k); k.done(); return g; };
  // Las piezas que unen dos articulaciones miden 1 de largo (de -.5 a .5) y se estiran al colocarlas
  const torso = part(k => {
    k.add(loft([[0, -.56, 0, .13, .09], [0, -.3, 0, .135, .098], [0, 0, .005, .155, .11], [0, .28, .008, .182, .122], [0, .46, 0, .175, .105], [0, .56, 0, .11, .075], [0, .64, 0, .06, .055]], { n: 2.4, seg: 36, steps: 30 }), 'jersey', (x, y, z) => Math.abs(x) > .125 - y * .06 && y < .4 ? .06 : y < -.3 ? .06 : 1);
    k.add(patch([.4, .1, -.2].map((y, i) => [V(.115, y, -[.088, .094, .083][i]), V(0, y, -[.12, .121, .108][i]), V(-.115, y, -[.088, .094, .083][i])]), V(0, 0, -1), { nu: 8, nv: 6, rect: [834 / 1024, .495, 1022 / 1024, .005], t: .004 }), 'print');
    k.add(loft([[0, .64, 0, .064, .058], [0, .56, 0, .09, .07], [0, .53, 0, .12, .082]], { seg: 18 }), 'suit');
  });
  const hip = part(k => { k.add(ball(.15, .118, .118), 'suit'); k.add(loft([[0, .075, .02, .138, .1], [0, .105, .035, .136, .1]], { n: 2.4, seg: 18 }), 'matte', BLACK); });
  const head = part(k => {
    k.add(bar(V(0, -.21, -.03), V(0, -.06, 0), .055, .055, 12), 'matte', BLACK);
    k.add(ball(.128, .142, .155, 24, 18), 'helmet');
    k.add(loft([[-.118, -.055, .0, .02, .045], [-.108, -.075, .085, .022, .042], [-.066, -.09, .165, .024, .036], [0, -.092, .195, .026, .034], [.066, -.09, .165, .024, .036], [.108, -.075, .085, .022, .042], [.118, -.055, .0, .02, .045]], { n: 3, seg: 12, steps: 24 }), 'helmet');
    const on = (th, ph, r = 1.012) => V(Math.sin(th) * Math.cos(ph) * .128 * r, Math.cos(th) * .142 * r, Math.sin(th) * Math.sin(ph) * .155 * r); // punto sobre el casco
    for (const s of SIDES) for (const [up, m, col, hi] of [[.62, .5, BLACK, 1.012], [1.02, .16, WHITE, 1.016]]) k.add(patch([0, .5, 1].map(q => [0, .25, .5, .75, 1].map(u => { const p = on(up + .25 * u + q * m * (1 - u * .75), Math.PI / 2 - 1.05 - u * 1.75, hi); p.x *= s; return p; }))
      , V(s, .3, 0), { nu: 16, nv: 6, t: .002 }), 'helmet', () => col === BLACK ? .05 : .3);
    k.add(block(.06, .026, .012).translate(0, -.092, .222), 'matte', BLACK);
    const band = (r, w, y0, y1) => new THREE.SphereGeometry(1, 20, 6, Math.PI / 2 - w, w * 2, y0, y1 - y0).scale(.128 * r, .142 * r, .155 * r);
    k.add(band(1.02, 1.1, 1.18, 1.98), 'matte', BLACK); k.add(band(1.05, .98, 1.28, 1.82), 'lens');
    k.add(new THREE.SphereGeometry(1, 28, 2, 0, Math.PI * 2, 1.45, .22).scale(.13, .1445, .1575), 'matte', WHITE);
    k.add(patch([[V(-.105, .072, .06), V(-.1, .098, .17), V(-.075, .095, .275)], [V(-.05, .118, .055), V(-.045, .135, .17), V(-.04, .12, .295)], [V(.05, .118, .055), V(.045, .135, .17), V(.04, .12, .295)], [V(.105, .072, .06), V(.1, .098, .17), V(.075, .095, .275)]], UP, { nu: 8, nv: 10, t: .007 }), 'helmet');
  });
  const L = SIDES.map(s => ({ k: s,
    thigh: part(k => { k.add(loft([[0, -.56, 0, .06, .06], [0, -.45, 0, .092, .098], [0, -.1, .004, .086, .094], [0, .3, 0, .068, .074], [0, .5, 0, .062, .07], [0, .57, 0, .03, .04]], { seg: 24, steps: 28 }), 'suit', (x, y, z) => x * s < -.03 || z < -.05 && y > -.25 || y > .1 && z > .02 ? .055 : 1); k.add(patch([.058, .072, .058].map((z, i) => [.47, .3, .12].map(y => V((i - 1) * .05, y, z + (.47 - y) * .03))), V(0, 0, 1), { nu: 8, nv: 6 }), 'matte', BLACK); k.add(patch([[V(s * .07, .3, .035), V(s * .086, -.05, .045), V(s * .091, -.38, .04)], [V(s * .073, .3, 0), V(s * .092, -.05, 0), V(s * .097, -.38, 0)], [V(s * .07, .3, -.03), V(s * .086, -.05, -.04), V(s * .092, -.38, -.03)]], V(s, 0, 0), { nu: 8, nv: 6 }), 'jersey'); }),
    shin: part(k => {
      k.add(loft([[0, -.55, 0, .044, .052], [0, -.35, 0, .046, .054], [0, -.05, -.012, .06, .068], [0, .2, -.01, .066, .072], [0, .22, -.01, .058, .064]], { n: 2.6, seg: 14, steps: 12 }), 'matte', BLACK);
      k.add(loft([[0, .16, -.004, .058, .062], [0, .3, 0, .064, .068], [0, .46, .006, .066, .072], [0, .55, 0, .045, .05]], { seg: 14, steps: 8 }), 'suit'); k.add(patch([[V(-.05, .5, .058), V(-.052, .3, .055)], [V(0, .52, .078), V(0, .28, .076)], [V(.05, .5, .058), V(.052, .3, .055)]], V(0, 0, 1), { nu: 6, nv: 6 }), 'matte', BLACK);
      k.add(patch([[V(-.045, .16, .04), V(-.035, -.1, .035), V(-.025, -.4, .035)], [V(0, .19, .066), V(0, -.1, .061), V(0, -.42, .058)], [V(.045, .16, .04), V(.035, -.1, .035), V(.025, -.4, .035)]], V(0, 0, 1), { nu: 8, nv: 6 }), 'matte', WHITE);
      for (const y of [-.3, -.12, .06]) k.add(block(.02, .035, .07).translate(s * (.052 + (y + .3) * .03), y, -.004), 'metal', STEEL);
    }),
    foot: part(k => {
      k.add(loft([[0, .012, -.095, .03, .035], [0, .012, -.075, .04, .052], [0, .018, 0, .044, .06], [0, -.004, .08, .046, .042], [0, -.014, .15, .044, .032], [0, -.02, .185, .028, .02]], { n: 2.8, seg: 14, steps: 14 }), 'matte', BLACK);
      k.add(loft([[0, -.046, -.1, .034, .01], [0, -.046, 0, .044, .011], [0, -.044, .12, .05, .01], [0, -.038, .19, .03, .008]], { n: 4, seg: 10, steps: 10 }), 'matte', WHITE); k.add(block(.075, .022, .045).translate(0, .045, .06), 'metal', STEEL);
    }),
    arm: part(k => { k.add(loft([[0, -.58, 0, .035, .035], [0, -.47, 0, .068, .068], [0, -.15, 0, .062, .062], [0, .3, 0, .052, .054], [0, .5, 0, .05, .052], [0, .57, 0, .025, .025]], { seg: 20, steps: 20 }), 'jersey', (x, y, z) => x * s < -.02 ? .06 : 1); k.add(loft([[0, .02, 0, .0605, .0615], [0, .2, 0, .0575, .0585]], { seg: 12 }), 'suit'); }),
    fore: part(k => { k.add(loft([[0, -.57, 0, .025, .025], [0, -.46, 0, .052, .054], [0, -.1, 0, .05, .05], [0, .3, 0, .036, .036]], { seg: 18, steps: 18 }), 'jersey', (x, y, z) => y > -.12 ? .06 : 1); k.add(loft([[0, .24, 0, .04, .04], [0, .5, 0, .034, .034]], { seg: 12 }), 'matte', BLACK); }),
    hand: part(k => { k.add(ball(.045, .034, .042), 'matte', BLACK); for (let i = 0; i < 4; i++) k.add(ball(.011, .026, .02, 8, 6).translate((i - 1.5) * .021, -.012, .034), 'matte', BLACK); k.add(block(.06, .008, .04).translate(0, .031, -.004), 'matte', WHITE); }),
  }));
  const joint = (a, b, len, dir) => { // articulación entre dos puntos
    const d = a.distanceTo(b), h = Math.sqrt(Math.max(0, len * len - d * d / 4));
    return a.clone().add(b).multiplyScalar(.5).addScaledVector(dir, h);
  };
  // lean: -1 cuerpo adelante … 1 atrás; crouch: 0 de pie … 1 agachado
  const pose = (lean, crouch, steer, side) => {
    fork.rotation.y = -steer * .35;
    const H = V(side * .12, 1.36 - crouch * .2, -.34 - lean * .2), S = V(side * .16, H.y + .38 - Math.abs(lean) * .04, H.z + .42 - lean * .08);
    hip.position.copy(H); put(torso, H, S); hip.rotation.x = .35;
    head.position.set(S.x, S.y + .2, S.z + .1); head.rotation.set(.1 - lean * .15, -steer * .35, side * .15);
    for (const l of L) {
      const hipP = V(H.x + l.k * .095, H.y - .03, H.z), foot = V(l.k * .19, .535, -.1), knee = joint(hipP, foot, .47, V(l.k * .3, .2, .93).normalize());
      put(l.thigh, hipP, knee); put(l.shin, foot, knee); l.foot.position.set(l.k * .19, .502, -.085); l.foot.rotation.y = l.k * .12;
      const hand = V(l.k * GRIP.x, GRIP.y, GRIP.z).applyAxisAngle(UP, fork.rotation.y).applyMatrix4(TILT); // siempre agarrada al puño
      const sh = V(S.x + l.k * .185, S.y - .025, S.z), elbow = joint(sh, hand, .32, V(l.k * .9, .35, -.2).normalize());
      put(l.arm, sh, elbow); put(l.fore, elbow, hand); l.hand.position.copy(hand).y += .008; l.hand.rotation.set(-.2, fork.rotation.y, 0);
    }
  };
  pose(0, 0, 0, 0);
  // Sombras de los huecos y suciedad, con el piloto ya colocado
  if (!ghost) {
    pose(0, .3, 0, 0); for (const w of [front.g, back]) weather([w], [w], p => .55 + .4 * Math.min(1, Math.hypot(p.y - REAR.y, p.z - (w === back ? REAR.z : FRONT.z)) / .34) ** 3);
    const wheels = [front.g, back].map(w => [w, w.parent]); for (const [w, p] of wheels) p.remove(w);
    weather([bike], [bike, rider], bikeGrime); weather([rider], [bike, rider], riderGrime); for (const [w, p] of wheels) p.add(w);
  }
  // Colores elegidos en el garaje
  const dress = look => {
    if (ghost) return;
    M.body.color.set(look.body.color); M.helmet.color.set(look.helmet.color); M.suit.color.set(look.suit.color); M.jersey.color.set(look.suit.extra);
    decals.draw({ ...c, body: look.body.color, jersey: look.suit.extra, suit2: look.suit.color });
  };
  return { bike, rider, pose, dress, mud(k) { uniforms.uMud.value = k; }, spin(a) { front.g.rotation.x += a; back.rotation.x += a; } };
}
