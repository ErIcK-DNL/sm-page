import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/contact'
import { services } from '../data/services'
import { Icon } from '../components/Icon'
import Gallery from '../components/Gallery'
import logo from '../assets/logo-512.png'
import heroVideo from '../assets/hero-video.mp4'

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

        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pt-24">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
            {/* Texto + logo */}
            <div className="text-center md:text-left">
              <img
                src={logo}
                alt="Logo SM Telecomunicaciones"
                className="mx-auto h-24 w-24 object-contain sm:h-28 sm:w-28 md:mx-0"
                width={112}
                height={112}
              />

              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Equipos de seguridad y tecnología
              </span>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                SM <span className="text-primary">Telecomunicaciones</span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-400 md:mx-0">
                Instalamos y damos mantenimiento a sistemas de seguridad para tu hogar o negocio:
                cámaras CCTV, alarmas, control de acceso y monitoreo remoto.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
                <Link
                  to="/servicios"
                  className="glow-btn rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-background hover:bg-primary-600 sm:text-base"
                >
                  Ver servicios
                </Link>
                <a
                  href={whatsappLink('Hola, me gustaría recibir una cotización.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-btn rounded-lg border border-line bg-surface px-6 py-3 text-sm font-semibold text-white hover:border-primary hover:text-primary sm:text-base"
                >
                  Cotizar por WhatsApp
                </a>
              </div>
            </div>

            {/* Video (vertical 9:16) */}
            <div className="mx-auto w-full max-w-[300px] sm:max-w-[330px]">
              <div className="zone overflow-hidden rounded-2xl border border-line bg-surface p-1.5">
                <video
                  src={heroVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  className="aspect-[9/16] w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Galería de proyectos ===== */}
      <Gallery />

      {/* ===== Destacados ===== */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((service) => (
            <div
              key={service.id}
              className="zone rounded-xl border border-line bg-surface p-5"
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
            className="glow-btn rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-background hover:bg-primary-600 sm:text-base"
          >
            Contactar ahora
          </Link>
        </div>
      </section>
    </>
  )
}
