import * as THREE from 'three';
import { weather, weathered, bikeGrime, riderGrime } from './realism.js?v=17';
import { loft, patch, plate, disc, sheet, tube, bar, block, ball, ring, kit } from './shapes.js?v=17';
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), tmp = V();
const css = n => '#' + n.toString(16).padStart(6, '0');
const SIDES = [-1, 1];
const smoothstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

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
      poly(body, 512, 256, 512, 222, 832, 150, 832, 256); poly(dark, 512, 212, 832, 140, 832, 152, 512, 224);
      g.restore();
      const at = (x) => k > 0 ? x : 832 - x;
      text('MX', at(105), 44, 58, white); text('7', at(630), 128, 128, dark); text('450', at(765), 206, 34, white); text('RACING', at(395), 100, 26, white);
      g.restore();
    }
    g.fillStyle = white; g.fillRect(832, 0, 192, 256); poly(body, 832, 226, 1024, 226, 1024, 256, 832, 256); text('7', 926, 118, 190, dark);
    g.fillStyle = css(c.jersey); g.fillRect(832, 256, 192, 256); text('7', 926, 390, 200, css(c.suit2));
    tex.needsUpdate = true;
  };
  return { tex, draw };
}

// Dibujo del casco. En horizontal, el ángulo alrededor de la cabeza (centro = frente); en vertical, la altura. La franja de abajo es la visera
function makeLid() {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 640;
  const g = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const draw = (color, accent) => {
    const base = css(color), dark = '#121418', white = '#dedbd2', acc = css(accent), poly = (c, ...p) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.fill(); };
    g.fillStyle = base; g.fillRect(0, 0, 1024, 640);
    for (const k of SIDES) {
      g.save(); g.translate(512, 0); g.scale(k, 1);
      poly(dark, 150, 118, 330, 60, 512, 40, 512, 118, 360, 132, 240, 172); poly(white, 240, 182, 360, 142, 512, 128, 512, 142, 365, 158, 262, 192);
      poly(dark, 0, 452, 70, 440, 150, 392, 250, 372, 380, 300, 512, 270, 512, 512, 0, 512); poly(white, 150, 380, 250, 360, 380, 288, 512, 258, 512, 268, 382, 299, 250, 371, 150, 391); poly(acc, 200, 420, 300, 388, 420, 330, 512, 312, 512, 330, 424, 348, 306, 408, 210, 440);
      poly(dark, 0, 20, 26, 60, 12, 176, 0, 176); poly(white, 30, 64, 40, 66, 24, 176, 16, 176);
      poly(dark, 0, 512, 110, 512, 60, 640, 0, 640); poly(white, 118, 512, 134, 512, 84, 640, 68, 640); poly(dark, 440, 512, 512, 512, 512, 640, 470, 640);
      g.restore();
    }
    tex.needsUpdate = true;
  };
  return { tex, draw };
}

