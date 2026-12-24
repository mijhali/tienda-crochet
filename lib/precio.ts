/** 38 → "S/ 38" · 12.5 → "S/ 12.50" */
export function formatearPrecio(soles: number) {
  const monto = Number.isInteger(soles) ? String(soles) : soles.toFixed(2);
  return `S/ ${monto}`;
}
