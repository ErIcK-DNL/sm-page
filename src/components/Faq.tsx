import { useState } from 'react'
import { faqs } from '../data/faq'

/**
 * Acordeón de preguntas frecuentes.
 * Solo una pregunta abierta a la vez; animación con grid-rows.
 */
export default function Faq() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null)

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      {/* Encabezado */}
      <header className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="text-sm font-semibold text-primary">03</span>
          <span className="h-px w-10 bg-primary/50" />
          <span className="text-sm font-medium uppercase tracking-widest text-slate-500">
            Preguntas frecuentes
          </span>
        </div>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Lo que más nos preguntan
        </h2>
      </header>

      {/* Lista */}
      <div className="space-y-3">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id
          return (
            <div
              key={faq.id}
              className="overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-primary/30"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold text-white sm:text-base">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className={[
                    'grid h-6 w-6 shrink-0 place-items-center rounded-md border border-line text-primary transition-transform duration-300',
                    isOpen ? 'rotate-45 bg-primary/10' : '',
                  ].join(' ')}
                >
                  +
                </span>
              </button>

              {/* Contenido: grid-rows permite animar la altura */}
              <div
                className={[
                  'grid transition-all duration-300 ease-out',
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                ].join(' ')}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-slate-400">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <p className="mt-8 text-center text-sm text-slate-500">
        ¿No está tu pregunta?{' '}
        <a
          href="#contacto"
          className="glow-link font-medium text-primary"
        >
          Escríbenos y te respondemos
        </a>
      </p>
    </section>
  )
}
