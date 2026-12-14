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
  /** Precio de referencia en soles. CONTENIDO DE PRUEBA. */
  price: number
  /** Precio anterior (opcional), se muestra tachado. */
  oldPrice?: number
  /** Texto junto al precio, por ejemplo "por punto" o "por mes". */
  priceUnit?: string
  /** Unidades disponibles. 0 = agotado. CONTENIDO DE PRUEBA. */
  stock: number
  /** Unidad usada en el stock: unidades, puntos, licencias… */
  unit?: string
  /** Código de referencia del producto. */
  sku: string
  /** Garantía o cobertura incluida. */
  warranty: string
  /** Descripción ampliada para la página de detalle. */
  longDescription: string
  /** Características y beneficios adicionales. */
  features: string[]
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
 * modelos, marcas, precios y stock son referenciales — reemplazar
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
    price: 189,
    oldPrice: 219,
    stock: 12,
    sku: 'SM-CAM-BUL4',
    warranty: '12 meses',
    longDescription:
      'La cámara bullet 4MP está pensada para exteriores donde se necesita un ángulo amplio y buena definición. Su carcasa metálica resiste lluvia y polvo, y su visión nocturna permite identificar personas y vehículos incluso en calles poco iluminadas.',
    features: [
      'Grabación en 4MP (2560 × 1440)',
      'Lente de 2.8 mm con ángulo amplio',
      'Carcasa metálica IP67 para exteriores',
      'Compatible con DVR y NVR Hikvision',
    ],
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
    price: 149,
    stock: 8,
    sku: 'SM-CAM-DOM2',
    warranty: '12 meses',
    longDescription:
      'La cámara dome 2MP se instala en techo o pared y pasa desapercibida en oficinas, tiendas y pasillos. Su lente fija cubre ambientes cerrados con buena nitidez y el micrófono integrado permite escuchar lo que ocurre alrededor.',
    features: [
      'Diseño de techo anti-vandálico',
      'Resolución 2MP Full HD',
      'Micrófono integrado',
      'Ideal para interiores y oficinas',
    ],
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
    price: 129,
    oldPrice: 159,
    stock: 15,
    sku: 'SM-CAM-WIFI',
    warranty: '12 meses',
    longDescription:
      'Esta cámara Wi-Fi es la opción más sencilla para empezar: se conecta a la red inalámbrica, se configura desde el celular y queda lista en pocos minutos. No necesita grabadora, ya que graba en una tarjeta microSD y envía alertas cuando detecta movimiento.',
    features: [
      'Conexión Wi-Fi 2.4 GHz',
      'App móvil para ver en vivo',
      'Alertas de movimiento al celular',
      'Visión nocturna en color',
    ],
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
    price: 169,
    stock: 4,
    sku: 'SM-CAM-360',
    warranty: '12 meses',
    longDescription:
      'Con su base motorizada, esta cámara cubre una habitación completa sin necesidad de instalar varios equipos. El seguimiento automático mantiene el foco en la persona que se mueve y el audio bidireccional permite hablar con quien está del otro lado.',
    features: [
      'Rotación motorizada 360°',
      'Audio bidireccional',
      'Seguimiento automático de personas',
      'Tarjeta microSD hasta 256 GB',
    ],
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
    price: 239,
    stock: 6,
    sku: 'SM-CAM-NOC',
    warranty: '12 meses',
    longDescription:
      'Diseñada para patios y zonas sin iluminación, esta cámara combina infrarrojo con luz blanca suave para entregar imágenes a color por la noche. Además distingue personas de vehículos y puede activar una alarma luminosa al detectar presencia.',
    features: [
      'Iluminación Smart IR hasta 40 m',
      'Detección de personas y vehículos',
      'Alarma luminosa y sonora',
      'Resolución 4MP',
    ],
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
    price: 329,
    oldPrice: 379,
    stock: 5,
    sku: 'SM-PACK-DOM2',
    warranty: '12 meses',
    longDescription:
      'El pack incluye dos cámaras dome 2MP, fuente de alimentación y conectores para montar un sistema básico de vigilancia. Es una alternativa práctica para cubrir la entrada y el interior de un local sin comprar cada accesorio por separado.',
    features: [
      '2 cámaras dome 2MP',
      'Compatible con DVR/NVR',
      'Incluye fuente y conectores',
      'Ideal para locales y viviendas',
    ],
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
    price: 459,
    stock: 7,
    sku: 'SM-ALR-INAL',
    warranty: '12 meses',
    longDescription:
      'Sistema de alarma inalámbrico para casas y negocios que necesitan una instalación rápida, sin romper paredes. Incluye panel, sensores de movimiento y contactos de puerta; ante una activación envía una notificación al celular y activa la sirena.',
    features: [
      'Panel con batería de respaldo',
      'Sensores de movimiento y apertura',
      'Notificaciones a la app',
      'Sirena exterior de 100 dB',
    ],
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
    price: 389,
    stock: 0,
    sku: 'SM-ALR-PANEL',
    warranty: '12 meses',
    longDescription:
      'Central de alarmas cableada con teclado LCD para gestionar varias zonas de sensores. Permite armar y desarmar por código, agregar controles remotos y ampliar el sistema con sensores adicionales según crezca el negocio.',
    features: [
      'Teclado LCD con código',
      'Hasta 32 zonas',
      'Compatible con control remoto',
      'Batería de respaldo 12 h',
    ],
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
    price: 349,
    oldPrice: 399,
    stock: 9,
    sku: 'SM-ACC-HUELLA',
    warranty: '12 meses',
    longDescription:
      'Equipo biométrico que reemplaza llaves y tarjetas en oficinas y áreas restringidas. Registra cada ingreso con fecha y hora, permite dar de alta o baja usuarios y puede accionar una cerradura eléctrica o un portón.',
    features: [
      'Lectura de huella y tarjeta',
      'Registro de hasta 1000 usuarios',
      'Bitácora de entradas y salidas',
      'Apertura de puerta eléctrica',
    ],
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
    price: 279,
    stock: 3,
    sku: 'SM-ACC-INTER',
    warranty: '12 meses',
    longDescription:
      'Interfon con teclado retroiluminado para controlar el ingreso a puertas y portones. Se pueden configurar códigos temporales para visitas o personal de servicio y, con el módulo opcional, abrir la puerta desde el celular.',
    features: [
      'Teclado numérico retroiluminado',
      'Apertura remota desde el celular',
      'Carcasa resistente a exterior',
      'Instalación en puertas y portones',
    ],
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
    price: 45,
    priceUnit: 'por punto',
    stock: 120,
    unit: 'puntos',
    sku: 'SM-RED-CAT6',
    warranty: '12 meses en instalación',
    longDescription:
      'El cableado estructurado es la base de una red estable y de un sistema de cámaras sin caídas. Instalamos cable Cat6 desde el gabinete hasta cada punto, etiquetamos y probamos la conexión, y dejamos el gabinete organizado para futuras ampliaciones.',
    features: [
      'Cable Cat6 certificado',
      'Puntos de red probados',
      'Organización en gabinete',
      'Incluye roseta y patch cord',
    ],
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
    price: 59,
    priceUnit: 'por mes',
    stock: 25,
    unit: 'licencias',
    sku: 'SM-MON-247',
    warranty: 'Soporte incluido',
    longDescription:
      'Nuestro servicio de monitoreo remoto te da acceso a las cámaras desde el celular o la computadora, con notificaciones cuando se detecta movimiento y grabaciones en la nube de los últimos siete días. El equipo de soporte te ayuda a configurar alertas y revisar eventos.',
    features: [
      'Acceso desde celular y PC',
      'Notificaciones en tiempo real',
      'Grabación en la nube (7 días)',
      'Soporte técnico 24/7',
    ],
  },
]

/** Etiqueta corta de stock para las tarjetas del catálogo. */
export function stockShortLabel(product: Product): string {
  if (product.stock <= 0) return 'Agotado'
  if (product.stock <= 5) return `Últimas ${product.stock}`
  return 'Disponible'
}

/** Etiqueta completa de stock para la página de detalle. */
export function stockLabel(product: Product): string {
  if (product.stock <= 0) return 'Agotado'
  const unit = product.unit ?? 'unidades'
  if (product.stock <= 5) return `Quedan ${product.stock} ${unit}`
  return `${product.stock} ${unit} disponibles`
}

/** Clases del badge de stock según la cantidad disponible. */
export function stockBadgeClass(stock: number): string {
  if (stock <= 0) return 'border-rose-500/30 bg-rose-500/10 text-rose-500'
  if (stock <= 5) return 'border-amber-500/30 bg-amber-500/10 text-amber-500'
  return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500'
}
