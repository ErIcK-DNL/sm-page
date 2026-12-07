/**
 * Datos de contacto del negocio.
 */
export const contact = {
  name: 'SM Telecomunicaciones',
  phone: '+51 993 767 438',
  /** Solo números, sin "+" ni espacios (formato de wa.me) */
  whatsapp: '51993767438',
  email: 'contacto@smtelecomunicaciones.com',
  address: 'Juliaca - Puno Jr. San Martín N° 729',
  hours: 'Lunes a Sábado: 9:00 - 18:00',
} as const

export function whatsappLink(message?: string): string {
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${contact.whatsapp}${text}`
}
