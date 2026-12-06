import type { IconName } from '../components/Icon'

export type Service = {
  id: string
  title: string
  description: string
  icon: IconName
}

export const services: Service[] = [
  {
    id: 'cctv',
    title: 'Cámaras CCTV',
    description:
      'Instalación de cámaras de seguridad IP y analógicas, sistemas DVR/NVR y visualización desde tu celular o computadora.',
    icon: 'camera',
  },
  {
    id: 'alarmas',
    title: 'Sistemas de alarmas',
    description:
      'Alarmas antihurto para hogares y negocios con sensores de movimiento, puertas y ventanas, con avisos en tiempo real.',
    icon: 'alarm',
  },
  {
    id: 'control-acceso',
    title: 'Control de acceso',
    description:
      'Control de acceso con tarjetas, códigos o huella digital para oficinas, edificios y locales comerciales.',
    icon: 'access',
  },
  {
    id: 'monitoreo',
    title: 'Monitoreo remoto',
    description:
      'Vigilancia 24/7 desde tu teléfono, con notificaciones instantáneas cuando se detecta movimiento o eventos.',
    icon: 'monitor',
  },
  {
    id: 'redes',
    title: 'Redes y cableado',
    description:
      'Redes estructuradas, cableado de datos y eléctrico, puntos de red e infraestructura para tu sistema de cámaras.',
    icon: 'network',
  },
  {
    id: 'mantenimiento',
    title: 'Mantenimiento y soporte',
    description:
      'Mantenimiento preventivo, reparación y soporte técnico para que tus equipos de seguridad funcionen siempre.',
    icon: 'maintenance',
  },
]
