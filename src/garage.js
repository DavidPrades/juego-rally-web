// Garaje: colores de moto, casco y traje que se desbloquean con medallas. Solo estética.
const LEVEL = ['', 'bronce', 'plata', 'oro'];
// need = [nivel de medalla, en cuántas pistas]
const colors = list => list.map(([id, name, color, need, extra]) => ({ id, name, color, need, extra }));
export const PARTS = [
  { key: 'body', label: 'Moto', opts: colors([['naranja', 'Naranja', 0xf05408], ['azul', 'Azul', 0x1746c8, [1, 1]], ['verde', 'Verde', 0x3f9c1c, [2, 1]], ['oro', 'Dorada', 0xd9920f, [3, 2]]]) },
  { key: 'helmet', label: 'Casco', opts: colors([['naranja', 'Naranja', 0xf05408], ['blanco', 'Blanco', 0xdedbd2, [1, 1]], ['rosa', 'Rosa', 0xe01f7c, [1, 3]], ['oro', 'Dorado', 0xd9920f, [3, 1]]]) },
  // extra = color de la camiseta
  { key: 'suit', label: 'Traje', opts: colors([['claro', 'Claro', 0xdedbd2, null, 0xf05408], ['noche', 'Negro', 0x262a33, [1, 2], 0x12b8aa], ['rojo', 'Rojo', 0xb01f33, [2, 2], 0xdedbd2], ['campeon', 'Campeón', 0xdedbd2, [3, 4], 0xd9920f]]) },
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
