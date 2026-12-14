import { Link, useParams } from 'react-router-dom'
import { whatsappLink } from '../data/contact'
import { blogCategoryLabel, getPost, posts } from '../data/blog'
import { formatDate } from '../lib/format'
import PostCard from '../components/PostCard'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getPost(slug ?? '')

  // Artículo inexistente: mensaje con salida al blog.
  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <span className="text-sm font-medium uppercase tracking-widest text-primary">
          Blog
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">
          Artículo no encontrado
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          La publicación que buscas no existe o cambió de dirección. Revisa las
          notas disponibles en el blog.
        </p>
        <Link
          to="/blog"
          className="glow-btn mt-8 inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-background hover:bg-primary-600"
        >
          Volver al blog
        </Link>
      </div>
    )
  }

  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 3)

  return (
    <>
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Migas de pan */}
        <nav aria-label="Ruta" className="flex flex-wrap items-center gap-2 text-sm text-faint">
          <Link to="/" className="glow-link hover:text-primary">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/blog" className="glow-link hover:text-primary">
            Blog
          </Link>
          <span aria-hidden="true">/</span>
          <span className="line-clamp-1 text-body">{post.title}</span>
        </nav>

        {/* Encabezado */}
        <header className="mt-6">
          <span className="rounded-md border border-primary/30 bg-primary/5 px-2.5 py-1 text-[11px] font-medium uppercase tracking-widest text-primary">
            {blogCategoryLabel(post.category)}
          </span>
          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {post.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 text-sm text-faint">
            <span className="font-medium text-body">{post.author}</span>
            <span aria-hidden="true">•</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">•</span>
            <span>{post.readingTime} min de lectura</span>
          </div>
        </header>

        <img
          src={post.image}
          alt={post.title}
          className="mt-8 aspect-[16/9] w-full rounded-xl border border-line object-cover"
        />

        {/* Puntos clave */}
        {post.highlights && (
          <aside className="mt-8 rounded-xl border border-primary/30 bg-primary/5 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
              Puntos clave
            </h2>
            <ul className="mt-3 space-y-2">
              {post.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-sm text-body"
                >
                  <span aria-hidden="true" className="mt-0.5 text-primary">
                    ✓
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* Contenido */}
        <div className="mt-8 space-y-5 text-base leading-relaxed text-body">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 rounded-xl border border-line bg-surface p-6">
          <h2 className="text-lg font-bold text-ink">
            ¿Necesitas asesoría para tu proyecto?
          </h2>
          <p className="mt-2 text-sm text-muted">
            Cuéntanos qué necesitas y te ayudamos a elegir el equipo y la
            instalación adecuada.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={whatsappLink(
                `Hola, leí el artículo "${post.title}" y quiero más información.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-btn rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-background hover:bg-primary-600"
            >
              Escribir por WhatsApp
            </a>
            <Link
              to="/contacto"
              className="glow-btn rounded-lg border border-line bg-background px-5 py-2.5 text-sm font-semibold text-ink hover:border-primary hover:text-primary"
            >
              Ir a contacto
            </Link>
          </div>
        </div>

        <Link
          to="/blog"
          className="glow-link mt-8 inline-block text-sm font-semibold text-primary"
        >
          ← Volver al blog
        </Link>
      </article>

      {/* Artículos relacionados */}
      <section className="border-t border-line bg-surface/30">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-ink">
              Sigue leyendo
            </h2>
            <Link
              to="/blog"
              className="glow-link text-sm font-semibold text-primary"
            >
              Ver todas las publicaciones →
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <PostCard key={item.slug} post={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
