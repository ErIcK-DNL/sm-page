import { Link } from 'react-router-dom'
import { services } from '../data/services'
import { Icon } from '../components/Icon'

export default function ServiciosPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      {/* Encabezado de página */}
      <header className="max-w-2xl">
        <span className="text-sm font-medium uppercase tracking-wide text-primary">Servicios</span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Soluciones completas en seguridad
        </h1>
        <p className="mt-4 text-slate-400">
          Diseñamos, instalamos y mantenemos sistemas de seguridad adaptados a las necesidades de tu
          hogar o negocio.
        </p>
      </header>

      {/* Lista de servicios */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.id}
            className="rounded-xl border border-line bg-surface p-6 transition-colors hover:border-primary/50"
          >
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary">
              <Icon name={service.icon} className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-white">{service.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {service.description}
            </p>
          </article>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-16 rounded-xl border border-line bg-surface p-8 text-center">
        <h2 className="text-xl font-bold text-white">¿No sabes qué necesitas?</h2>
        <p className="mx-auto mt-2 max-w-md text-slate-400">
          Escríbenos y te asesoramos sin compromiso para encontrar la solución ideal.
        </p>
        <Link
          to="/contacto"
          className="mt-6 inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-primary-600"
        >
          Solicitar asesoría
        </Link>
      </div>
    </div>
  )
}
