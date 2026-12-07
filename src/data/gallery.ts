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
  image: string
  /** La foto grande ocupa 2 columnas y 2 filas en desktop. */
  featured?: boolean
}

/**
 * Proyectos de la galería. CONTENIDO DE PRUEBA:
 * reemplazar con fotos y nombres reales del negocio.
 * Fotos de Pexels (libres para uso comercial).
 */
export const projects: Project[] = [
  {
    id: 'tobosuario',
    title: 'Proyecto Tobosuario',
    category: 'CCTV y redes',
    image: proyectoTorres,
    featured: true,
  },
  {
    id: 'camaras-seguridad',
    title: 'Cámaras de seguridad',
    category: 'Interior',
    image: camaraTecho,
  },
  {
    id: 'panel-control',
    title: 'Panel de control',
    category: 'Eléctrica',
    image: panelControl,
  },
  {
    id: 'vigilancia-perimetral',
    title: 'Vigilancia perimetral',
    category: 'Exterior',
    image: camaraPoste,
  },
  {
    id: 'torres',
    title: 'Torres de telecomunicaciones',
    category: 'Telecomunicaciones',
    image: tecnicoTorre,
  },
  {
    id: 'monitoreo-interior',
    title: 'Monitoreo interior',
    category: 'Interior',
    image: camaraInterior,
  },
]
