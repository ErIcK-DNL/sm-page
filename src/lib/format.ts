/** Utilidades de formato compartidas por catálogo, blog y páginas de detalle. */

/** Formatea un monto en soles peruanos: 189 → "S/ 189". */
export function formatPrice(value: number): string {
  return `S/ ${new Intl.NumberFormat('es-PE', {
    maximumFractionDigits: 0,
  }).format(value)}`
}

/** Formatea una fecha ISO (YYYY-MM-DD) en español: "10 de diciembre de 2026". */
export function formatDate(iso: string): string {
  const date = new Date(`${iso}T12:00:00`)
  return new Intl.DateTimeFormat('es-PE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}
