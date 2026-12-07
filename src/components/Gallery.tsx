import { projects } from '../data/gallery'

/**
 * Galería de proyectos en la página de inicio.
 * Rejilla con foto destacada (2x2) en desktop; todas con
 * título visible y zoom suave al pasar el cursor.
 */
export default function Gallery() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      {/* Encabezado */}
      <header className="mb-8 text-center">
        <span className="text-sm font-medium uppercase tracking-wide text-primary">
          Nuestros proyectos
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Trabajos recientes
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-400">
          Una muestra de instalaciones y proyectos realizados. Contenido de prueba por ahora.
        </p>
      </header>

      {/* Rejilla */}
      <div className="grid gap-4 sm:grid-cols-2 lg:auto-rows-[230px] lg:grid-cols-3">
        {projects.map((project) => (
          <figure
            key={project.id}
            className={[
              'zone group relative overflow-hidden rounded-xl border border-line bg-surface',
              project.featured
                ? 'aspect-[16/10] sm:col-span-2 lg:aspect-auto lg:col-span-2 lg:row-span-2'
                : 'aspect-[4/3] lg:aspect-auto',
            ].join(' ')}
          >
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />

            {/* Información sobre la foto */}
            <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/25 to-transparent p-4 sm:p-5">
              <span className="text-xs font-medium uppercase tracking-wide text-primary">
                {project.category}
              </span>
              <span className="mt-1 text-base font-semibold text-white sm:text-lg">
                {project.title}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
