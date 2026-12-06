import { useState } from 'react'
import type { FormEvent } from 'react'
import { contact, whatsappLink } from '../data/contact'
import { Icon, type IconName } from '../components/Icon'

const contactItems = [
  { icon: 'phone' as IconName, label: 'Teléfono', value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` },
  { icon: 'mail' as IconName, label: 'Correo', value: contact.email, href: `mailto:${contact.email}` },
  { icon: 'pin' as IconName, label: 'Dirección', value: contact.address },
  { icon: 'clock' as IconName, label: 'Horario', value: contact.hours },
]

const inputClass =
  'w-full rounded-lg border border-line bg-background px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary'

export default function ContactoPage() {
  const [sent, setSent] = useState(false)

  // Envía el formulario por WhatsApp (no necesita backend).
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    const message = [
      'Hola, me gustaría recibir información:',
      `• Nombre: ${data.get('nombre')}`,
      `• Teléfono: ${data.get('telefono')}`,
      `• Correo: ${data.get('correo')}`,
      `• Mensaje: ${data.get('mensaje')}`,
    ].join('\n')

    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setSent(true)
    form.reset()
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      {/* Encabezado de página */}
      <header className="max-w-2xl">
        <span className="text-sm font-medium uppercase tracking-wide text-primary">Contacto</span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Hablemos de tu proyecto
        </h1>
        <p className="mt-4 text-slate-400">
          Cuéntanos qué necesitas y te responderemos a la brevedad. También puedes escribirnos
          directamente por WhatsApp.
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        {/* ===== Datos de contacto ===== */}
        <div className="space-y-4">
          {contactItems.map((item) => {
            const content = (
              <div className="flex items-start gap-4 rounded-xl border border-line bg-surface p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-white">{item.label}</p>
                  <p className="mt-0.5 text-sm text-slate-400">{item.value}</p>
                </div>
              </div>
            )
            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                className="block transition-colors hover:border-primary/50"
              >
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            )
          })}

          <a
            href={whatsappLink('Hola, me gustaría recibir información.')}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg bg-primary px-6 py-3 text-center text-sm font-semibold text-background transition-colors hover:bg-primary-600"
          >
            Escribir por WhatsApp
          </a>
        </div>

        {/* ===== Formulario ===== */}
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-line bg-surface p-6 sm:p-8"
        >
          <h2 className="text-lg font-semibold text-white">Envíanos un mensaje</h2>
          <p className="mt-1 text-sm text-slate-400">
            Se abrirá WhatsApp con tu mensaje listo para enviar.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="nombre" className="mb-1.5 block text-sm font-medium text-slate-300">
                Nombre *
              </label>
              <input id="nombre" name="nombre" type="text" required className={inputClass} placeholder="Tu nombre" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="telefono" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Teléfono *
                </label>
                <input id="telefono" name="telefono" type="tel" required className={inputClass} placeholder="Tu teléfono" />
              </div>
              <div>
                <label htmlFor="correo" className="mb-1.5 block text-sm font-medium text-slate-300">
                  Correo
                </label>
                <input id="correo" name="correo" type="email" className={inputClass} placeholder="tu@correo.com" />
              </div>
            </div>

            <div>
              <label htmlFor="mensaje" className="mb-1.5 block text-sm font-medium text-slate-300">
                Mensaje *
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                required
                rows={5}
                className={inputClass}
                placeholder="Cuéntanos qué necesitas..."
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-background transition-colors hover:bg-primary-600"
          >
            Enviar mensaje
          </button>

          {sent && (
            <p role="status" className="mt-4 text-center text-sm text-primary">
              Se abrió WhatsApp con tu mensaje. ¡Gracias por contactarnos!
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
