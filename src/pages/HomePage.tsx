import { Link } from 'react-router-dom'
import { whatsappLink } from '../data/contact'
import { services } from '../data/services'
import { posts } from '../data/blog'
import { Icon } from '../components/Icon'
import Gallery from '../components/Gallery'
import Faq from '../components/Faq'
import BrandCarousel from '../components/BrandCarousel'
import PostCard from '../components/PostCard'
import logo from '../assets/logo-512.png'
import heroVideo from '../assets/hero-video.mp4'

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

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                SM <span className="text-primary">Telecomunicaciones</span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted md:mx-0">
                Instalamos y damos mantenimiento a sistemas de seguridad para tu
                hogar o negocio: cámaras CCTV, alarmas, control de acceso y
                monitoreo remoto.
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
                  className="glow-btn rounded-lg border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink hover:border-primary hover:text-primary sm:text-base"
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

      {/* ===== Marcas ===== */}
      <BrandCarousel />

      {/* ===== Galería de proyectos ===== */}
      <Gallery />

      {/* ===== Servicios ===== */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-primary">02</span>
            <span className="h-px w-10 bg-primary/50" />
            <span className="text-sm font-medium uppercase tracking-widest text-faint">
              Servicios
            </span>
          </div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Todo tu sistema de seguridad
              </h2>
              <p className="mt-3 max-w-2xl text-muted">
                Diseño, instalación y mantenimiento de equipos de seguridad y
                redes, con soporte posterior.
              </p>
            </div>
            <Link
              to="/servicios"
              className="glow-link text-sm font-semibold text-primary"
            >
              Ver todos los servicios →
            </Link>
          </div>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.id}
              to="/servicios"
              className="group overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-black/40"
            >
              {/* Imagen */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover saturate-[0.85] transition-all duration-500 group-hover:scale-105 group-hover:saturate-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 grid h-10 w-10 place-items-center rounded-lg border border-line bg-background/90 text-primary backdrop-blur">
                  <Icon name={service.icon} className="h-5 w-5" />
                </span>
              </div>

              {/* Contenido */}
              <div className="px-5 pb-5 pt-4">
                <h3 className="font-semibold text-ink">{service.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== Blog ===== */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-primary">03</span>
            <span className="h-px w-10 bg-primary/50" />
            <span className="text-sm font-medium uppercase tracking-widest text-faint">
              Blog
            </span>
          </div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Novedades y proyectos
              </h2>
              <p className="mt-3 max-w-2xl text-muted">
                Noticias de SM Telecomunicaciones, trabajos realizados y
                consejos para cuidar tu sistema de seguridad.
              </p>
            </div>
            <Link
              to="/blog"
              className="glow-link text-sm font-semibold text-primary"
            >
              Ver todo el blog →
            </Link>
          </div>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* ===== Preguntas frecuentes ===== */}
      <div className="border-t border-line bg-surface/30">
        <Faq />
      </div>

      {/* ===== CTA final ===== */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center gap-3 md:justify-start">
              <span className="text-sm font-semibold text-primary">04</span>
              <span className="h-px w-10 bg-primary/50" />
              <span className="text-sm font-medium uppercase tracking-widest text-faint">
                Contacto
              </span>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-ink">
              ¿Necesitas una cotización?
            </h2>
            <p className="mt-2 text-muted">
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
