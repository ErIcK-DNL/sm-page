export type FaqItem = {
  id: string
  question: string
  answer: string
}

/**
 * Preguntas frecuentes de la página de inicio. CONTENIDO DE PRUEBA:
 * reemplazar con las preguntas y respuestas reales del negocio.
 */
export const faqs: FaqItem[] = [
  {
    id: 'costo',
    question: '¿Cuánto cuesta instalar un sistema de cámaras?',
    answer:
      'El costo depende de la cantidad de cámaras, el tipo de equipo y la complejidad de la instalación. Hacemos una visita o revisión gratuita y te enviamos una cotización sin compromiso.',
  },
  {
    id: 'celular',
    question: '¿Puedo ver las cámaras desde mi celular?',
    answer:
      'Sí. Configuramos todo el sistema para que puedas ver las cámaras en vivo y las grabaciones desde tu celular o computadora, desde donde estés.',
  },
  {
    id: 'tiempo',
    question: '¿Cuánto tiempo tarda la instalación?',
    answer:
      'La mayoría de los trabajos se completan en el mismo día. Instalaciones más grandes con varias cámaras o redes estructuradas pueden tomar de 24 a 48 horas.',
  },
  {
    id: 'garantia',
    question: '¿Los equipos y la instalación tienen garantía?',
    answer:
      'Sí, todos nuestros equipos cuentan con garantía del fabricante y nosotros respaldamos la instalación con soporte técnico posterior.',
  },
  {
    id: 'equipos-actuales',
    question: '¿Pueden trabajar con los equipos que ya tengo?',
    answer:
      'Claro. Revisamos tu sistema actual, te decimos qué se puede aprovechar y qué conviene mejorar, y hacemos la instalación o el mantenimiento sobre lo que ya tienes.',
  },
  {
    id: 'internet',
    question: '¿Necesito internet para que funcionen las cámaras?',
    answer:
      'Para ver las cámaras desde tu celular sí necesitas internet. La grabación local (DVR/NVR) funciona aunque no haya conexión, guardando el video en el equipo.',
  },
]
