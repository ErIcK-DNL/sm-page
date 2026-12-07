import { useState } from 'react'
import { whatsappLink } from '../data/contact'
import { categories, products, type CategoryId } from '../data/catalog'

type Filter = CategoryId | 'todos'

export default function CatalogoPage() {
  const [filter, setFilter] = useState<Filter>('todos')

  const visible =
    filter === 'todos'
      ? products
      : products.filter((product) => product.category === filter)

  const labelOf = (id: CategoryId) =>
    categories.find((category) => category.id === id)?.label ?? ''

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      {/* Encabezado de página */}
      <header className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-primary">01</span>
          <span className="h-px w-10 bg-primary/50" />
          <span className="text-sm font-medium uppercase tracking-widest text-faint">
            Catálogo
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Equipos de seguridad
        </h1>
        <p className="mt-4 text-muted">
          Explora los equipos que instalamos. Si no encuentras lo que buscas,
          escríbenos y lo conseguimos para ti.
        </p>

        {/* Aviso de módulo en pruebas */}
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm text-primary">
          <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-primary" />
          Catálogo en pruebas: modelos y precios son referenciales
        </p>
      </header>

      {/* Filtros por categoría */}
      <div className="mt-10 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter('todos')}
          className={[
            'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
            filter === 'todos'
              ? 'border-primary bg-primary text-background'
              : 'border-line bg-surface text-muted hover:border-primary/40 hover:text-ink',
          ].join(' ')}
        >
          Todos ({products.length})
        </button>
        {categories.map((category) => {
          const count = products.filter((p) => p.category === category.id).length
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

      {/* Rejilla de productos */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product) => (
          <article
            key={product.id}
            className="group overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-black/40"
          >
            {/* Imagen + categoría */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="h-full w-full object-cover saturate-[0.85] transition-all duration-500 group-hover:scale-105 group-hover:saturate-100"
              />
              <span className="absolute left-3 top-3 rounded-md bg-black/50 px-2 py-1 text-[11px] font-medium uppercase tracking-widest text-white/90 backdrop-blur-sm">
                {labelOf(product.category)}
              </span>
            </div>

            {/* Contenido */}
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-base font-semibold text-ink">
                  {product.name}
                </h2>
                <span className="shrink-0 text-xs font-medium text-faint">
                  {product.brand}
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                {product.description}
              </p>

              <ul className="mt-3 space-y-1.5">
                {product.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2 text-sm text-body"
                  >
                    <span aria-hidden="true" className="mt-0.5 text-primary">
                      ✓
                    </span>
                    {spec}
                  </li>
                ))}
              </ul>

              {/* Precio + CTA */}
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-widest text-faint">
                    Precio
                  </span>
                  <span className="text-sm font-semibold text-ink">
                    Consultar
                  </span>
                </div>
                <a
                  href={whatsappLink(
                    `Hola, me interesa el equipo: ${product.name}. ¿Me pasan información y precio?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-btn rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-background hover:bg-primary-600"
                >
                  Cotizar
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Nota al pie del módulo */}
      <p className="mt-12 border-t border-line pt-6 text-center text-sm text-faint">
        ¿Buscas un equipo en específico?{' '}
        <a
          href={whatsappLink('Hola, busco un equipo en específico, ¿me pueden ayudar?')}
          target="_blank"
          rel="noopener noreferrer"
          className="glow-link font-medium text-primary"
        >
          Pídelo por WhatsApp
        </a>{' '}
        y te cotizamos.
      </p>
    </div>
  )
}
