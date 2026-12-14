import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { whatsappLink } from '../data/contact'
import ThemeToggle from './ThemeToggle'
import logo from '../assets/logo-512.png'

const navLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/blog', label: 'Blog' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Cerrar el menú móvil al navegar.
  const closeMenu = () => setMenuOpen(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `glow-link rounded-lg px-3 py-2 text-sm font-medium ${
      isActive
        ? 'bg-surface-2 text-primary'
        : 'text-body hover:bg-surface hover:text-ink'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2.5">
          <img
            src={logo}
            alt="Logo SM Telecomunicaciones"
            className="h-10 w-10 object-contain"
            width={40}
            height={40}
          />
          <span className="text-sm font-semibold leading-tight text-ink sm:text-base">
            SM <span className="text-primary">Telecomunicaciones</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
            <a
              href={whatsappLink('Hola, me gustaría recibir información sobre sus equipos.')}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-btn ml-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-background hover:bg-primary-600"
            >
              WhatsApp
            </a>
          </nav>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-line text-body lg:hidden"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
              {menuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-line px-4 py-3 lg:hidden">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} onClick={closeMenu}>
              {link.label}
            </NavLink>
          ))}
          <a
            href={whatsappLink('Hola, me gustaría recibir información sobre sus equipos.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="glow-btn mt-1 rounded-lg bg-primary px-4 py-2 text-center text-sm font-semibold text-background"
          >
            WhatsApp
          </a>
        </nav>
      )}
    </header>
  )
}
