// Avisos en carrera: cada uno sale cuando toca y deja de salir cuando ya dominas ese movimiento.
const KEY = 'mx-avisos', GOAL = { drift: 1, land: 2, turbo: 1, flip: 1 };
export function makeHints(el, touchPad, save = true) {
  let st = { on: true, n: {} }; try { st = { ...st, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* sin datos */ }
  const store = () => { if (save) try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* sin espacio */ } };
  const known = k => (st.n[k] || 0) >= GOAL[k];
  const learn = (k, v = 1) => { if (!known(k)) { st.n[k] = (st.n[k] || 0) + v; if (known(k)) store(); } };
  let shown = '', hold = 0;
  const show = (id, parts = [], button = '') => {
    if (id === shown) return; shown = id;
    // Las partes entre corchetes se pintan como tecla o botón
    if (id) el.replaceChildren(...parts.map(p => { if (p[0] !== '[') return p; const k = document.createElement('kbd'); k.textContent = p.slice(1, -1); return k; }));
    el.classList.toggle('on', !!id);
    for (const b of touchPad.children) b.classList.toggle('tip', b.dataset.k === button);
  };
  function pick(b, pred) {
    const t = document.body.classList.contains('touch'), down = t ? '[DERRAPE]' : '[↓]', up = t ? '[TURBO]' : '[↑]';
    if (b.down > 0) return null;
    if (b.off && b.grounded) return ['off', ['Rozas la valla: así vas más lento']];
    if (b.soil && b.grounded) return [b.soil.kind, [b.soil.hint]];
    if (!b.grounded) {
      const air = pred ? b.airT + pred.t : 0;
      if (air > .85 && !known('land')) {
        const e = Math.atan2(Math.sin(pred.pitch - b.pitch), Math.cos(pred.pitch - b.pitch));
        return Math.abs(e) < .18 ? ['ok', ['¡Así! Aguanta hasta caer']] : e < 0 ? ['fwd', [up, ' para bajar el morro'], 'up'] : ['back', [down, ' para subir el morro'], 'down'];
      }
      if (air > 1.5 && known('land') && known('drift') && !known('flip')) return ['flip', ['Mantén ', down, ' para hacer un mortal'], 'down'];
      return null;
    }
    if (!known('drift') && b.speed > 14) for (let s = b.s; s < b.s + 26; s += 6) {
      const k = b.track.curv(s); if (Math.abs(k) < .02) continue;
      const right = k < 0; return ['drift' + right, ['Curva: ', t ? (right ? '[›]' : '[‹]') : (right ? '[→]' : '[←]'), ' y mantén ', down, ' para derrapar'], 'down'];
    }
    if (!known('turbo') && b.turbo > .35 && b.speed > 15) return ['turbo', ['Mantén ', up, ' para usar el turbo'], 'up'];
    return null;
  }
  return {
    get on() { return st.on; },
    // Al volver a activarlos se empieza de cero
    toggle() { st = { on: !st.on, n: {} }; store(); show(''); },
    clear() { hold = 0; show(''); },
    event(e) { if (e.type === 'drift' && e.t > .5) learn('drift'); if (e.type === 'land') { if (e.q === 'perfect') learn('land'); if (e.flips) learn('flip'); } },
    update(b, pred, dt) {
      if (!st.on) return;
      if (b.boosting) learn('turbo', dt);
      const h = pick(b, pred); hold -= dt;
      if (h) { hold = .35; show(...h); } else if (hold <= 0) show('');
    },
  };
}
