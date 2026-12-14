import monitoreo from '../assets/services/monitoreo.jpg'
import proyectoTorres from '../assets/gallery/proyecto-torres.jpg'
import cctv from '../assets/services/cctv.jpg'
import mantenimiento from '../assets/services/mantenimiento.jpg'
import controlAcceso from '../assets/services/control-acceso.jpg'
import redes from '../assets/services/redes.jpg'

export type BlogCategoryId = 'noticias' | 'proyectos' | 'consejos'

export type BlogCategory = {
  id: BlogCategoryId
  label: string
}

export const blogCategories: BlogCategory[] = [
  { id: 'noticias', label: 'Noticias' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'consejos', label: 'Consejos' },
]

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: BlogCategoryId
  /** Fecha en formato ISO (YYYY-MM-DD). */
  date: string
  author: string
  image: string
  /** Tiempo estimado de lectura en minutos. */
  readingTime: number
  /** Contenido del artículo, un párrafo por elemento. */
  content: string[]
  /** Puntos clave que se muestran en un recuadro destacado. */
  highlights?: string[]
}

/**
 * Artículos del blog. CONTENIDO DE PRUEBA:
 * noticias, proyectos y consejos referenciales — reemplazar con
 * publicaciones reales de SM Telecomunicaciones.
 */
