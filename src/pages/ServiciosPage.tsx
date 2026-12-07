import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/contact'
import { services } from '../data/services'
import { Icon } from '../components/Icon'

export default function ServiciosPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      {/* Encabezado de página */}
      <header className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-primary">01</span>
          <span className="h-px w-10 bg-primary/50" />
          <span className="text-sm font-medium uppercase tracking-widest text-slate-500">
            Servicios
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Soluciones completas en seguridad
        </h1>
        <p className="mt-4 text-slate-400">
          Diseñamos, instalamos y mantenemos sistemas de seguridad adaptados a
          las necesidades de tu hogar o negocio.
        </p>
      </header>

      {/* Lista de servicios con imagen */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.id}
            className="group overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-black/40"
          >
            {/* Imagen + badge del ícono */}
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                className="h-full w-full object-cover saturate-[0.85] transition-all duration-500 group-hover:scale-105 group-hover:saturate-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
              <span className="absolute bottom-0 left-4 grid h-11 w-11 translate-y-1/2 place-items-center rounded-lg border border-line bg-background text-primary shadow-lg">
                <Icon name={service.icon} className="h-5 w-5" />
              </span>
            </div>

            {/* Contenido */}
            <div className="px-5 pb-6 pt-8">
              <h2 className="text-lg font-semibold text-white">
                {service.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {service.description}
              </p>

              <ul className="mt-4 space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-slate-300"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-primary"
                    >
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* CTA */}
      <div className="relative mt-16 overflow-hidden rounded-xl border border-line bg-surface p-8 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 h-40 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative">
          <h2 className="text-xl font-bold text-white">
            ¿No sabes qué necesitas?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-slate-400">
            Escríbenos y te asesoramos sin compromiso para encontrar la solución
            ideal.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/contacto"
              className="glow-btn rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-background hover:bg-primary-600"
            >
              Solicitar asesoría
            </Link>
            <a
              href={whatsappLink('Hola, necesito asesoría con un sistema de seguridad.')}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-btn rounded-lg border border-line bg-background px-6 py-3 text-sm font-semibold text-white hover:border-primary hover:text-primary"
            >
              WhatsApp directo
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
