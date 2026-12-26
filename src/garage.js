// Garaje: colores de moto, casco y traje que se desbloquean con medallas. Solo estética.
const LEVEL = ['', 'bronce', 'plata', 'oro'];
// need = [nivel de medalla, en cuántas pistas]
const colors = list => list.map(([id, name, color, need, extra]) => ({ id, name, color, need, extra }));
export const PARTS = [
  { key: 'body', label: 'Moto', opts: colors([['naranja', 'Naranja', 0xff5a1f], ['azul', 'Azul', 0x2f6bff, [1, 1]], ['verde', 'Verde', 0x55c22d, [2, 1]], ['oro', 'Dorada', 0xf2b01e, [3, 2]]]) },
  { key: 'helmet', label: 'Casco', opts: colors([['naranja', 'Naranja', 0xff5a1f], ['blanco', 'Blanco', 0xf4f1e8, [1, 1]], ['rosa', 'Rosa', 0xff2f92, [1, 3]], ['oro', 'Dorado', 0xf2b01e, [3, 1]]]) },
  // extra = color de la camiseta
  { key: 'suit', label: 'Traje', opts: colors([['claro', 'Claro', 0xf4f1e8, null, 0xff5a1f], ['noche', 'Negro', 0x262a33, [1, 2], 0x12b8aa], ['rojo', 'Rojo', 0xc9293f, [2, 2], 0xf4f1e8], ['campeon', 'Campeón', 0xf4f1e8, [3, 4], 0xf2b01e]]) },
];
// medals = { idDePista: nivel }
export const unlocked = (opt, medals) => !opt.need || Object.values(medals).filter(m => m >= opt.need[0]).length >= opt.need[1];
export function needText([level, n], total) {
  const name = LEVEL[level], cap = name[0].toUpperCase() + name.slice(1);
  return `${cap} en ${n === 1 ? 'una pista' : n >= total ? `las ${total} pistas` : `${n} pistas`}`;
}
export function chosen(choice, medals) {
  return Object.fromEntries(PARTS.map(p => [p.key, p.opts.find(o => o.id === choice[p.key] && unlocked(o, medals)) || p.opts[0]]));
}
