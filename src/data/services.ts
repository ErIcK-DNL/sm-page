import type { IconName } from '../components/Icon'
import cctv from '../assets/services/cctv.jpg'
import alarmas from '../assets/services/alarmas.jpg'
import controlAcceso from '../assets/services/control-acceso.jpg'
import monitoreo from '../assets/services/monitoreo.jpg'
import redes from '../assets/services/redes.jpg'
import mantenimiento from '../assets/services/mantenimiento.jpg'

export type Service = {
  id: string
  title: string
  description: string
  icon: IconName
  image: string
  /** Puntos clave que se muestran como lista con checks. */
  features: string[]
}

export const services: Service[] = [
  {
    id: 'cctv',
    title: 'Cámaras CCTV',
    description:
      'Instalación de cámaras de seguridad IP y analógicas, sistemas DVR/NVR y visualización desde tu celular o computadora.',
    icon: 'camera',
    image: cctv,
    features: [
      'Cámaras IP y analógicas HD',
      'Grabación DVR / NVR',
      'Visión nocturna y detección de movimiento',
    ],
  },
  {
    id: 'alarmas',
    title: 'Sistemas de alarmas',
    description:
      'Alarmas antihurto para hogares y negocios con sensores de movimiento, puertas y ventanas, con avisos en tiempo real.',
    icon: 'alarm',
    image: alarmas,
    features: [
      'Sensores de movimiento y apertura',
      'Avisos instantáneos al celular',
      'Sirena y disuasión audible',
    ],
  },
  {
    id: 'control-acceso',
    title: 'Control de acceso',
    description:
      'Control de acceso con tarjetas, códigos o huella digital para oficinas, edificios y locales comerciales.',
    icon: 'access',
    image: controlAcceso,
    features: [
      'Tarjetas, códigos o huella digital',
      'Registro de entradas y salidas',
      'Ideal para oficinas y edificios',
    ],
  },
  {
    id: 'monitoreo',
    title: 'Monitoreo remoto',
    description:
      'Vigilancia 24/7 desde tu teléfono, con notificaciones instantáneas cuando se detecta movimiento o eventos.',
    icon: 'monitor',
    image: monitoreo,
    features: [
      'Acceso desde celular y computadora',
      'Notificaciones en tiempo real',
      'Vigilancia 24/7 desde cualquier lugar',
    ],
  },
  {
    id: 'redes',
    title: 'Redes y cableado',
    description:
      'Redes estructuradas, cableado de datos y eléctrico, puntos de red e infraestructura para tu sistema de cámaras.',
    icon: 'network',
    image: redes,
    features: [
      'Cableado de datos y eléctrico',
      'Fibra óptica y puntos de red',
      'Infraestructura para cámaras IP',
    ],
  },
  {
    id: 'mantenimiento',
    title: 'Mantenimiento y soporte',
    description:
      'Mantenimiento preventivo, reparación y soporte técnico para que tus equipos de seguridad funcionen siempre.',
    icon: 'maintenance',
    image: mantenimiento,
    features: [
      'Mantenimiento preventivo',
      'Reparación de equipos',
      'Soporte técnico especializado',
    ],
  },
]
