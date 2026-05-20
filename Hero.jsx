const items = [
  '🌿 Productos Ecológicos',
  '🌸 Flores de Bach',
  '♻️ Cero Residuos',
  '🌿 Herbalistería',
  '✨ Bienestar Holístico',
  '🫧 Cosmética Natural',
  '🌱 Alimentación Saludable',
  '🏺 Artesanía',
  '🌿 Terapias Alternativas',
  '🌍 Educación Ambiental',
]

export default function MarqueeBar() {
  const doubled = [...items, ...items]

  return (
    <div className="bg-moss-700 py-3.5 overflow-hidden relative">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 text-cream/90 font-body text-sm font-500 tracking-wide px-8"
          >
            {item}
            <span className="text-moss-400">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