// Moto y piloto. env = reflejos del paisaje para la pintura y el metal.
export function makeRig(col = {}, ghost = false, env = null, dirt = 0x8a5030, light = 1) {
  const c = { body: 0xf05408, accent: 0x0fb3a4, helmet: 0xf05408, suit2: 0xdedbd2, jersey: 0xf05408, ...col };
  const decals = ghost ? null : makeDecals(); decals?.draw(c);
  const lid = ghost ? null : makeLid(); lid?.draw(c.helmet, c.accent);
  const glass = ghost && new THREE.MeshBasicMaterial({ color: 0xbdf6ff, transparent: true, opacity: .2 });
  const uniforms = { uMud: { value: .5 }, uLight: { value: light }, uDirt: { value: new THREE.Color(dirt).multiplyScalar(.7) } };
  const std = (o, cloth) => ghost ? glass : weathered(new THREE.MeshStandardMaterial({ envMap: env, vertexColors: true, ...o }), uniforms, cloth);
  const M = {
    metal: std({ metalness: .9, roughness: .36, envMapIntensity: 1.25 }), cast: std({ metalness: .5, roughness: .5, envMapIntensity: 1 }), matte: std({ roughness: .72, envMapIntensity: .6 }),
    print: std({ map: decals?.tex, roughness: .9, envMapIntensity: .3 }, true),
    body: std({ color: c.body, roughness: .26, envMapIntensity: .85 }), decal: std({ map: decals?.tex, roughness: .24, envMapIntensity: .85 }), helmet: std({ map: lid?.tex, roughness: .16, envMapIntensity: 1.2 }),
    suit: std({ color: c.suit2, roughness: .9, envMapIntensity: .3 }, true), jersey: std({ color: c.jersey, roughness: .9, envMapIntensity: .3 }, true), lens: std({ color: 0x1b3f55, metalness: .95, roughness: .1, envMapIntensity: 1.8 }),
  };
  const ALU = 0x9aa0a9, STEEL = 0x7d838d, CAST = 0x4b4e54, BLACK = 0x17191d, RUBBER = 0x1b1b1c, GOLD = 0xc9963a, WHITE = 0xe9e6dc;
  const kitFor = parent => { const k = kit(parent, M, !ghost), add = k.add; if (ghost) k.add = (g, ...a) => { g.computeBoundingSphere(); if (g.boundingSphere.radius > .05) add(g, ...a); }; return k; }; // el fantasma no necesita tornillos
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
  f.add(patch([[-.07, .222, .058, .022], [-.108, .185, .066, .05], [-.12, .09, .07, .07], [-.1, -.01, .07, .062], [-.062, -.095, .07, .036]].map(([x, y, z, k]) => [-1, -.82, -.45, 0, .45, .82, 1].map(u => V(-x * u, y + (1 - u * u) * .008, z + k * (1 - Math.abs(u) ** 2.6)))), V(0, 0, 1), { rect: [834 / 1024, .99, 1022 / 1024, .51], nu: 20, nv: 16 }), 'decal');
  const mud = (rows, m) => { const g = patch(rows, UP, { nu: 22, nv: 10, t: .006 }); return m ? g.applyMatrix4(m) : g; };
  // Guardabarros delantero: perfil a lo largo (z, alto, medio ancho, caída del borde, nervio) y sección con nervio central y faldones
  const smooth = (a, t) => { const i = Math.min(a.length - 2, t | 0), u = t - i, p = a[i], q = a[i + 1], m = i ? (q - a[i - 1]) / 2 : q - p, n = i < a.length - 2 ? (a[i + 2] - p) / 2 : q - p; return p + u * (m + u * (3 * (q - p) - 2 * m - n + u * (2 * (p - q) + m + n))); };
  const FP = [[.35, .45, .58, .74, .9, 1.03, 1.12, 1.165], [.755, .846, .898, .925, .924, .899, .864, .838], [.06, .078, .096, .11, .11, .096, .068, .03], [.028, .044, .052, .056, .052, .042, .026, .01], [.004, .008, .012, .014, .013, .01, .005, 0]];
  const fender = (t, x, up = 0, prof = FP) => { const [z, y, w, d, r] = prof.map(a => smooth(a, t * 7)), k = Math.abs(x); return V(x * w, y + up - d * (.34 * k * k + .66 * Math.max(0, (k - .5) / .5) ** 1.8) + r * (1 - Math.min(1, Math.max(0, (k - .14) / .16))), z); };
  const SECTION = [-1, -.9, -.78, -.62, -.45, -.3, -.22, -.14, 0, .14, .22, .3, .45, .62, .78, .9, 1], strip = (t0, t1, xs, up, n = 24, prof = FP) => xs.map(x => Array.from({ length: n }, (_, i) => { const u = i / (n - 1); return fender(t0 + (t1 - t0) * u, typeof x === 'function' ? x(u) : x, up, prof); }));
  f.add(patch(strip(0, 1, SECTION, 0, 30), UP, { nu: 30, nv: 24, t: .007 }).applyMatrix4(UNTILT), 'body');
  for (const s of SIDES) { // franja en punta y tornillos
    const inn = u => s * (.36 + .1 * u), wide = u => .4 * Math.sin(Math.PI * Math.min(1, .12 + u * .88)) ** .7;
    f.add(patch(strip(.32, .86, [inn, u => inn(u) + s * wide(u) * .5, u => inn(u) + s * wide(u)], .0035), UP, { nu: 20, nv: 8, t: .002, rect: [850 / 1024, .97, 852 / 1024, .969] }).applyMatrix4(UNTILT), 'decal');
    for (const t of [.2, .29]) { const p = fender(t, s * .5); f.add(bar(p, p.clone().add(V(0, .006, 0)), .008).applyMatrix4(UNTILT), 'metal', STEEL); }
  }
  f.done();

  // ---- Chasis, basculante y motor
  const b = kitFor(bike);
  for (const s of SIDES) {
    b.add(loft([[s * .035, 1, .385, .016, .04], [s * .098, .9, .2, .016, .034], [s * .112, .76, .02, .016, .034], [s * .108, .645, -.1, .015, .036]], { n: 4, seg: 10, steps: 16 }), 'cast', ALU);
    b.add(plate([[-.065, .69], [-.13, .69], [-.185, .56], [-.195, .44], [-.165, .33], [-.115, .3], [-.105, .4], [-.1, .52]], Math.min(s * .092, s * .12), Math.max(s * .092, s * .12), .007), 'cast', ALU); // placa del eje del basculante
    b.add(disc(-.145, .455, .026, Math.min(s * .115, s * .13), Math.max(s * .115, s * .13), .004), 'metal', STEEL); b.add(disc(-.145, .455, .012, Math.min(s * .12, s * .136), Math.max(s * .12, s * .136), .003), 'metal', BLACK);
    b.add(tube([V(0, .72, .345), V(s * .05, .42, .305), V(s * .075, .285, .22), V(s * .08, .25, .02), V(s * .09, .33, -.14)], .015, 24, 7), 'metal', ALU);
    b.add(tube([V(s * .07, .87, -.08), V(s * .075, .905, -.4), V(s * .06, .94, -.68)], .012, 8, 6), 'metal', ALU); b.add(tube([V(s * .1, .62, -.14), V(s * .085, .8, -.4), V(s * .07, .925, -.62)], .011, 8, 6), 'metal', ALU);
    b.add(loft([[s * .085, .465, -.1, .02, .045], [s * .11, .45, -.25, .018, .046], [s * .118, .405, -.52, .015, .034], [s * .116, .37, -.79, .014, .028]], { n: 4, seg: 10, steps: 14 }), 'metal', ALU);
    b.add(bar(V(s * .11, .37, -.72), V(s * .138, .37, -.72), .018, .018, 6), 'metal', STEEL);
    b.add(loft([[s * .11, .425, -.09, .012, .012], [s * .15, .43, -.09, .012, .03], [s * .245, .435, -.09, .012, .03]], { n: 5, seg: 8 }), 'metal', STEEL); // estribera
    b.add(block(.055, .27, .11).rotateX(-.12).translate(s * .145, .8, .315), 'matte', 0x26292e); // radiador
    for (let i = 0; i < 6; i++) b.add(block(.05, .008, .012).rotateX(.5).translate(s * .145, .7 + i * .04, .378 - i * .004), 'metal', STEEL);
  }
  b.add(bar(V(0, 1.06, .42), V(0, .9, .495), .034, .034, 12), 'metal', ALU); b.add(bar(V(0, .96, .4), V(0, .7, .347), .021), 'metal', ALU);
  // Motor: monocilíndrico de cuatro tiempos con refrigeración líquida. +X es el lado del encendido y -X el del embrague
  const MAG = 0x8c6f45, bolt = (x, y, z, r = .0065) => b.add(bar(V(x, y, z), V(x + Math.sign(x) * .006, y, z), r, r, 6), 'metal', 0xb8bcc2);
  const bolts = (x, y, z, R, n, a0 = 0) => { for (let i = 0; i < n; i++) bolt(x, y + Math.sin(a0 + i / n * 6.283) * R, z + Math.cos(a0 + i / n * 6.283) * R); };
  b.add(plate([[.235, .4], [.225, .49], [.175, .54], [.04, .55], [-.06, .535], [-.14, .505], [-.16, .43], [-.12, .345], [0, .3], [.12, .285], [.205, .325]], -.066, .066, .012), 'cast', CAST);
  b.add(plate([[.238, .4], [.228, .494], [.177, .545], [.04, .556], [-.062, .54], [-.144, .508], [-.165, .43], [-.122, .34], [0, .294], [.12, .279], [.209, .322]], -.004, .004, .001), 'cast', ALU); // junta de los dos cárteres
  // Lado izquierdo: tapa del encendido, tapa del piñón y palanca de cambio
  b.add(disc(.125, .405, .092, .06, .092, .01), 'cast', CAST); b.add(disc(.125, .405, .068, .085, .106, .012), 'cast', ALU); b.add(disc(.125, .405, .024, .1, .111, .004), 'cast', MAG); bolts(.09, .405, .125, .081, 7, .3);
  b.add(plate([[.02, .53], [-.06, .53], [-.125, .5], [-.135, .44], [-.1, .4], [-.03, .41], [.015, .46]], .06, .094, .009), 'matte', BLACK); bolt(.093, .505, -.02); bolt(.093, .43, -.09); bolt(.093, .49, -.11);
  b.add(bar(V(.06, .36, -.045), V(.118, .36, -.045), .008), 'metal', STEEL); b.add(tube([V(.114, .36, -.045), V(.124, .362, .02), V(.13, .385, .085)], .0065, 8, 6), 'metal', ALU); b.add(bar(V(.122, .387, .087), V(.158, .387, .087), .009), 'matte', BLACK);
  // Lado derecho: tapa grande, embrague, filtro de aceite y bomba de agua
  b.add(plate([[.225, .4], [.2, .47], [.12, .5], [.02, .53], [-.08, .51], [-.13, .44], [-.11, .36], [-.03, .315], [.1, .3], [.19, .325]], -.092, -.058, .01), 'cast', CAST);
  b.add(disc(-.025, .425, .088, -.112, -.085, .011), 'cast', ALU); b.add(disc(-.025, .425, .058, -.12, -.108, .006), 'cast', MAG); bolts(-.112, .425, -.025, .074, 6, .5); bolts(-.12, .425, -.025, .04, 3);
  b.add(disc(.09, .36, .034, -.105, -.088, .007), 'cast', ALU); bolts(-.104, .36, .09, .024, 2, .8);
  b.add(disc(.172, .4, .042, -.118, -.085, .012), 'cast', ALU); b.add(disc(.172, .4, .018, -.128, -.112, .006), 'cast', STEEL); bolts(-.108, .4, .172, .036, 3, 1); bolt(-.092, .485, .06); bolt(-.092, .335, .02);
  // Cilindro, culata y tapa de válvulas, algo inclinados hacia delante
  const top = (y0, y1, w, d, m, color, round = 5, zc = 0) => b.add(loft([[0, y0, .1 + (y0 - .54) * .12 + zc, w - .004, d - .004], [0, y0 + .005, .1 + (y0 - .535) * .12 + zc, w, d], [0, y1 - .005, .1 + (y1 - .545) * .12 + zc, w, d], [0, y1, .1 + (y1 - .54) * .12 + zc, w - .004, d - .004]], { n: round, seg: 28 }), m, color);
  top(.535, .556, .078, .088, 'cast', STEEL); top(.55, .655, .067, .076, 'cast', ALU, 3.4); top(.648, .662, .075, .086, 'metal', STEEL); top(.66, .75, .071, .083, 'cast', 0xb4b8be, 4.5); top(.744, .756, .077, .09, 'metal', STEEL); top(.754, .81, .07, .082, 'cast', MAG, 4); top(.806, .824, .05, .055, 'cast', MAG, 4);
  for (const y of [.572, .592, .612, .632]) top(y, y + .007, .07, .079, 'cast', ALU, 3.4); // nervios
  b.add(plate([[.13, .55], [.165, .56], [.17, .7], [.16, .8], [.08, .8], [.07, .66], [.085, .55]], .058, .083, .007), 'cast', 0xa4a8ae); // túnel de la cadena de distribución
  for (const [y, z] of [[.58, .15], [.78, .15], [.78, .095], [.67, .16]]) bolt(.082, y, z, .0055); for (const z of [.08, .175]) for (const x of [-.076, .076]) bolt(x, .75, z, .006);
  b.add(bar(V(-.06, .7, .125), V(-.1, .73, .12), .012, .009, 10), 'matte', BLACK); b.add(tube([V(-.1, .73, .12), V(-.12, .79, .11), V(-.08, .85, .08), V(-.04, .88, .04)], .0045, 12, 5), 'matte', BLACK); // bujía y cable
  b.add(bar(V(0, .715, .06), V(0, .745, -.055), .036, .033, 16), 'matte', BLACK); b.add(ring(.036, .004, 1, 18, 6).rotateY(Math.PI / 2).rotateX(.25).translate(0, .722, .02), 'metal', STEEL); // admisión
  // Manguitos: de los radiadores a la bomba y a la culata
  b.add(tube([V(-.145, .69, .325), V(-.142, .6, .3), V(-.128, .5, .265), V(-.115, .425, .205)], .0125, 18, 9), 'matte', BLACK); b.add(tube([V(.145, .69, .325), V(.12, .655, .3), V(.05, .66, .3), V(-.06, .655, .3), V(-.14, .67, .31)], .0105, 18, 8), 'matte', BLACK);
  b.add(tube([V(.05, .73, .15), V(.095, .75, .22), V(.13, .82, .28)], .012, 12, 8), 'matte', BLACK); b.add(ring(.0135, .0025, 1.6, 12, 5).rotateZ(Math.PI / 2).translate(-.143, .672, .322), 'metal', ALU);
  b.add(loft([[0, .355, .29, .04, .008], [0, .29, .225, .066, .008], [0, .262, .1, .072, .008], [0, .262, -.06, .072, .008]], { n: 5, seg: 12 }), 'matte', BLACK); // cubrecárter
  b.add(tube([V(-.12, .36, -.1), V(-.145, .35, .02), V(-.145, .37, .09)], .008, 6, 6), 'metal', ALU);
  b.add(loft([[0, .83, -.02, .055, .05], [0, .81, -.09, .07, .085], [0, .8, -.3, .085, .11], [0, .85, -.5, .075, .07]], { n: 4, seg: 14, steps: 10 }), 'matte', BLACK); // caja del filtro
  b.add(bar(V(0, .52, -.24), V(0, .84, -.13), .014), 'metal', ALU); for (let i = 0; i < 8; i++) b.add(ring(.038, .007, 1, 14, 5).rotateZ(Math.PI / 2).rotateX(.33).translate(0, .57 + i * .028, -.223 + i * .0096), 'matte', c.accent);
  for (const y of [1, -1]) b.add(bar(V(.074, .37 + y * .096, -.72), V(.074, .455 + y * .035, -.12), .007, .007, 5), 'metal', GOLD); // cadena
  b.add(block(.02, .05, .16).translate(.092, .3, -.6), 'matte', BLACK);
  b.add(block(.03, .06, .09).translate(-.088, .45, -.66), 'metal', CAST);
  // Escape: colector de titanio con el color del calor, cámara de resonancia, protector y silenciador, a la derecha
  const TI = [.27, .245, .21], heat = [[.2, .15, .3], [.1, .13, .34], [.42, .24, .1], [.44, .33, .2], TI], glow = (x, y, z, u) => { const t = Math.min(.999, u * 1.5) * 4, i = t | 0; return heat[i].map((v, k) => v + (heat[i + 1][k] - v) * (t - i)); };
  b.add(plate([[.196, .748], [.21, .75], [.218, .71], [.208, .672], [.194, .674]], -.036, .036, .004, 24), 'metal', STEEL); for (const x of [-.028, .028]) b.add(bar(V(x, .71, .205), V(x, .708, .228), .006, .006, 6), 'metal', 0xb8bcc2);
  b.add(tube([V(0, .71, .2), V(-.012, .7, .248), V(-.055, .678, .284), V(-.105, .655, .262), V(-.13, .642, .19), V(-.137, .636, .13)], .0195, 36, 14), 'metal', glow);
  b.add(loft([[-.137, .636, .14, .0195, .0195], [-.14, .635, .1, .029, .033], [-.144, .638, .02, .031, .036], [-.149, .65, -.045, .024, .025], [-.15, .66, -.08, .0205, .0205]], { seg: 18, steps: 20 }), 'metal', () => TI);
  b.add(tube([V(-.15, .655, -.065), V(-.153, .685, -.16), V(-.156, .728, -.28), V(-.158, .765, -.385)], .0205, 18, 14), 'metal', () => TI);
  const collar = (x, y, z, R, tilt, m = 'metal', c = STEEL) => b.add(ring(R, .0035, 1.7, 20, 6).rotateY(Math.PI / 2).rotateX(tilt).translate(x, y, z), m, c); // soldaduras y abrazaderas
  collar(-.137, .636, .135, .0205, 0); collar(-.15, .657, -.072, .0215, .28); collar(-.157, .752, -.348, .0225, .33);
  b.add(patch([[V(-.168, .69, -.07), V(-.17, .715, -.16), V(-.172, .76, -.28)], [V(-.184, .665, -.065), V(-.187, .69, -.16), V(-.19, .737, -.285)], [V(-.168, .632, -.07), V(-.171, .655, -.17), V(-.174, .705, -.29)]], V(-1, 0, 0), { nu: 12, nv: 8, t: .004 }), 'matte', BLACK); bolt(-.186, .685, -.12, .005); bolt(-.188, .722, -.24, .005);
  const can = { n: 3, seg: 26 }; // silenciador: cono, cuerpo, tapa de carbono y salida
  b.add(loft([[-.158, .765, -.385, .021, .021], [-.161, .779, -.425, .036, .042], [-.163, .79, -.455, .0425, .051]], { ...can, steps: 8 }), 'metal', () => TI);
  b.add(loft([[-.163, .789, -.452, .0425, .051], [-.166, .87, -.745, .0445, .054]], { ...can, steps: 6 }), 'metal', 0x9c978d);
  b.add(loft([[-.163, .789, -.45, .0445, .053], [-.163, .7935, -.467, .0445, .053]], can), 'metal', STEEL); b.add(loft([[-.166, .8655, -.73, .0465, .056], [-.166, .87, -.747, .0465, .056]], can), 'metal', STEEL);
  b.add(loft([[-.166, .87, -.745, .0445, .054], [-.166, .879, -.78, .041, .049], [-.165, .888, -.815, .028, .032]], { ...can, steps: 8 }), 'matte', 0x24262a);
  b.add(bar(V(-.165, .884, -.8), V(-.165, .894, -.836), .021, .021, 18), 'metal', () => TI); b.add(bar(V(-.165, .8935, -.834), V(-.165, .895, -.8375), .0165, .0165, 18), 'matte', 0x050505);
  for (let i = 0; i < 5; i++) for (const [y, z] of [[.791, -.459], [.868, -.739]]) bolt(-.207 - (z < -.6 ? .002 : 0), y + (i - 2) * .016, z, .003);
  b.add(plate([[-.6, .87], [-.64, .885], [-.63, .93], [-.6, .925]], -.15, -.085, .004, 20), 'cast', ALU); // soporte al subchasis
  b.add(patch([[V(-.209, .851, -.56), V(-.2095, .868, -.66)], [V(-.2115, .829, -.565), V(-.2125, .846, -.665)], [V(-.21, .807, -.57), V(-.211, .824, -.67)]], V(-1, 0, 0), { nu: 6, nv: 4, t: .002 }), 'matte', BLACK);

  // ---- Plásticos y asiento
  b.add(loft([[0, .985, .375, .045, .04], [0, 1.005, .32, .085, .062], [0, 1.012, .24, .102, .07], [0, 1.0, .11, .1, .066], [0, .96, -.06, .085, .055]], { n: 2.5, seg: 26, steps: 20 }), 'body'); // depósito
  b.add(bar(V(0, 1.075, .275), V(0, 1.1, .28), .031, .028, 18), 'metal', BLACK); b.add(ring(.031, .004, 1, 18, 6).rotateZ(Math.PI / 2).translate(0, 1.082, .276), 'metal', c.accent);
  b.add(tube([V(0, 1.1, .28), V(0, 1.14, .3), V(0, 1.13, .36), V(0, 1.08, .4)], .005, 12, 6), 'matte', BLACK); // respiradero
  b.add(loft([[0, 1.083, .2, .03, .01], [0, 1.066, .15, .058, .026], [0, 1.03, .05, .076, .042], [0, .985, -.1, .09, .052], [0, .96, -.28, .104, .055], [0, .962, -.48, .106, .05], [0, .985, -.66, .088, .036], [0, 1.0, -.77, .055, .016]], { n: 2.5, seg: 26, steps: 34 }), 'matte', 0x202227);
  for (let i = 0; i < 9; i++) { const z = -.1 - i * .055, t = Math.min(1, (z + .1) / -.18), y = .985 - .025 * t + (z < -.48 ? (-.48 - z) * .13 : 0); b.add(tube([-1, -.8, -.4, 0, .4, .8, 1].map(x => V(x * (.09 + .013 * t), y + (.053 + .001 * t) * Math.sqrt(1 - x * x * .92) + .0005, z - .012 * x * x)), .0028, 14, 5), 'matte', 0x2f3238); } // nervios antideslizantes
  for (const s of SIDES) {
    const cell = s > 0 ? x => x / 1024 : x => (832 - x) / 1024, top = s > 0 ? .995 : .495, low = s > 0 ? .505 : .005, X = r => r.map(([x, y, z]) => V(s * x, y, z)), out = V(s, 0, 0);
    // Aleta: nace sobre el depósito, se abre en un hombro, se hunde en un valle y vuelve a salir en el ala de abajo
    const fin = [
      [[.105, 1.045, .405], [.112, 1.072, .3], [.104, 1.066, .16], [.092, 1.034, .02], [.088, .996, -.12], [.088, .97, -.26]],
      [[.175, 1.012, .47], [.178, 1.03, .33], [.158, 1.024, .17], [.128, 1.002, .02], [.108, .974, -.12], [.101, .954, -.26]],
      [[.226, .952, .52], [.222, .956, .37], [.19, .956, .2], [.148, .95, .04], [.119, .942, -.11], [.107, .932, -.26]],
      [[.206, .888, .5], [.198, .88, .37], [.168, .89, .22], [.134, .902, .06], [.113, .912, -.1], [.105, .912, -.25]],
      [[.23, .815, .462], [.226, .79, .36], [.2, .805, .24], [.16, .845, .1], [.124, .879, -.07], [.108, .895, -.24]],
      [[.182, .75, .42], [.18, .702, .335], [.16, .728, .235], [.135, .795, .11], [.11, .853, -.05], [.1, .879, -.23]]];
    b.add(patch(fin.map(X), out, { nu: 34, nv: 30, t: .007, rect: [cell(3), top, cell(509), low] }), 'decal');
    // Ribete negro del canto delantero y toma de aire hacia el radiador
    b.add(tube(X(fin.map(q => q[0])), .0055, 24, 7), 'matte', BLACK);
    b.add(patch([X([[.2, .95, .49], [.165, .945, .4], [.145, .94, .36]]), X([[.186, .87, .47], [.162, .86, .39], [.145, .85, .36]]), X([[.192, .79, .43], [.165, .775, .37], [.148, .77, .345]])], V(0, 0, 1), { nu: 8, nv: 10, t: .004 }), 'matte', BLACK);
    for (const [x, y, z] of [[.196, .925, .28], [.114, .922, -.17]]) b.add(bar(V(s * (x - .012), y, z), V(s * (x + .003), y, z), .009, .008, 12), 'metal', STEEL);
    // Lateral bajo el asiento, abombado; el derecho deja sitio al silenciador
    const fit = q => q.map(([x, y, z]) => [s < 0 && z < -.3 ? Math.min(x, .113) : x, y, z]);
    b.add(patch([
      [[.1, .955, -.2], [.107, .958, -.36], [.106, .962, -.54], [.094, .97, -.72], [.074, .98, -.88]],
      [[.127, .924, -.2], [.142, .926, -.36], [.141, .934, -.54], [.124, .948, -.71], [.096, .964, -.87]],
      [[.133, .862, -.215], [.153, .857, -.37], [.15, .872, -.54], [.129, .902, -.7], [.1, .936, -.84]],
      [[.122, .792, -.24], [.137, .777, -.38], [.135, .802, -.53], [.117, .852, -.68], [.092, .906, -.81]],
      [[.094, .737, -.28], [.102, .703, -.39], [.1, .742, -.52], [.09, .812, -.66], [.076, .886, -.78]]].map(q => X(fit(q))), out, { nu: 26, nv: 20, t: .007, rect: [cell(515), top, cell(829), low] }), 'decal');
  }
  // Guardabarros trasero, con la misma sección curva que el delantero
  const RP = [[-.46, -.56, -.67, -.79, -.9, -1.0, -1.08, -1.125], [.94, .96, .983, 1.006, 1.026, 1.04, 1.046, 1.045], [.108, .12, .126, .122, .11, .09, .062, .028], [.062, .074, .074, .064, .05, .036, .022, .008], [.004, .008, .012, .014, .013, .01, .005, 0]];
  b.add(patch(strip(0, 1, SECTION, 0, 30, RP), UP, { nu: 30, nv: 26, t: .007 }), 'body');
  b.add(loft([[0, .955, -.94, .035, .012], [0, .965, -1.0, .035, .014], [0, .972, -1.05, .024, .008]], { n: 4, seg: 14 }), 'matte', BLACK);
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
    // Carcasa de una pieza: cúpula arriba y, por debajo de los ojos, mentonera que se adelanta. a = ángulo desde el frente, t = altura (-1 a 1)
    const S = (a, t, up = 0) => {
      const c = Math.cos(a), front = Math.max(0, c), side = Math.sin(a), e = t * Math.PI / 2, low = Math.min(0, t);
      const chin = front ** 1.7 * smoothstep(-.12, -.52, t) * .082, crest = .006 * Math.exp(-(((t - .34 + .12 * Math.abs(a) / Math.PI) / .07) ** 2)) * smoothstep(1, 1.5, Math.abs(a));
      const R = (t > 0 ? Math.cos(e) : 1 - .16 * low * low * (1 - front * .5)) + (crest + up) / .14;
      return V(side * .126 * R * (1 - chin * 1.1), t > 0 ? .147 * Math.sin(e) + up * Math.sin(e) : t * (.128 - .026 * Math.max(0, -c) ** 2 - .012 * front) , c * (c > 0 ? .147 : .16) * R + chin * (1 - .1 * low * low));
    };
    const A = 1.12, hi = a => .3 - .05 * Math.min(1, Math.abs(a) / A) ** 2, lo = a => -.36 + .14 * Math.min(1, Math.abs(a) / A) ** 2, NA = 18, NB = 30, NT = 14, NE = 6, NL = 12;
    const ang = i => i <= NA ? -A + 2 * A * i / NA : A + (2 * Math.PI - 2 * A) * (i - NA) / NB, wrapA = a => a > Math.PI ? a - 2 * Math.PI : a;
    const tee = (a, j) => { const w = wrapA(a), h = hi(w), l = lo(w); return j <= NT ? .9999 + (h - .9999) * j / NT : j <= NT + NE ? h + (l - h) * (j - NT) / NE : l + (-1 - l) * (j - NT - NE) / NL; };
    k.add(sheet((i, j) => { const a = ang(i), t = tee(a, j); return { p: S(a, t), uv: [(a + Math.PI) / (2 * Math.PI), 1 - (1 - t) * .4] }; }, NA + NB, NT + NE + NL, (x, y, z) => [x, y, z], { skip: (i, j) => i < NA && j >= NT && j < NT + NE, t: .012, uvIn: [.5, .21] }), 'helmet');
    // Gomas del hueco de los ojos y del borde inferior
    const rim = []; for (let i = 0; i <= 12; i++) { const a = -A + 2 * A * i / 12; rim.push(S(a, hi(a))); } for (let i = 1; i < 4; i++) rim.push(S(A, hi(A) + (lo(A) - hi(A)) * i / 4)); for (let i = 12; i >= 0; i--) { const a = -A + 2 * A * i / 12; rim.push(S(a, lo(a))); } for (let i = 3; i > 0; i--) rim.push(S(-A, hi(A) + (lo(A) - hi(A)) * i / 4));
    const loop = (pts, r, n) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true, 'centripetal'), n, r, 7, true);
    k.add(loop(rim, .0048, 80), 'matte', BLACK); k.add(loop(Array.from({ length: 24 }, (_, i) => S(i / 24 * 2 * Math.PI, -1)), .006, 60), 'matte', BLACK);
    k.add(ball(.108, .118, .112, 20, 14), 'matte', 0x0c0d0f); // interior
    // Gafas: marco, cristal de espejo y cinta por fuera del casco
    const G = (a, y, r = 0) => V(Math.sin(a) * (.108 + r), y * (1 - .1 * Math.abs(a)) + .004, .012 + Math.cos(a) * (.119 + r)), gy = (a, q) => (q - .5) * .082 - (1 - q) * .012 * Math.exp(-((a / .16) ** 2)) * -1.6;
    k.add(sheet((i, j) => ({ p: G(-1 + 2 * i / 24, gy(-1 + 2 * i / 24, j / 6), .004 * Math.sin(Math.PI * j / 6)) }), 24, 6, (x, y, z) => [x, 0, z]), 'lens');
    const fr = []; for (let i = 0; i <= 14; i++) fr.push(G(-1.02 + 2.04 * i / 14, gy(-1.02 + 2.04 * i / 14, 1.04), .002)); for (let i = 14; i >= 0; i--) fr.push(G(-1.02 + 2.04 * i / 14, gy(-1.02 + 2.04 * i / 14, -.04), .002)); k.add(loop(fr, .0085, 80), 'matte', WHITE);
    k.add(sheet((i, j) => ({ p: S(A - .06 + (2 * Math.PI - 2 * A + .12) * i / 36, .17 - .25 * j / 4, .004) }), 36, 4, (x, y, z) => [x, 0, z]), 'matte', BLACK); k.add(sheet((i, j) => ({ p: S(A - .06 + (2 * Math.PI - 2 * A + .12) * i / 36, .1 - .11 * j / 2, .0055) }), 36, 2, (x, y, z) => [x, 0, z]), 'matte', WHITE);
    // Entradas de aire de la mentonera
    const vent = (a0, a1, t0, t1) => sheet((i, j) => { const u = i / 10, q = j / 4, w = Math.sin(Math.PI * Math.min(1, Math.max(0, .12 + u * .76))) ** .5; return { p: S(a0 + (a1 - a0) * u, (t0 + t1) / 2 + (t1 - t0) * (q - .5) * w, .0025) }; }, 10, 4, (x, y, z) => [x, 0, z]);
    k.add(vent(-.27, .27, -.56, -.82), 'matte', BLACK); for (const x of [-.03, -.01, .01, .03]) { const p = S(x * 4, -.69, .004); k.add(block(.004, .03, .006).translate(p.x, p.y, p.z), 'metal', STEEL); }
    for (const s of SIDES) { k.add(vent(s * .5, s * .86, -.5, -.64), 'matte', BLACK); k.add(vent(s * .52, s * .8, -.7, -.8), 'matte', BLACK); }
    // Visera: nace en la frente, sube y se dobla por los lados
    const cols = [-1, -.86, -.6, -.3, 0, .3, .6, .86, 1].map(u => { const q = u * u, d = Math.abs(u) > .9 ? .012 : 0, a = S(u * 1.28, .62 - .27 * q, .006), rib = Math.abs(u) === .3 ? .003 : 0; return [a, V(u * .108, .146 - .034 * q - d + rib, .16 - .03 * q), V(u * .1, .152 - .034 * q - d + rib, .225 - .025 * q), V(u * .082, .138 - .026 * q - d * .6, .288 - .035 * q)]; });
    k.add(patch(cols[0].map((_, i) => cols.map(c => c[i])), UP, { nu: 24, nv: 14, t: .005, rect: [.25, .195, .75, .005] }), 'helmet');
    for (const s of SIDES) { const p = S(s * 1.32, .33, .008), q = S(s * 1.32, .33, .015); k.add(bar(p, q, .011, .009, 12), 'metal', STEEL); }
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
    M.body.color.set(look.body.color); lid.draw(look.helmet.color, c.accent); M.suit.color.set(look.suit.color); M.jersey.color.set(look.suit.extra);
    decals.draw({ ...c, body: look.body.color, jersey: look.suit.extra, suit2: look.suit.color });
  };
  return { bike, rider, pose, dress, mud(k) { uniforms.uMud.value = k; }, spin(a) { front.g.rotation.x += a; back.rotation.x += a; } };
}
