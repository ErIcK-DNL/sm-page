/**
 * Datos de contacto del negocio.
 */
export const contact = {
  name: 'SM Telecomunicaciones',
  phone: '+00 000 000 000',
  /** Solo números, sin "+" ni espacios (formato de wa.me) */
  whatsapp: '000000000000',
  email: 'contacto@smtelecomunicaciones.com',
  address: 'Dirección del negocio',
  hours: 'Lunes a Sábado: 8:00 - 18:00',
} as const

export function whatsappLink(message?: string): string {
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${contact.whatsapp}${text}`
}
