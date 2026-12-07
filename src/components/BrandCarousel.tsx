/**
 * Carrusel de marcas de cámaras más conocidas (marquee infinito).
 * Lista en texto: si más adelante tienes los logos oficiales en PNG,
 * se pueden reemplazar por <img> aquí sin tocar el resto.
 */
const brands = [
  'HIKVISION',
  'DAHUA',
  'UNIVIEW',
  'AXIS',
  'EZVIZ',
  'IMOU',
  'HANWHA WISENET',
  'BOSCH',
  'HONEYWELL',
  'TP-LINK',
]

export default function BrandCarousel() {
  return (
    <section
      aria-label="Marcas con las que trabajamos"
      className="border-y border-line bg-surface/50 py-8"
    >
      <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-slate-500">
        Marcas con las que trabajamos
      </p>

      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="animate-marquee flex w-max items-center gap-12 pr-12">
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="shrink-0 text-lg font-bold tracking-wider text-slate-600 transition-colors duration-300 hover:text-primary sm:text-xl"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
