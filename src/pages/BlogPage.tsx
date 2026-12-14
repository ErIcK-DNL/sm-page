import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  blogCategories,
  blogCategoryLabel,
  posts,
  type BlogCategoryId,
} from '../data/blog'
import { formatDate } from '../lib/format'
import PostCard from '../components/PostCard'

type Filter = BlogCategoryId | 'todas'

export default function BlogPage() {
  const [filter, setFilter] = useState<Filter>('todas')

  const visible =
    filter === 'todas' ? posts : posts.filter((post) => post.category === filter)

  // El primer artículo se destaca solo cuando no hay filtro activo.
  const featured = filter === 'todas' ? visible[0] : null
  const rest = featured ? visible.slice(1) : visible

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      {/* Encabezado de página */}
      <header className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-primary">01</span>
          <span className="h-px w-10 bg-primary/50" />
          <span className="text-sm font-medium uppercase tracking-widest text-faint">
            Blog
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Noticias, proyectos y consejos
        </h1>
        <p className="mt-4 text-muted">
          Novedades de SM Telecomunicaciones, proyectos que hemos realizado y
          recomendaciones para cuidar tus sistemas de seguridad.
        </p>

        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm text-primary">
          <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-primary" />
          Blog en pruebas: publicaciones de ejemplo
        </p>
      </header>

      {/* Filtros por categoría */}
      <div className="mt-10 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter('todas')}
          className={[
            'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
            filter === 'todas'
              ? 'border-primary bg-primary text-background'
              : 'border-line bg-surface text-muted hover:border-primary/40 hover:text-ink',
          ].join(' ')}
        >
          Todas ({posts.length})
        </button>
        {blogCategories.map((category) => {
          const count = posts.filter((post) => post.category === category.id).length
          const isActive = filter === category.id
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setFilter(category.id)}
              className={[
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'border-primary bg-primary text-background'
                  : 'border-line bg-surface text-muted hover:border-primary/40 hover:text-ink',
              ].join(' ')}
            >
              {category.label} ({count})
            </button>
          )
        })}
      </div>

      {/* Artículo destacado */}
      {featured && (
        <Link
          to={`/blog/${featured.slug}`}
          className="group mt-10 grid overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-black/40 lg:grid-cols-2"
        >
          <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full w-full object-cover saturate-[0.85] transition-all duration-500 group-hover:scale-105 group-hover:saturate-100"
            />
            <span className="absolute left-3 top-3 rounded-md bg-black/50 px-2 py-1 text-[11px] font-medium uppercase tracking-widest text-white/90 backdrop-blur-sm">
              {blogCategoryLabel(featured.category)}
            </span>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-faint">
              <span>{formatDate(featured.date)}</span>
              <span aria-hidden="true">•</span>
              <span>{featured.readingTime} min de lectura</span>
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-primary">
              {featured.title}
            </h2>
            <p className="mt-3 leading-relaxed text-muted">
              {featured.excerpt}
            </p>
            <span className="mt-5 text-sm font-semibold text-primary">
              Leer artículo →
            </span>
          </div>
        </Link>
      )}

      {/* Rejilla de artículos */}
      {rest.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-xl border border-line bg-surface p-8 text-center text-sm text-muted">
          No hay publicaciones en esta categoría por ahora.
        </p>
      )}

      {/* Nota al pie */}
      <p className="mt-12 border-t border-line pt-6 text-center text-sm text-faint">
        ¿Tienes un proyecto en mente?{' '}
        <Link to="/contacto" className="glow-link font-medium text-primary">
          Cuéntanos tu caso
        </Link>{' '}
        y lo revisamos juntos.
      </p>
    </div>
  )
}
