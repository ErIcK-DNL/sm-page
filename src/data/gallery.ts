import proyectoTorres from '../assets/gallery/proyecto-torres.jpg'
import tecnicoTorre from '../assets/gallery/tecnico-torre.jpg'
import camaraTecho from '../assets/gallery/camara-techo.jpg'
import panelControl from '../assets/gallery/panel-control.jpg'
import camaraPoste from '../assets/gallery/camara-poste.jpg'
import camaraInterior from '../assets/gallery/camara-interior.jpg'

export type Project = {
  id: string
  title: string
  category: string
  /** Descripción del trabajo realizado, visible al pasar el cursor. */
  description: string
  image: string
}

/**
 * Proyectos de la galería. CONTENIDO DE PRUEBA:
 * reemplazar con fotos, nombres y descripciones reales del negocio.
 * Fotos de Pexels (libres para uso comercial).
 */
export const projects: Project[] = [
  {
    id: 'tobosuario',
    title: 'Proyecto Tobosuario',
    category: 'CCTV y redes',
    description:
      'Instalación integral de 24 cámaras IP, red estructurada y grabadora NVR con acceso remoto desde celular.',
    image: proyectoTorres,
  },
  {
    id: 'camaras-seguridad',
    title: 'Cámaras de seguridad',
    category: 'Interior',
    description:
      'Cámaras domo de alta definición en pasillos y áreas comunes, con visión nocturna y grabación continua 24/7.',
    image: camaraTecho,
  },
  {
    id: 'panel-control',
    title: 'Panel de control',
    category: 'Eléctrica',
    description:
      'Tablero eléctrico organizado con protecciones nuevas y circuitos dedicados para el sistema de seguridad.',
    image: panelControl,
  },
  {
    id: 'vigilancia-perimetral',
    title: 'Vigilancia perimetral',
    category: 'Exterior',
    description:
      'Cámaras resistentes a la intemperie en todo el perímetro, con detección de movimiento y alertas en tiempo real.',
    image: camaraPoste,
  },
  {
    id: 'torres',
    title: 'Torres de telecomunicaciones',
    category: 'Telecomunicaciones',
    description:
      'Montaje y mantenimiento de equipos en altura con cableado de fibra óptica y alimentación redundante.',
    image: tecnicoTorre,
  },
  {
    id: 'monitoreo-interior',
    title: 'Monitoreo interior',
    category: 'Interior',
    description:
      'Sensores de movimiento y cámaras interiores integrados en un solo panel, monitoreables desde cualquier lugar.',
    image: camaraInterior,
  },
]
