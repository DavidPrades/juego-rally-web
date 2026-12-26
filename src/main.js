import * as THREE from 'three';
import { PISTAS, bySlug, buildTrack } from './track.js?v=17';
import { Bike, DT, G, wrap } from './physics.js?v=17';
import { makeWorld, makeDust } from './world.js?v=17';
import { makeRig } from './bikemodel.js?v=17';
import { makeAudio } from './audio.js?v=17';
import { pilot } from './pilot.js?v=17';
import { makeHints } from './hints.js?v=17';
import { makeRivals, sample, RATE } from './rivals.js?v=17';
import { makeStyle } from './score.js?v=17';
import { PARTS, unlocked, needText, chosen } from './garage.js?v=17';

const $ = id => document.getElementById(id), params = new URLSearchParams(location.search);
const auto = params.has('auto');
// La pista va en la dirección (?pista=…): al cambiarla se recarga, porque el mundo se construye una vez
const pista = bySlug(params.get('pista'));
const track = buildTrack(pista), rivals = makeRivals(track), bike = new Bike(track), audio = makeAudio();
const hints = makeHints($('hint'), $('touch'), !auto);
const fmt = t => `${t / 60 | 0}:${(t % 60).toFixed(2).padStart(5, '0')}`;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- Escena
const renderer = new THREE.WebGLRenderer({ canvas: $('cv'), antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(62, 1, .1, 1200);
const world = makeWorld(scene, track), dust = makeDust(scene), sparks = makeDust(scene, true);
// Reflejos: una foto del paisaje desde la salida, para que brillen la pintura y el metal
const pmrem = new THREE.PMREMGenerator(renderer), env = pmrem.fromScene(scene, .03, .1, 1200, { size: 128, position: new THREE.Vector3(bike.x, bike.y + 1.5, bike.z) }).texture; pmrem.dispose();
const rig = makeRig({}, false, env, world.theme.dirt, world.theme.night ? 2.2 : 1), ghostRig = makeRig({}, true);
const ghostMats = new Set(); for (const g of [ghostRig.bike, ghostRig.rider]) g.traverse(o => { if (o.material) { o.material.opacity = .32; ghostMats.add(o.material); } });
scene.add(rig.bike, rig.rider, ghostRig.bike, ghostRig.rider);
for (const g of [rig.bike, rig.rider, ghostRig.bike, ghostRig.rider]) g.rotation.order = 'YXZ';
let ratio = Math.min(devicePixelRatio, 2);
const resize = () => { renderer.setPixelRatio(ratio); renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
addEventListener('resize', resize); resize();

// ---- Récord y fantasma
const keyOf = p => `mx-${p.id}-v${p.v}`, KEY = keyOf(pista);
const load = (k, none = null) => { try { return JSON.parse(localStorage.getItem(k)) ?? none; } catch { return none; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin espacio */ } };
let best = load(KEY), bestStyle = load(KEY + '-estilo', 0);
const style = makeStyle();
// Medalla de cada pista (0-3), para el menú y el garaje
const medals = load('mx-medallas', {}), MEDAL = ['', 'Bronce', 'Plata', 'Oro'];
const levelOf = t => rivals.filter(r => t <= r.time).length;
function award(t) { const l = levelOf(t); if (l > (medals[pista.id] || 0)) { medals[pista.id] = l; save('mx-medallas', medals); } }
if (best) award(best.time);
// Garaje
const choice = load('mx-garaje', {});
const dress = () => rig.dress(chosen(choice, medals));
dress();
let rec = [];
// Persigues la siguiente medalla; con el oro ganado, tu propio récord
const nextRival = () => rivals.find(r => !best || best.time > r.time) || { name: 'Tu récord', color: 0xbdf6ff, time: best.time, ghost: best.ghost, own: true };
let rival = nextRival();

// ---- Controles
const keys = {}, touch = {}, held = new Map();
const map = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ShiftLeft: 'up', Space: 'up', ArrowDown: 'down', KeyS: 'down' };
addEventListener('keydown', e => {
  const k = map[e.code];
  if (state !== 'menu' && k) { keys[e.code] = true; e.preventDefault(); }
  if (e.repeat) return;
  if (e.code === 'KeyR' && state !== 'menu') play();
  else if (e.code === 'Escape' || e.code === 'KeyP') state === 'paused' ? resume() : pause();
  else if (e.code === 'Enter' && document.activeElement?.tagName !== 'BUTTON') { if (state === 'paused') resume(); else if (state === 'menu' || state === 'end') play(); }
});
addEventListener('keyup', e => { keys[e.code] = false; });
const release = () => { for (const k in keys) keys[k] = false; held.clear(); syncTouch(); };
addEventListener('blur', () => { release(); pause(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
addEventListener('pointerdown', e => { if (e.pointerType === 'touch') document.body.classList.add('touch'); });
function syncTouch() { for (const b of $('touch').children) { const k = b.dataset.k; touch[k] = [...held.values()].includes(k); b.classList.toggle('on', touch[k]); } }
const hit = e => document.elementFromPoint(e.clientX, e.clientY)?.closest('#touch button')?.dataset.k;
// El dedo puede deslizarse de un botón a otro sin levantarse
$('touch').addEventListener('pointerdown', e => { e.preventDefault(); const b = e.target.closest('button'); if (!b) return; if (b.hasPointerCapture(e.pointerId)) b.releasePointerCapture(e.pointerId); held.set(e.pointerId, b.dataset.k); syncTouch(); });
addEventListener('pointermove', e => { if (held.has(e.pointerId)) { const k = hit(e); if (k && k !== held.get(e.pointerId)) { held.set(e.pointerId, k); syncTouch(); } } });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (held.delete(e.pointerId)) syncTouch(); });
addEventListener('contextmenu', e => e.preventDefault());
const input = () => {
  if (auto) return pilot(bike, { turbo: true, flip: params.get('auto') === 'flip' });
  const on = n => touch[n] || Object.keys(map).some(c => map[c] === n && keys[c]);
  return { steer: (on('right') ? 1 : 0) - (on('left') ? 1 : 0), up: on('up'), down: on('down') };
};

// ---- Flujo
let state = 'menu', time = 0, wait = 0, acc = 0, gapT = 0, wreck = null, shake = 0, clock = 0;
const show = id => { for (const s of ['home', 'garage', 'paused', 'end']) $(s).hidden = s !== id; $('menu').hidden = !id; $('hud').hidden = !!id && id !== 'paused'; };
const say = (text, small = '', cls = '') => { const m = $('msg'); m.className = ''; m.textContent = text; if (small) { const s = document.createElement('small'); s.textContent = small; m.append(s); } void m.offsetWidth; m.className = 'on ' + cls; };
const pts = n => n.toLocaleString('es-ES');
function picker() {
  $('tracks').replaceChildren(...PISTAS.map(p => {
    const b = document.createElement('button'), name = document.createElement('b'), info = document.createElement('small');
    const r = p === pista ? best : load(keyOf(p));
    name.textContent = p.name; info.textContent = r ? `${fmt(r.time)}${medals[p.id] ? ' · ' + MEDAL[medals[p.id]] : ''}` : 'Sin tiempo';
    b.dataset.pista = p.slug; b.setAttribute('aria-pressed', p === pista); b.append(name, info); return b;
  }));
}
function garage() {
  $('parts').replaceChildren(...PARTS.map(part => {
    const row = document.createElement('fieldset'), title = document.createElement('legend'), now = chosen(choice, medals)[part.key];
    title.textContent = part.label; row.append(title);
    for (const o of part.opts) {
      const b = document.createElement('button'), dot = document.createElement('i'), text = document.createElement('small'), open = unlocked(o, medals);
      dot.style.background = `#${o.color.toString(16).padStart(6, '0')}`; if (o.extra) dot.style.borderColor = `#${o.extra.toString(16).padStart(6, '0')}`;
      text.textContent = open ? o.name : needText(o.need, PISTAS.length);
      b.className = open ? '' : 'locked'; b.disabled = !open; b.setAttribute('aria-pressed', o === now); b.append(dot, text);
      b.addEventListener('click', e => { e.stopPropagation(); choice[part.key] = o.id; save('mx-garaje', choice); dress(); garage(); });
      row.append(b);
    }
    return row;
  }));
}
function home() { state = 'menu'; bike.reset(); bike.events.length = 0; time = 0; wreck = null; hints.clear(); $('msg').className = ''; $('split').className = ''; snapCam(); bestText(); show('home'); }
function goTo(slug) { if (slug === pista.slug) return; params.set('pista', slug); location.search = params; }
const bestText = () => { $('best').textContent = best ? `Tu mejor tiempo: ${fmt(best.time)}${bestStyle ? ` · estilo ${pts(bestStyle)}` : ''}` : 'Aún no tienes tiempo'; picker();
  $('rival').textContent = nextRival().own ? 'Rival: tu propio récord' : `Rival: ${nextRival().name.toLowerCase()}, ${fmt(nextRival().time)}`; $('snd').textContent = audio.on ? 'Quitar sonido' : 'Activar sonido'; $('tips').textContent = hints.on ? 'Quitar avisos' : 'Activar avisos'; };
function play() {
  audio.start(); bike.reset(); bike.events.length = 0; time = 0; acc = 0; gapT = 0; rec = []; wreck = null; style.reset(); wait = .9; state = 'ready';
  $('split').className = ''; hints.clear(); show(null); snapCam(); rival = nextRival(); for (const m of ghostMats) m.color.set(rival.color);
  say('PREPARADOS', rival.own ? 'Contra tu récord' : `Contra el ${rival.name.toLowerCase()}`.replace('el plata', 'la plata')); audio.beep(330); audio.beep(330, .12, .25, .45); document.activeElement?.blur();
}
function pause() { if (state === 'run' || state === 'ready') { pause.from = state; state = 'paused'; show('paused'); } }
function resume() { if (state === 'paused') { state = pause.from; audio.start(); show(null); document.activeElement?.blur(); } }
function finish() {
  state = 'end'; hints.clear(); const prev = best?.time, record = !prev || time < prev, m = [...rivals].reverse().find(r => time <= r.time);
  if (record && !auto) { best = { time, ghost: rec }; save(KEY, best); }
  if (!auto) award(time);
  const styleRecord = style.total > bestStyle;
  if (styleRecord && !auto) { bestStyle = style.total; save(KEY + '-estilo', bestStyle); }
  $('style').textContent = `Estilo: ${pts(style.total)} puntos` + (styleRecord ? ' · ¡récord de estilo!' : bestStyle ? ` · récord ${pts(bestStyle)}` : '');
  const next = nextRival();
  $('final').textContent = fmt(time);
  $('medal').textContent = m ? `Medalla de ${m.name.toLowerCase()}` : 'Sin medalla';
  $('diff').textContent = !prev ? 'Primer tiempo registrado' : record ? `Nuevo récord, ${(prev - time).toFixed(2)} s menos` : `A ${(time - prev).toFixed(2)} s de tu récord`;
  $('diff').className = record ? 'fast' : 'slow';
  const pl = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  $('stats').textContent = [pl(bike.clean, 'salto clavado', 'saltos clavados'), pl(bike.flips, 'mortal', 'mortales'), pl(bike.crashes, 'caída', 'caídas')].join(' · ');
  $('goal').textContent = next.own ? 'Tienes el oro. Ahora, contra tu récord.' : `Siguiente rival: ${next.name.toLowerCase()}, ${fmt(next.time)}`;
  bestText(); show('end'); audio.beep(520, .15); audio.beep(780, .3, .25, .14);
}
$('menu').addEventListener('click', e => { const p = e.target.closest('[data-pista]')?.dataset.pista; if (p) goTo(p); const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'play') play(); if (a === 'home') home(); if (a === 'garage') { garage(); show('garage'); } if (a === 'resume') resume(); if (a === 'tips') { hints.toggle(); bestText(); } if (a === 'sound') { audio.start(); audio.toggle(); bestText(); } });
$('pause').addEventListener('click', pause);

const buzz = p => { if (!auto) navigator.vibrate?.(p); };
function events() {
  for (const e of bike.events.splice(0)) {
    hints.event(e);
    if (e.type === 'land') {
      audio.land(e.q, e.imp); shake = Math.min(.5, e.imp * .022);
      for (let i = 0; i < 8 + e.imp; i++) puff(1.4, 3.5);
      const got = style.land(e), trick = got ? `${got.name} +${got.pts}${got.repeated ? ' (repetido)' : ''}` : '';
      if (e.q === 'perfect') { say('¡CLAVADO!', trick || (e.airT > 1.4 ? `${e.airT.toFixed(1)} s en el aire` : ''), 'fast'); buzz(25); }
      else if (e.q === 'rough') say('Uf…', trick || 'Alinea la moto con el suelo', 'slow'); else if (trick) say(trick);
    } else if (e.type === 'drift') { say(['¡DERRAPE!', '¡DERRAPAZO!', '¡BRUTAL!'][e.tier - 1], '+ turbo', 'fast'); audio.beep(440 + e.tier * 180, .14, .2); shake = .12 * e.tier; buzz(15 * e.tier);
    } else if (e.type === 'tier') { audio.beep(380 + e.tier * 160, .06, .12);
    } else if (e.type === 'wall') { audio.land('good', e.v); shake = Math.min(.4, e.v * .03); for (let i = 0; i < 6; i++) puff(2, 3);
    } else if (e.type === 'crash') {
      audio.crash(); shake = .7; buzz([60, 40, 90]); say('¡AL SUELO!', '', 'slow');
      const p = new THREE.Vector3(bike.x, bike.y + .3, bike.z);
      wreck = { bp: p.clone(), rp: p.clone(), bv: new THREE.Vector3(e.vx * .55, 4, e.vz * .55), rv: new THREE.Vector3(e.vx * .8, 7, e.vz * .8), bw: 7, rw: 10 };
      for (let i = 0; i < 40; i++) puff(3, 6);
    } else if (e.type === 'respawn') { wreck = null; snapCam(); }
  }
}
// Diferencia con el rival en este mismo punto de la pista
function showGap() {
  const g = rival.ghost, i = g.findIndex(p => p[6] >= bike.s), el = $('split'); if (i < 1 || time < 1) { el.className = ''; return; }
  const d = time - (i - 1 + (bike.s - g[i - 1][6]) / (g[i][6] - g[i - 1][6] || 1)) / RATE;
  el.textContent = `${rival.name} ${d < 0 ? '−' : '+'}${Math.abs(d).toFixed(2)}`; el.className = 'on ' + (d < 0 ? 'fast' : 'slow');
}
function puff(spread, up) {
  const r = () => Math.random() - .5, clod = Math.random() < .45, th = world.theme, soil = bike.soil?.kind;
  const color = soil === 'mud' ? th.mud : soil === 'sand' ? th.sand : clod ? th.clod : th.dust;
  dust.emit(bike.x + r() * 1.2 - Math.sin(bike.yaw) * .7, bike.y + .15, bike.z + r() * 1.2 - Math.cos(bike.yaw) * .7, bike.vx * .25 + r() * spread * 3, Math.random() * up, bike.vz * .25 + r() * spread * 3, clod ? .05 + Math.random() * .09 : .12 + Math.random() * .26, clod ? .9 : .35 + Math.random() * .4, clod, color);
}

// ---- Bucle
let last = 0, slow = 0, frames = 0, dustT = 0, sparkT = 0;
const frame = now => { requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || 0); 
  // Baja la resolución si el dispositivo no llega
  if (state === 'run' && now - last < 200) { slow += now - last; if (++frames === 90) { if (slow / 90 > 21 && ratio > .8) { ratio = Math.max(.8, ratio * .8); resize(); } slow = frames = 0; } }
  last = now; tick(dt); };
function tick(dt) {
  if (state !== 'paused') {
    clock += dt;
    if (state === 'ready' && (wait -= dt) <= 0) { state = 'run'; say('¡YA!'); audio.beep(660, .3); }
    if (state === 'run' || state === 'end') {
      acc += dt;
      while (acc >= DT) {
        acc -= DT;
        if (state === 'run') {
          bike.step(input()); time += DT;
          if (rec.length <= time * RATE) rec.push(sample(bike));
          if ((gapT -= DT) <= 0) { gapT = .2; showGap(); }
          if (bike.s >= track.finish) finish();
        } else if (bike.s < track.L - 8) bike.step({ steer: 0, up: false, down: bike.speed > 5 }); // rueda tras la meta
      }
      events();
    }
    draw(dt);
  }
  audio.engine(bike, state === 'run' || state === 'ready', dt);
  renderer.render(scene, cam);
}

const P = new THREE.Vector3(), look = new THREE.Vector3(), want = new THREE.Vector3(); let camRoll = 0, camYaw = 0, side = 0, poseLean = 0, crouch = .3, fov = 62, pred = null;
// Líneas de velocidad, solo cuando vas rápido
const SN = 70, sPos = new Float32Array(SN * 6), sd = Array.from({ length: SN }, () => ({ a: Math.random() * 7, r: 2.2 + Math.random() * 4, z: -Math.random() * 34 }));
const sGeo = new THREE.BufferGeometry(); sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
const sMat = new THREE.LineBasicMaterial({ color: 0xfff3df, transparent: true, opacity: 0, fog: false, depthWrite: false }), sLines = new THREE.LineSegments(sGeo, sMat);
sLines.frustumCulled = false; cam.add(sLines); scene.add(cam);
function streaks(dt, v) {
  sMat.opacity += (Math.min(.5, Math.max(0, (v - 25) / 26)) - sMat.opacity) * (1 - Math.exp(-6 * dt)); sLines.visible = sMat.opacity > .01; if (!sLines.visible) return;
  sd.forEach((p, i) => { p.z += v * 1.6 * dt; if (p.z > -1) { p.z = -34; p.a = Math.random() * 7; } const x = Math.cos(p.a) * p.r, y = Math.sin(p.a) * p.r; sPos.set([x, y, p.z, x, y, p.z - v * .07], i * 6); });
  sGeo.attributes.position.needsUpdate = true;
}
// En el menú, arrastrar con el ratón o el dedo gira la vista alrededor de la moto; al soltar sigue un poco por inercia
const spin = { a: 0, h: .13, va: 0, sway: 1, id: null, x: 0, y: 0, t: 0 }, spinEl = $('spin');
if (load('mx-gira')) spinEl.classList.add('known');
spinEl.addEventListener('pointerdown', e => { if (state !== 'menu' || spin.id !== null || e.button) return; spin.id = e.pointerId; spin.x = e.clientX; spin.y = e.clientY; spin.t = e.timeStamp; spin.va = 0; spinEl.setPointerCapture(e.pointerId); });
spinEl.addEventListener('pointermove', e => {
  if (e.pointerId !== spin.id) return;
  const da = -(e.clientX - spin.x) * .009, gap = Math.max(1, e.timeStamp - spin.t) / 1000;
  spin.a += da; spin.h = Math.min(1, Math.max(-.1, spin.h + (e.clientY - spin.y) * .006)); spin.va += (Math.max(-6, Math.min(6, da / gap)) - spin.va) * .4;
  spin.x = e.clientX; spin.y = e.clientY; spin.t = e.timeStamp;
  if (!spinEl.classList.contains('known')) { spinEl.classList.add('known'); save('mx-gira', 1); }
});
for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) spinEl.addEventListener(n, e => { if (e.pointerId !== spin.id) return; spin.id = null; if (calm || e.timeStamp - spin.t > 80) spin.va = 0; });
function orbit(dt) {
  if (spin.id === null) { spin.a += spin.va * dt; spin.va *= Math.exp(-3 * dt); }
  spin.sway += ((spin.id === null && !calm ? 1 : 0) - spin.sway) * (1 - Math.exp(-(spin.id === null ? 1 : 8) * dt));
}
function snapCam() { camYaw = bike.yaw; side = 0; cam.position.set(bike.x - Math.sin(camYaw) * 7, bike.y + 3.2, bike.z - Math.cos(camYaw) * 7); }
function draw(dt) {
  const b = bike, moving = state === 'run' || state === 'end', e = moving && !b.down ? acc : 0, ease = k => 1 - Math.exp(-k * dt);
  P.set(b.x + b.vx * e, b.y + b.vy * e, b.z + b.vz * e);
  const air = !b.grounded && !b.down;
  if (wreck) {
    const w = wreck; for (const [p, v, k] of [[w.bp, w.bv, .3], [w.rp, w.rv, .2]]) { v.y -= G * dt; p.addScaledVector(v, dt); const h = track.ground(p.x, p.z, null) + k; if (p.y < h) { p.y = h; v.y = Math.abs(v.y) * .35; v.x *= .75; v.z *= .75; w.rw *= .8; w.bw *= .75; } }
    rig.bike.position.copy(w.bp); rig.bike.rotation.x += w.bw * dt; rig.bike.rotation.z += w.bw * .6 * dt;
    rig.rider.position.copy(w.rp); rig.rider.rotation.x += w.rw * dt; rig.rider.rotation.y += w.rw * .3 * dt; P.copy(w.rp);
  } else {
    const boostUp = b.boosting ? .13 : 0;
    rig.bike.position.copy(P); rig.bike.rotation.set(-(b.pitch + b.pitchVel * (air ? e : 0) + boostUp), b.yaw + b.whip * .9 - b.slip * (b.dir ? .075 : .035), b.lean + b.whip * .6);
    rig.rider.position.copy(rig.bike.position); rig.rider.rotation.copy(rig.bike.rotation);
    const lt = air ? Math.max(-1, Math.min(1, b.pitchVel * .28)) : b.braking ? .8 : b.boosting ? -.7 : 0;
    poseLean += (lt - poseLean) * ease(10); crouch += ((air ? .1 : Math.min(1, .3 + shake * 2 + Math.abs(b.lean) * .5)) - crouch) * ease(11);
    rig.pose(poseLean, crouch, b.steer, b.lean); rig.spin(b.speed * dt / .375);
  }
  rig.mud(state === 'menu' ? .42 : .4 + .75 * Math.min(1, b.s / track.finish)); // se va manchando durante la carrera
  // Polvo al rodar
  dustT += dt; if (moving && b.grounded && !b.down && b.speed > 5) { const gap = b.braking || Math.abs(b.slip) > 2.5 || b.boosting ? .012 : .035; while (dustT > gap) { dustT -= gap; puff(.5, 2.2); if (b.boosting) dust.emit(b.x - Math.sin(b.yaw), b.y + .8, b.z - Math.cos(b.yaw), b.vx * .6, .5, b.vz * .6, .16, .22, false, 0xff8a2a); } } else dustT = 0;
  // Chispas del derrape: el color dice el nivel
  if (moving && b.tier && (sparkT += dt) > .012) { sparkT = 0; const r = () => Math.random() - .5, bx = Math.sin(b.yaw), bz = Math.cos(b.yaw); for (const side of [-1, 1]) sparks.emit(b.x - bx * .8 + bz * side * .35, b.y + .25, b.z - bz * .8 - bx * side * .35, b.vx * .85 + bz * side * 4 + r() * 3, 2 + Math.random() * 3, b.vz * .85 - bx * side * 4 + r() * 3, .13 + b.tier * .03, .3, true, [0x2fd0ff, 0xffa000, 0xff2f92][b.tier - 1]); }
  dust.update(dt); sparks.update(dt);

  // Fantasma
  const g = rival.ghost, gi = time * RATE, i = gi | 0, on = state === 'run' && i < g.length - 1; let vis = false;
  if (on) { const a = g[i], c = g[i + 1], f = gi - i, m = k => a[k] + (c[k] - a[k]) * f, r = k => a[k] + wrap(c[k] - a[k]) * f; ghostRig.bike.position.set(m(0), m(1), m(2)); ghostRig.bike.rotation.set(-r(4), r(3), r(5)); ghostRig.rider.position.copy(ghostRig.bike.position); ghostRig.rider.rotation.copy(ghostRig.bike.rotation); vis = ghostRig.bike.position.distanceTo(P) > 1.5; }
  ghostRig.bike.visible = ghostRig.rider.visible = vis;

  // Cámara
  shake *= Math.exp(-7 * dt);
  const portrait = innerWidth < innerHeight, sp = b.speed;
  if (state === 'menu') { orbit(dt); const a = b.yaw + .85 + spin.a + Math.sin(clock * .25) * .25 * spin.sway, r = 4.64 * Math.cos(spin.h); cam.position.set(P.x + Math.sin(a) * r, P.y + .9 + 4.64 * Math.sin(spin.h), P.z + Math.cos(a) * r); cam.position.y = Math.max(cam.position.y, track.ground(cam.position.x, cam.position.z, null) + .35); look.set(P.x, P.y + (portrait ? .1 : .9), P.z); if (!portrait) { look.x += Math.cos(a) * -1.5; look.z += Math.sin(a) * 1.5; } fov = portrait ? 74 : 50; }
  else {
    if (!b.down && sp > 2) camYaw += wrap(Math.atan2(b.vx, b.vz) - camYaw) * ease(air ? 3 : 6);
    pred = air ? b.predict() : null; if (state === 'run') hints.update(b, pred, dt); const big = air && pred && b.airT + pred.t > 1;
    side += ((big && !calm ? .5 : 0) - side) * ease(big ? 3.2 : 4);
    const a = camYaw + side, dist = (portrait ? 6.2 : 4.6) + sp * .03 + (b.boosting ? .7 : 0) + side * 2;
    want.set(P.x - Math.sin(a) * dist, P.y + 2.15 + side * .6, P.z - Math.cos(a) * dist);
    const floor = track.ground(want.x, want.z, null) + 1.1; if (want.y < floor) want.y = floor;
    cam.position.x += (want.x - cam.position.x) * ease(16); cam.position.z += (want.z - cam.position.z) * ease(16); cam.position.y += (want.y - cam.position.y) * ease(9);
    look.set(P.x + Math.sin(camYaw) * 3.5 * (1 - side), P.y + 1.3, P.z + Math.cos(camYaw) * 3.5 * (1 - side));
    fov += ((portrait ? 72 : 57) + sp * (calm ? .2 : .55) + (b.boosting && !calm ? 11 : 0) - fov) * ease(5);
  }
  // En vertical el menú ocupa la parte de abajo: se desplaza la imagen para que la moto quede en el hueco de arriba
  const panel = state === 'menu' && portrait ? $($('garage').hidden ? 'home' : 'garage') : null;
  if (panel) cam.setViewOffset(innerWidth, innerHeight, 0, Math.max(0, innerHeight * .37 - Math.max(200, panel.offsetTop) / 2), innerWidth, innerHeight); else cam.clearViewOffset();
  cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(look);
  camRoll += ((b.grounded && !b.down && state === 'run' && !calm ? -b.lean * .16 : 0) - camRoll) * ease(6); cam.rotateZ(camRoll);
  streaks(dt, state === 'run' && !b.down && !calm ? sp : 0);
  if (!calm) { cam.position.y += (Math.random() - .5) * shake * .5; cam.rotateZ((Math.random() - .5) * shake * .05); }
  world.update(P, clock, b.yaw, state === 'menu');

  // Marcador
  $('time').textContent = fmt(time); $('spd').firstChild.textContent = Math.round(sp * 3.6);
  $('flow').textContent = b.flow ? `RITMO ×${b.flow}` : ''; $('turbo').classList.toggle('charge', b.drift > .1);
  $('turbo').firstElementChild.style.transform = `scaleX(${b.turbo})`; $('turbo').classList.toggle('full', b.turbo > .97);
  $('prog').firstElementChild.style.transform = `scaleX(${Math.min(1, Math.max(0, (b.s - track.start) / (track.finish - track.start)))})`;
  const ga = $('gauge'), gOn = air && pred && b.airT > .1 && b.airT + pred.t > .6; ga.classList.toggle('on', !!gOn);
  if (gOn) { const deg = -180 / Math.PI; $('gT').setAttribute('transform', `rotate(${pred.pitch * deg})`); $('gB').setAttribute('transform', `rotate(${b.pitch * deg})`); ga.classList.toggle('ok', Math.abs(wrap(b.pitch - pred.pitch)) < .2); }
}
document.querySelector('#home h1').textContent = pista.name; document.querySelector('#home .sub').textContent = pista.sub;
bestText(); show('home');
// La versión la pone publicar.sh. Si la web ya tiene otra, se recarga sola (una vez) para no quedarse con la copia guardada
const version = new URL(import.meta.url).searchParams.get('v');
$('ver').textContent = version ? `Versión ${version}` : 'Versión local';
if (version) fetch('index.html', { cache: 'reload' }).then(r => r.text()).then(html => {
  const last = html.match(/main\.js\?v=(\w+)/)?.[1];
  if (last && last !== version && state === 'menu' && sessionStorage.getItem('mx-version') !== last) { sessionStorage.setItem('mx-version', last); location.reload(); }
}).catch(() => { /* sin conexión: se juega con la que hay */ });
if (params.has('debug')) window.mx = { bike, tick, play, renderer, get state() { return state; }, get time() { return time; } };
if (auto) play();
requestAnimationFrame(frame);
