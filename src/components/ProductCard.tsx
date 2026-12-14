import { Link } from 'react-router-dom'
import {
  categories,
  stockBadgeClass,
  stockShortLabel,
  type Product,
} from '../data/catalog'
import { formatPrice } from '../lib/format'

/** Tarjeta de producto reutilizada en el catálogo y en productos relacionados. */
export default function ProductCard({ product }: { product: Product }) {
  const category = categories.find((item) => item.id === product.category)

  return (
    <Link
      to={`/catalogo/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-black/40"
    >
      {/* Imagen + categoría + stock */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover saturate-[0.85] transition-all duration-500 group-hover:scale-105 group-hover:saturate-100"
        />
        <span className="absolute left-3 top-3 rounded-md bg-black/50 px-2 py-1 text-[11px] font-medium uppercase tracking-widest text-white/90 backdrop-blur-sm">
          {category?.label}
        </span>
        <span
          className={`absolute right-3 top-3 rounded-md border px-2 py-1 text-[11px] font-semibold backdrop-blur-sm ${stockBadgeClass(product.stock)}`}
        >
          {stockShortLabel(product)}
        </span>
      </div>

      {/* Contenido */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-base font-semibold text-ink">{product.name}</h2>
          <span className="shrink-0 text-xs font-medium text-faint">
            {product.brand}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-muted">
          {product.description}
        </p>

        <ul className="mt-3 space-y-1.5">
          {product.specs.map((spec) => (
            <li key={spec} className="flex items-start gap-2 text-sm text-body">
              <span aria-hidden="true" className="mt-0.5 text-primary">
                ✓
              </span>
              {spec}
            </li>
          ))}
        </ul>

        {/* Precio + enlace al detalle */}
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
          <div>
            <span className="block text-[11px] font-medium uppercase tracking-widest text-faint">
              Precio
            </span>
            <span className="text-base font-semibold text-ink">
              {formatPrice(product.price)}
            </span>
            {product.priceUnit && (
              <span className="ml-1 text-xs text-faint">{product.priceUnit}</span>
            )}
          </div>
          <span className="shrink-0 text-sm font-semibold text-primary">
            Ver detalle →
          </span>
        </div>
      </div>
    </Link>
  )
}
