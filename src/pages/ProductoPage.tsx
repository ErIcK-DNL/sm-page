import { Link, useParams } from 'react-router-dom'
import { whatsappLink } from '../data/contact'
import {
  categories,
  products,
  stockBadgeClass,
  stockLabel,
} from '../data/catalog'
import { formatPrice } from '../lib/format'
import ProductCard from '../components/ProductCard'

export default function ProductoPage() {
  const { slug } = useParams()
  const product = products.find((item) => item.id === slug)

  // Producto inexistente: mensaje con salida al catálogo.
  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <span className="text-sm font-medium uppercase tracking-widest text-primary">
          Catálogo
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">
          Producto no encontrado
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          El equipo que buscas no está disponible o cambió de nombre. Revisa el
          catálogo completo y encontremos una alternativa.
        </p>
        <Link
          to="/catalogo"
          className="glow-btn mt-8 inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-background hover:bg-primary-600"
        >
          Volver al catálogo
        </Link>
      </div>
    )
  }

  const category = categories.find((item) => item.id === product.category)
  const related = products
    .filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 3)
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : null

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Migas de pan */}
      <nav aria-label="Ruta" className="flex flex-wrap items-center gap-2 text-sm text-faint">
        <Link to="/" className="glow-link hover:text-primary">
          Inicio
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/catalogo" className="glow-link hover:text-primary">
          Catálogo
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-body">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        {/* Imagen */}
        <div className="relative overflow-hidden rounded-xl border border-line bg-surface">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-md bg-black/55 px-2.5 py-1 text-[11px] font-medium uppercase tracking-widest text-white/90 backdrop-blur-sm">
              {category?.label}
            </span>
            {discount !== null && (
              <span className="rounded-md bg-primary px-2.5 py-1 text-[11px] font-bold text-background">
                -{discount}%
              </span>
            )}
          </div>
        </div>

        {/* Información del producto */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium uppercase tracking-widest text-faint">
              {category?.label}
            </span>
            <span className="text-xs font-medium text-faint">
              SKU: {product.sku}
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-1 text-sm font-medium text-primary">{product.brand}</p>

          <p className="mt-5 leading-relaxed text-muted">
            {product.longDescription}
          </p>

          {/* Precio, stock y CTA */}
          <div className="mt-6 rounded-xl border border-line bg-surface p-5">
            <div className="flex flex-wrap items-end gap-3">
              <span className="text-3xl font-bold text-ink">
                {formatPrice(product.price)}
              </span>
              {product.priceUnit && (
                <span className="pb-1 text-sm text-muted">
                  {product.priceUnit}
                </span>
              )}
              {product.oldPrice && (
                <span className="pb-1 text-base text-faint line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-faint">
              Precio referencial en soles, sujeto a confirmación.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${stockBadgeClass(product.stock)}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {stockLabel(product)}
              </span>
              <span className="text-xs text-faint">
                Garantía: {product.warranty}
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink(
                  `Hola, me interesa el equipo: ${product.name} (${product.sku}). ¿Me confirman precio y disponibilidad?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-btn flex-1 rounded-lg bg-primary px-5 py-3 text-center text-sm font-semibold text-background hover:bg-primary-600"
              >
                Consultar por WhatsApp
              </a>
              <Link
                to="/contacto"
                className="glow-btn rounded-lg border border-line bg-background px-5 py-3 text-center text-sm font-semibold text-ink hover:border-primary hover:text-primary"
              >
                Solicitar instalación
              </Link>
            </div>
          </div>

          <p className="mt-5 text-xs text-faint">
            Módulo en pruebas: precios, stock y especificaciones son
            referenciales.
          </p>
        </div>
      </div>

      {/* Especificaciones y beneficios */}
      <section className="mt-14 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-xl font-bold text-ink">Especificaciones</h2>
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
            {product.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-start gap-3 px-5 py-3 text-sm text-body"
              >
                <span aria-hidden="true" className="mt-0.5 text-primary">
                  ✓
                </span>
                {spec}
              </li>
            ))}
            <li className="flex items-start gap-3 px-5 py-3 text-sm text-body">
              <span aria-hidden="true" className="mt-0.5 text-primary">
                ✓
              </span>
              Garantía: {product.warranty}
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold text-ink">Incluye y destaca</h2>
          <ul className="mt-4 grid gap-3">
            {product.features.map((feature) => (
              <li
                key={feature}
                className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-body"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Productos relacionados */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-line pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-sm font-medium uppercase tracking-widest text-faint">
                También te puede interesar
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">
                Más de {category?.label.toLowerCase()}
              </h2>
            </div>
            <Link
              to="/catalogo"
              className="glow-link text-sm font-semibold text-primary"
            >
              Ver todo el catálogo →
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
