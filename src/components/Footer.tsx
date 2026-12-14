import { Link } from 'react-router-dom'
import { contact } from '../data/contact'
import { Icon, type IconName } from './Icon'
import logo from '../assets/logo-512.png'

const navLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/blog', label: 'Blog' },
  { to: '/contacto', label: 'Contacto' },
]

function ContactRow({ icon, children }: { icon: IconName; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-sm text-muted">
      <Icon name={icon} className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <span>{children}</span>
    </li>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src={logo}
              alt="Logo SM Telecomunicaciones"
              className="h-10 w-10 object-contain"
              width={40}
              height={40}
            />
            <span className="text-sm font-semibold text-ink">
              SM <span className="text-primary">Telecomunicaciones</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted">
            Equipos de tecnología y sistemas de seguridad: cámaras, alarmas, control de acceso y más.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">Navegación</h3>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="glow-link text-sm text-muted hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">Contacto</h3>
          <ul className="mt-4 space-y-3">
            <ContactRow icon="phone">{contact.phone}</ContactRow>
            <ContactRow icon="mail">{contact.email}</ContactRow>
            <ContactRow icon="pin">{contact.address}</ContactRow>
            <ContactRow icon="clock">{contact.hours}</ContactRow>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-4 text-center text-xs text-faint">
        © {new Date().getFullYear()} {contact.name}. Todos los derechos reservados.
      </div>
    </footer>
  )
}
