import { motion } from 'framer-motion'
import { ArrowRight, Star, MapPin } from 'lucide-react'

const floatingVariants = {
  animate: {
    y: [0, -14, 0],
    transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
  },
}

const stagger = {
  animate: { transition: { staggerChildren: 0.15 } },
}

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-cream"
    >
      {/* Background organic shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large moss blob top-right */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute -top-40 -right-40 w-[700px] h-[700px] bg-moss-100 blob-1 opacity-60"
        />
        {/* Sage circle bottom-left */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
          className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-sage-100 blob-2 opacity-50"
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#566e2e 1px, transparent 1px), linear-gradient(90deg, #566e2e 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 lg:px-12 pt-28 pb-20 md:pt-36">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — content */}
          <motion.div variants={stagger} initial="initial" animate="animate">
            {/* Badge */}
            <motion.div variants={fadeUp} className="mb-8">
              <span className="inline-flex items-center gap-2 bg-moss-100 text-moss-700 text-xs font-500 font-body tracking-wide px-4 py-2 rounded-full border border-moss-200">
                <span className="w-1.5 h-1.5 bg-moss-500 rounded-full animate-pulse" />
                Yecla, Murcia — Tienda Ecológica & Holística
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-display text-5xl md:text-6xl lg:text-7xl text-moss-900 leading-[1.06] mb-6 text-balance"
            >
              Vive con
              <br />
              <em className="not-italic text-moss-600">armonía</em>
              <br />
              natural
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              className="section-body max-w-md mb-10"
            >
              Descubre nuestra selección de productos ecológicos, herbalistería
              y terapias holísticas. Un espacio creado con amor para tu bienestar
              y el del planeta.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-4 mb-12"
            >
              <button
                onClick={() =>
                  document
                    .querySelector('#productos')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="btn-primary"
              >
                Explorar productos
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  document
                    .querySelector('#contacto')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="btn-secondary"
              >
                Visítanos
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-8"
            >
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-earth-500 fill-earth-500"
                    />
                  ))}
                </div>
                <span className="font-body text-sm text-moss-600 font-500">
                  5.0 · Google Reviews
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-moss-500">
                <MapPin className="w-4 h-4" />
                <span className="font-body text-sm">C. Gerona, 3 · Yecla</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — visual */}
          <div className="relative hidden lg:block">
            <motion.div
              variants={floatingVariants}
              animate="animate"
              className="relative"
            >
              {/* Main card */}
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl shadow-moss-900/15 aspect-[4/5]">
                {/* Botanical illustration placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-moss-50 via-sage-50 to-earth-50 flex items-center justify-center">
                  <BotanicalIllustration />
                </div>

                {/* Overlay card */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 border border-moss-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-moss-100 rounded-full flex items-center justify-center text-lg">
                      🌿
                    </div>
                    <div>
                      <p className="font-display text-sm text-moss-900 font-500">
                        Productos 100% Ecológicos
                      </p>
                      <p className="font-body text-xs text-moss-500">
                        Certificados y de origen natural
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ rotate: [0, 3, 0, -3, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -top-6 -right-6 bg-moss-700 text-cream rounded-2xl px-4 py-3 shadow-lg"
              >
                <p className="font-display text-2xl font-600">5.0 ★</p>
                <p className="font-body text-[10px] opacity-80 tracking-wide">
                  VALORACIÓN
                </p>
              </motion.div>

              {/* Small eco badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -left-8 top-1/3 bg-sage-100 border border-sage-200 rounded-2xl p-3 shadow-md"
              >
                <p className="text-2xl mb-1">♻️</p>
                <p className="font-body text-[10px] text-sage-700 font-600 tracking-wide">
                  CERO
                  <br />
                  RESIDUOS
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* SVG botanical illustration for hero */
function BotanicalIllustration() {
  return (
    <svg
      viewBox="0 0 400 500"
      className="w-full h-full opacity-80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background gradient circles */}
      <circle cx="200" cy="250" r="180" fill="url(#bg)" opacity="0.3" />
      <defs>
        <radialGradient id="bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6b8a3a" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#566e2e" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Large leaf 1 */}
      <path
        d="M200 420 C200 420 100 300 120 180 C140 100 200 80 200 80 C200 80 260 100 280 180 C300 300 200 420 200 420Z"
        fill="#6b8a3a"
        opacity="0.7"
      />
      {/* Leaf vein */}
      <path
        d="M200 420 L200 80"
        stroke="#faf8f3"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <path d="M200 300 C175 280 155 260 140 240" stroke="#faf8f3" strokeWidth="1" opacity="0.4" />
      <path d="M200 300 C225 280 245 260 260 240" stroke="#faf8f3" strokeWidth="1" opacity="0.4" />
      <path d="M200 360 C170 340 148 318 132 296" stroke="#faf8f3" strokeWidth="1" opacity="0.4" />
      <path d="M200 360 C230 340 252 318 268 296" stroke="#faf8f3" strokeWidth="1" opacity="0.4" />

      {/* Small leaf left */}
      <path
        d="M130 320 C130 320 60 260 90 190 C105 150 130 140 130 140 C130 140 160 150 170 190 C190 260 130 320 130 320Z"
        fill="#8fa958"
        opacity="0.5"
        transform="rotate(-30 130 230)"
      />

      {/* Small leaf right */}
      <path
        d="M270 300 C270 300 200 240 230 170 C245 130 270 120 270 120 C270 120 300 130 310 170 C330 240 270 300 270 300Z"
        fill="#b3c587"
        opacity="0.5"
        transform="rotate(25 270 210)"
      />

      {/* Dots / seeds */}
      <circle cx="160" cy="200" r="4" fill="#d19030" opacity="0.6" />
      <circle cx="240" cy="220" r="3" fill="#d19030" opacity="0.5" />
      <circle cx="180" cy="150" r="2.5" fill="#d19030" opacity="0.4" />
      <circle cx="220" cy="170" r="3" fill="#8fa958" opacity="0.6" />

      {/* Branch */}
      <path
        d="M80 400 C100 380 130 360 150 330"
        stroke="#566e2e"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M110 370 C95 350 90 330 100 310"
        stroke="#566e2e"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.4"
      />

      {/* Decorative circle ring */}
      <circle
        cx="200"
        cy="250"
        r="160"
        stroke="#566e2e"
        strokeWidth="1"
        strokeDasharray="8 12"
        opacity="0.15"
      />
    </svg>
  )
}
