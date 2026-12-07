import camaraBullet from '../assets/catalog/camara-bullet.jpg'
import camaraDome from '../assets/catalog/camara-dome.jpg'
import camaraWifi from '../assets/catalog/camara-wifi.jpg'
import camara360 from '../assets/catalog/camara-360.jpg'
import camaraNoche from '../assets/catalog/camara-noche.jpg'
import packDome from '../assets/catalog/pack-dome.jpg'
import interfon from '../assets/catalog/interfon.jpg'
import alarmas from '../assets/services/alarmas.jpg'
import panelControl from '../assets/gallery/panel-control.jpg'
import huella from '../assets/services/control-acceso.jpg'
import redes from '../assets/services/redes.jpg'
import monitoreo from '../assets/services/monitoreo.jpg'

export type CategoryId = 'camaras' | 'alarmas' | 'acceso' | 'redes' | 'monitoreo'

export type Category = {
  id: CategoryId
  label: string
}

export type Product = {
  id: string
  name: string
  brand: string
  category: CategoryId
  description: string
  /** Especificaciones cortas que se muestran con viñetas. */
  specs: string[]
  image: string
}

export const categories: Category[] = [
  { id: 'camaras', label: 'Cámaras' },
  { id: 'alarmas', label: 'Alarmas' },
  { id: 'acceso', label: 'Control de acceso' },
  { id: 'redes', label: 'Redes' },
  { id: 'monitoreo', label: 'Monitoreo' },
]

/**
 * Productos del catálogo. CONTENIDO DE PRUEBA:
 * modelos, marcas y precios son referenciales — reemplazar
 * con el inventario real del negocio.
 */
export const products: Product[] = [
  {
    id: 'camara-bullet-4mp',
    name: 'Cámara Bullet 4MP',
    brand: 'Hikvision',
    category: 'camaras',
    description:
      'Cámara exterior tipo bullet con resolución de 4MP, ideal para accesos, patios y estacionamientos.',
    specs: ['Resolución 4MP', 'Visión nocturna 30 m', 'IP67 resistente al agua'],
    image: camaraBullet,
  },
  {
    id: 'camara-dome-2mp',
    name: 'Cámara Dome 2MP',
    brand: 'Dahua',
    category: 'camaras',
    description:
      'Cámara de techo discreta con diseño anti-vandálico, perfecta para interiores de oficinas y tiendas.',
    specs: ['Resolución 2MP', 'Diseño anti-vandálico', 'Audio integrado'],
    image: camaraDome,
  },
  {
    id: 'camara-wifi',
    name: 'Cámara Wi-Fi con app',
    brand: 'Ezviz',
    category: 'camaras',
    description:
      'Cámara inteligente que se conecta por Wi-Fi y te avisa con alertas en tu celular cuando detecta movimiento.',
    specs: ['Wi-Fi 2.4 GHz', 'Alertas al celular', 'Visión nocturna en color'],
    image: camaraWifi,
  },
  {
    id: 'camara-360',
    name: 'Cámara interior 360°',
    brand: 'Imou',
    category: 'camaras',
    description:
      'Cámara con rotación completa para vigilar habitaciones enteras desde el celular, con audio bidireccional.',
    specs: ['Rotación 360°', 'Audio bidireccional', 'Seguimiento automático'],
    image: camara360,
  },
  {
    id: 'camara-noche',
    name: 'Cámara visión nocturna',
    brand: 'Uniview',
    category: 'camaras',
    description:
      'Cámara con iluminación inteligente para obtener imágenes claras incluso en total oscuridad.',
    specs: ['Visión nocturna mejorada', 'Detección de personas', 'Alarma luminosa'],
    image: camaraNoche,
  },
  {
    id: 'pack-dome',
    name: 'Pack 2 cámaras dome',
    brand: 'Hikvision',
    category: 'camaras',
    description:
      'Kit de dos cámaras dome para puntos de entrada y zonas comunes, con grabación centralizada.',
    specs: ['2 cámaras dome', 'Compatible DVR/NVR', 'Ideal para locales'],
    image: packDome,
  },
  {
    id: 'alarma-inalambrica',
    name: 'Sistema de alarmas inalámbrico',
    brand: 'DSC',
    category: 'alarmas',
    description:
      'Alarma sin cables con sensores de movimiento y puertas, con avisos instantáneos a tu celular.',
    specs: ['Sensores inalámbricos', 'Avisos al celular', 'Sirena de disuasión'],
    image: alarmas,
  },
  {
    id: 'panel-alarmas',
    name: 'Panel de control de alarmas',
    brand: 'Paradox',
    category: 'alarmas',
    description:
      'Central de alarmas con teclado para armar y desarmar, compatible con sensores y control remoto.',
    specs: ['Teclado con código', 'Varias zonas de sensores', 'Control remoto'],
    image: panelControl,
  },
  {
    id: 'lector-huella',
    name: 'Lector de huella digital',
    brand: 'ZKTeco',
    category: 'acceso',
    description:
      'Control de acceso biométrico para oficinas y áreas restringidas, con registro de cada entrada.',
    specs: ['Registro de huella', 'Bitácora de accesos', 'Apertura con tarjeta'],
    image: huella,
  },
  {
    id: 'interfon-codigo',
    name: 'Interfon con teclado de código',
    brand: 'Honeywell',
    category: 'acceso',
    description:
      'Acceso por código numérico para puertas principales de edificios y casas, sin necesidad de llaves.',
    specs: ['Código numérico', 'Apertura remota', 'Fácil instalación'],
    image: interfon,
  },
  {
    id: 'cableado-cat6',
    name: 'Cableado estructurado Cat6',
    brand: 'Panduit',
    category: 'redes',
    description:
      'Instalación de cableado de datos para tu red y sistema de cámaras, con puntos terminados y probados.',
    specs: ['Cable Cat6', 'Puntos de red probados', 'Organización en gabinete'],
    image: redes,
  },
  {
    id: 'monitoreo-24-7',
    name: 'Monitoreo remoto 24/7',
    brand: 'SM',
    category: 'monitoreo',
    description:
      'Servicio de vigilancia desde tu teléfono: acceso a tus cámaras en vivo y notificaciones en tiempo real.',
    specs: ['Acceso desde celular', 'Notificaciones en vivo', 'Soporte 24/7'],
    image: monitoreo,
  },
]
