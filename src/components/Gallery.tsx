import { projects } from '../data/gallery'

/**
 * Galería de proyectos en la página de inicio.
 * Estilo minimalista: rejilla uniforme, foto desaturada que recupera
 * color al pasar el cursor, número de orden y título revelado con
 * degradado. En móvil el título siempre está visible (no hay hover).
 */
export default function Gallery() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      {/* Encabezado */}
      <header className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-primary">01</span>
            <span className="h-px w-10 bg-primary/50" />
            <span className="text-sm font-medium uppercase tracking-widest text-slate-500">
              Portafolio
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Trabajos recientes
          </h2>
        </div>
      </header>

      {/* Rejilla uniforme */}
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {projects.map((project, index) => (
          <figure
            key={project.id}
            className="group relative overflow-hidden rounded-xl border border-transparent bg-surface transition-all duration-500 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-black/40"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover saturate-[0.8] transition-all duration-500 ease-out group-hover:scale-105 group-hover:saturate-100"
              />
            </div>

            {/* Número de orden */}
            <span className="absolute left-3 top-3 rounded-md bg-black/40 px-2 py-1 text-[11px] font-medium tracking-widest text-white/80 backdrop-blur-sm">
              {String(index + 1).padStart(2, '0')}
            </span>

            {/* Información: visible siempre en móvil, al hacer hover en desktop */}
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-4 opacity-100 transition-all duration-500 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
              <span className="block text-[11px] font-medium uppercase tracking-widest text-primary">
                {project.category}
              </span>
              <span className="mt-1 block text-sm font-semibold text-white sm:text-base">
                {project.title}
              </span>
              <span className="mt-1.5 block text-xs leading-relaxed text-slate-300 line-clamp-2 sm:text-sm">
                {project.description}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