export const posts: BlogPost[] = [
  {
    slug: 'lanzamos-monitoreo-remoto-24-7',
    title: 'Lanzamos el monitoreo remoto 24/7 para hogares y negocios',
    excerpt:
      'Ahora puedes ver tus cámaras en vivo, recibir alertas y revisar grabaciones desde el celular, con acompañamiento de nuestro equipo.',
    category: 'noticias',
    date: '2026-12-10',
    author: 'Equipo SM Telecomunicaciones',
    image: monitoreo,
    readingTime: 3,
    content: [
      'En SM Telecomunicaciones sumamos un nuevo servicio de monitoreo remoto pensado para quienes necesitan tranquilidad sin depender de una central física. La idea es simple: tus cámaras y sensores trabajan para ti y tú puedes revisarlos desde cualquier lugar.',
      'El servicio incluye acceso a las cámaras desde una aplicación móvil, notificaciones cuando se detecta movimiento y almacenamiento en la nube de los últimos siete días. Si ocurre un evento, puedes revisar la grabación sin tener que estar frente a la grabadora.',
      'Durante la instalación configuramos usuarios, horarios y zonas de detección para reducir las falsas alarmas. También dejamos capacitado al cliente para revisar grabaciones y compartir accesos con su familia o personal de confianza.',
      'El plan parte de S/ 59 mensuales por licencia y puede combinarse con cámaras nuevas o con equipos que ya tengas instalados, siempre que sean compatibles. Escríbenos y revisamos tu caso sin compromiso.',
    ],
    highlights: [
      'Acceso en vivo desde celular y computadora',
      'Grabación en la nube por 7 días',
      'Alertas configurables por horario y zona',
    ],
  },
  {
    slug: 'proyecto-tobosuario-24-camaras',
    title: 'Proyecto Tobosuario: 24 cámaras y red estructurada en un solo sistema',
    excerpt:
      'Instalamos 24 cámaras IP, una grabadora NVR y cableado estructurado para vigilar accesos, pasillos y áreas comunes.',
    category: 'proyectos',
    date: '2026-11-28',
    author: 'Equipo SM Telecomunicaciones',
    image: proyectoTorres,
    readingTime: 4,
    content: [
      'El proyecto Tobosuario requería cubrir varias áreas comunes sin llenar el lugar de cables visibles. El primer paso fue recorrer el terreno y definir los puntos donde realmente se necesita vigilancia: ingresos, pasillos, estacionamiento y zonas de carga.',
      'Instalamos 24 cámaras IP conectadas a una red estructurada independiente, con una grabadora NVR central. Cada cámara quedó identificada y probada, y el gabinete se organizó para facilitar el mantenimiento futuro.',
      'La configuración incluyó detección de movimiento por horarios y acceso remoto para el administrador. Así, el equipo de seguridad puede revisar eventos en vivo o consultar grabaciones sin trasladarse al cuarto de control.',
      'El resultado fue un sistema ordenado, ampliable y con menos fallas de red. Además dejamos documentados los puntos y las credenciales de administración para el cliente.',
    ],
    highlights: [
      '24 cámaras IP con grabación centralizada',
      'Red estructurada exclusiva para videovigilancia',
      'Acceso remoto para el administrador',
    ],
  },
  {
    slug: '5-consejos-elegir-camaras',
    title: '5 consejos para elegir cámaras de seguridad sin gastar de más',
    excerpt:
      'Definir qué quieres vigilar y a qué distancia es más importante que comprar la cámara con más megapíxeles.',
    category: 'consejos',
    date: '2026-11-15',
    author: 'Equipo SM Telecomunicaciones',
    image: cctv,
    readingTime: 5,
    content: [
      'Elegir una cámara no se trata de comprar la más cara ni la que tiene el número más grande en la caja. Antes de decidir, conviene responder algunas preguntas básicas sobre el lugar, la distancia y lo que necesitas identificar.',
      'En SM Telecomunicaciones revisamos cada caso antes de recomendar un equipo. Si tienes dudas, envíanos una foto del espacio y te orientamos sobre la mejor ubicación y el tipo de cámara.',
    ],
    highlights: [
      'Define si necesitas identificar personas o solo supervisar un ambiente.',
      'Revisa la distancia y la iluminación antes de elegir la resolución.',
      'Prefiere cámaras para exterior (IP66 o IP67) si estarán a la intemperie.',
      'Calcula el almacenamiento según los días de grabación que necesitas.',
      'Deja espacio para ampliar el sistema y usa una red estable.',
    ],
  },
  {
    slug: 'mantenimiento-preventivo-sistema-seguridad',
    title: '¿Cada cuánto tiempo hacer mantenimiento a tu sistema de seguridad?',
    excerpt:
      'Una limpieza y revisión a tiempo evitan grabaciones borrosas, falsas alarmas y fallas justo cuando más importa.',
    category: 'consejos',
    date: '2026-10-30',
    author: 'Equipo SM Telecomunicaciones',
    image: mantenimiento,
    readingTime: 3,
    content: [
      'Un sistema de seguridad trabaja todos los días, pero no siempre recibe la atención que necesita. El polvo en el lente, un disco duro lleno o una batería agotada pueden pasar desapercibidos hasta que ocurre un incidente.',
      'Para instalaciones domésticas y locales pequeños recomendamos una revisión cada seis meses. En negocios con muchas cámaras o ambientes con polvo, la frecuencia ideal es cada tres o cuatro meses.',
      'El mantenimiento incluye limpiar lentes y domos, verificar el enfoque, revisar conexiones y fuentes, probar la grabación, comprobar el estado del disco y actualizar la configuración si es necesario.',
      'También conviene revisar las alertas y los usuarios del sistema. Dar de baja accesos que ya no se usan es tan importante como mantener las cámaras limpias.',
    ],
    highlights: [
      'Revisión cada 6 meses en casa y cada 3-4 meses en negocios',
      'Prueba de grabación y estado del disco duro',
      'Limpieza de lentes, conexiones y fuentes',
    ],
  },
  {
    slug: 'control-acceso-huella-oficinas',
    title: 'Control de acceso con huella: menos llaves, más control',
    excerpt:
      'Reemplazamos llaves y tarjetas por lectores biométricos en una oficina con varias áreas restringidas.',
    category: 'proyectos',
    date: '2026-10-12',
    author: 'Equipo SM Telecomunicaciones',
    image: controlAcceso,
    readingTime: 4,
    content: [
      'Una oficina con varias áreas restringidas necesitaba saber quién entraba y a qué hora, sin depender de llaves que se prestaban entre el personal. La solución fue un sistema de control de acceso con lectores de huella en las puertas principales.',
      'Instalamos los lectores, la cerradura eléctrica y el botón de salida en cada acceso. Cada usuario quedó registrado con su huella y un horario permitido, de modo que el sistema solo abre las puertas dentro del turno correspondiente.',
      'El administrador puede consultar la bitácora de entradas y salidas, dar de alta a nuevos trabajadores y revocar accesos de inmediato cuando alguien deja la empresa. Ya no es necesario cambiar cerraduras ni recuperar llaves.',
      'Además dejamos una llave maestra mecánica como respaldo para emergencias. La energía de las cerraduras y del lector quedó conectada a un circuito protegido.',
    ],
    highlights: [
      'Lectores de huella en accesos principales',
      'Horarios y permisos por usuario',
      'Bitácora de entradas y salidas',
    ],
  },
  {
    slug: 'cableado-estructurado-local-nuevo',
    title: 'Por qué el cableado estructurado es clave al abrir un local nuevo',
    excerpt:
      'Cámaras, internet y puntos de venta dependen de la misma red. Planificarla al inicio ahorra obras y dinero.',
    category: 'noticias',
    date: '2026-09-25',
    author: 'Equipo SM Telecomunicaciones',
    image: redes,
    readingTime: 4,
    content: [
      'Cuando un local está en obra, es el mejor momento para pensar en la red. Después de pintar y colocar muebles, cada punto nuevo implica romper paredes, esconder cables de urgencia o aceptar conexiones inalámbricas inestables.',
      'El cableado estructurado permite llevar datos, cámaras y telefonía por una misma infraestructura organizada. Cada punto se identifica en el gabinete, se prueba y queda listo para conectar el equipo que haga falta.',
      'En SM Telecomunicaciones recomendamos definir primero dónde irán las cámaras, los equipos de punto de venta y las áreas de atención. Con ese plano se calculan los puntos, la longitud de cable y el espacio del gabinete.',
      'Invertir en una red bien planificada al inicio es más económico que corregirla después. Además facilita el mantenimiento y permite ampliar el sistema sin rehacer toda la instalación.',
    ],
    highlights: [
      'Planifica los puntos antes de terminar la obra',
      'Cable Cat6 probado y etiquetado',
      'Gabinete organizado para futuras ampliaciones',
    ],
  },
]

/** Etiqueta legible de una categoría del blog. */
export function blogCategoryLabel(id: BlogCategoryId): string {
  return blogCategories.find((category) => category.id === id)?.label ?? ''
}

/** Busca un artículo por su slug. */
export function getPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug)
}
