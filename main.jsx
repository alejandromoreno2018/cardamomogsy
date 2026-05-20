import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const galleryItems = [
  { emoji: '🌿', label: 'Hierbas medicinales', bg: 'from-moss-100 to-moss-200', span: 'md:col-span-2 md:row-span-2' },
  { emoji: '🫙', label: 'Especias naturales', bg: 'from-earth-100 to-earth-200', span: '' },
  { emoji: '🕯️', label: 'Aromaterapia', bg: 'from-[#fdf8ee] to-[#f5e9cc]', span: '' },
  { emoji: '🌸', label: 'Flores de Bach', bg: 'from-[#fdf4f5] to-[#fce0e3]', span: 'md:col-span-2' },
  { emoji: '🧴', label: 'Cosmética artesanal', bg: 'from-sage-100 to-sage-200', span: '' },
  { emoji: '♻️', label: 'Cero residuos', bg: 'from-moss-200 to-sage-200', span: '' },
  { emoji: '🍵', label: 'Infusiones premium', bg: 'from-earth-50 to-earth-100', span: '' },
  { emoji: '🏺', label: 'Artesanía local', bg: 'from-[#fdf5ea] to-[#f5e3c0]', span: 'md:col-span-2' },
]

export default function Gallery() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="galeria" className="py-24 md:py-32 bg-white relative">
      <div ref={ref} className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <p className="section-label mb-4">Nuestro universo</p>
          <h2 className="section-title mb-5">
            Una mirada al interior de{' '}
            <em className="not-italic text-moss-600">Cardamomo</em>
          </h2>
          <p className="section-body">
            Cada rincón de nuestra tienda es una invitación a conectar con la naturaleza.
          </p>
        </motion.div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[160px] md:auto-rows-[180px]">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className={`${item.span} bg-gradient-to-br ${item.bg} rounded-2xl flex flex-col items-center justify-center gap-3 group hover:shadow-lg hover:shadow-moss-900/10 hover:-translate-y-1 transition-all duration-400 cursor-pointer overflow-hidden relative`}
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-moss-900/0 group-hover:bg-moss-900/5 transition-colors duration-400 rounded-2xl" />

              <span className="text-5xl md:text-6xl transition-transform duration-400 group-hover:scale-110">
                {item.emoji}
              </span>
              <span className="font-body text-xs font-500 text-moss-700 tracking-wide text-center px-3">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
          className="text-center mt-10 font-accent italic text-moss-500 text-lg"
        >
          "Visítanos y descubre un mundo de posibilidades naturales"
        </motion.p>
      </div>
    </section>
  )
}
