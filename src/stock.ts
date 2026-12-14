export type Part = { id: string; label: string; onHand: number; reserved: number; perKit: number };
export const sample: Part[] = [
  { id:'EST-01', label:'Estojo de campo', onHand:14, reserved:2, perKit:1 },
  { id:'ETQ-02', label:'Etiqueta de identificação', onHand:29, reserved:10, perKit:2 },
  { id:'FIC-03', label:'Ficha de inspeção', onHand:17, reserved:2, perKit:1 },
];
export function parseTarget(text: string) {
  if (!/^\d{1,3}$/.test(text.trim())) return null;
  const n = Number(text); return n >= 1 ? n : null;
}
export function plan(parts: Part[], target: number) {
  if (!Number.isInteger(target) || target < 1 || target > 999 || !parts.length) throw RangeError('Invalid scenario');
  const rows = parts.map(p => {
    if (![p.onHand,p.reserved,p.perKit].every(Number.isSafeInteger) || p.reserved < 0 || p.reserved > p.onHand || p.perKit < 1) throw RangeError('Invalid inventory');
    const free=p.onHand-p.reserved, needed=target*p.perKit;
    return {...p,free,needed,missing:Math.max(0,needed-free),capacity:Math.floor(free/p.perKit)};
  });
  return {rows,capacity:Math.min(...rows.map(r=>r.capacity)),ready:rows.every(r=>r.missing===0)};
}
export function reserve(parts: Part[], target: number): Part[] {
  const snapshot=plan(parts,target);
  if (!snapshot.ready) throw RangeError('Insufficient free stock');
  return snapshot.rows.map(({id,label,onHand,reserved,perKit,needed})=>({id,label,onHand,reserved:reserved+needed,perKit}));
}
