import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/contact'
import { services } from '../data/services'
import { Icon } from '../components/Icon'
import logo from '../assets/logo-512.png'

const highlights = services.slice(0, 4)

export default function HomePage() {
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden">
        {/* Brillos de fondo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-40 -right-40 h-[320px] w-[320px] rounded-full bg-primary/5 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 text-center sm:px-6 sm:pt-28">
          <img
            src={logo}
            alt="Logo SM Telecomunicaciones"
            className="mx-auto h-28 w-28 object-contain sm:h-36 sm:w-36"
            width={144}
            height={144}
          />

          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Equipos de seguridad y tecnología
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            SM <span className="text-primary">Telecomunicaciones</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
            Instalamos y damos mantenimiento a sistemas de seguridad para tu hogar o negocio:
            cámaras CCTV, alarmas, control de acceso y monitoreo remoto.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/servicios"
              className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-primary-600 sm:text-base"
            >
              Ver servicios
            </Link>
            <a
              href={whatsappLink('Hola, me gustaría recibir una cotización.')}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-line bg-surface px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-primary hover:text-primary sm:text-base"
            >
              Cotizar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ===== Destacados ===== */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((service) => (
            <div
              key={service.id}
              className="rounded-xl border border-line bg-surface p-5 transition-colors hover:border-primary/50"
            >
              <Icon name={service.icon} className="h-6 w-6 text-primary" />
              <h2 className="mt-4 text-base font-semibold text-white">{service.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA final ===== */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white">¿Necesitas una cotización?</h2>
            <p className="mt-2 text-slate-400">
              Cuéntanos qué necesitas y te respondemos lo antes posible.
            </p>
          </div>
          <Link
            to="/contacto"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-primary-600 sm:text-base"
          >
            Contactar ahora
          </Link>
        </div>
      </section>
    </>
  )
}
