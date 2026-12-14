import { Link } from 'react-router-dom'
import { blogCategoryLabel, type BlogPost } from '../data/blog'
import { formatDate } from '../lib/format'

/** Tarjeta de artículo reutilizada en el blog y en la portada. */
export default function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-black/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover saturate-[0.85] transition-all duration-500 group-hover:scale-105 group-hover:saturate-100"
        />
        <span className="absolute left-3 top-3 rounded-md bg-black/50 px-2 py-1 text-[11px] font-medium uppercase tracking-widest text-white/90 backdrop-blur-sm">
          {blogCategoryLabel(post.category)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-faint">
          <span>{formatDate(post.date)}</span>
          <span aria-hidden="true">•</span>
          <span>{post.readingTime} min de lectura</span>
        </div>

        <h2 className="mt-2 text-base font-semibold text-ink transition-colors group-hover:text-primary">
          {post.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {post.excerpt}
        </p>

        <span className="mt-auto pt-4 text-sm font-semibold text-primary">
          Leer artículo →
        </span>
      </div>
    </Link>
  )
}
