import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { MapPin, Phone, Clock, Mail, Send, CheckCircle } from 'lucide-react'

const hours = [
  { day: 'Lunes – Viernes', time: '9:30 – 14:00 / 17:00 – 20:30' },
  { day: 'Sábados', time: '10:00 – 14:00' },
  { day: 'Domingos', time: 'Cerrado' },
]

export default function Contact() {
  const { ref, isVisible } = useScrollReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Consulta desde web — ${form.name}`)
    const body = encodeURIComponent(
      `Nombre: ${form.name}\nEmail: ${form.email}\n\nMensaje:\n${form.message}`
    )
    window.location.href = `mailto:info@cardamamogreenshop.es?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contacto" className="py-24 md:py-32 bg-cream relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-moss-100 blob-1 opacity-30" />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-xl mx-auto mb-16"
        >
          <p className="section-label mb-4">Encuéntranos</p>
          <h2 className="section-title mb-5">
            Visítanos en{' '}
            <em className="not-italic text-moss-600">Yecla</em>
          </h2>
          <p className="section-body">
            Estamos en el corazón de Yecla, listos para asesorarte
            de forma personalizada.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
            className="space-y-6"
          >
            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoCard
                icon={MapPin}
                label="Dirección"
                value="C. Gerona, 3"
                sub="30510 Yecla, Murcia"
                href="https://maps.google.com/?q=C.+Gerona,+3,+30510+Yecla,+Murcia"
              />
              <InfoCard
                icon={Phone}
                label="Teléfono"
                value="+34 677 81 34 91"
                sub="También en WhatsApp"
                href="tel:+34677813491"
              />
              <InfoCard
                icon={Mail}
                label="Email"
                value="Escríbenos"
                sub="Respuesta en 24h"
                href="mailto:info@cardamomogreenshop.es"
              />
              <div className="bg-white rounded-2xl p-5 border border-moss-100">
                <Clock className="w-5 h-5 text-moss-500 mb-3" strokeWidth={1.5} />
                <p className="font-body text-xs text-moss-400 mb-2 uppercase tracking-wide">
                  Horario
                </p>
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-2 mb-1">
                    <span className="font-body text-xs text-moss-700">{h.day}</span>
                    <span className="font-body text-xs text-moss-500 text-right">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-moss-100 shadow-sm h-64">
              <iframe
                title="Cardamomo Green Shop en Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3141.1234567890!2d-1.1145!3d38.6111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6380c0000000001%3A0x1234567890abcdef!2sC.+Gerona%2C+3%2C+30510+Yecla%2C+Murcia%2C+Spain!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/34677813491?text=Hola%2C%20quisiera%20obtener%20m%C3%A1s%20informaci%C3%B3n."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366] text-white rounded-2xl p-5 hover:bg-[#1eb859] transition-colors duration-300 group"
            >
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <p className="font-body font-500 text-sm">Escríbenos por WhatsApp</p>
                <p className="font-body text-xs opacity-80">Respondemos rápidamente</p>
              </div>
            </a>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-moss-100 shadow-lg shadow-moss-900/5 h-full">
              <h3 className="font-display text-2xl text-moss-900 mb-2">
                Envíanos un mensaje
              </h3>
              <p className="font-body text-sm text-moss-500 mb-8">
                Cuéntanos qué necesitas y te orientamos con mucho gusto.
              </p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                >
                  <CheckCircle className="w-16 h-16 text-moss-500" strokeWidth={1} />
                  <p className="font-display text-xl text-moss-800">¡Mensaje enviado!</p>
                  <p className="font-body text-sm text-moss-500">
                    Gracias por contactarnos. Te responderemos pronto.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block font-body text-xs text-moss-600 mb-1.5 font-500 tracking-wide uppercase">
                      Nombre
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Tu nombre"
                      className="w-full bg-parchment border border-moss-100 rounded-xl px-4 py-3 font-body text-sm text-moss-900 placeholder-moss-300 focus:outline-none focus:border-moss-400 focus:ring-2 focus:ring-moss-100 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-xs text-moss-600 mb-1.5 font-500 tracking-wide uppercase">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="tu@email.com"
                      className="w-full bg-parchment border border-moss-100 rounded-xl px-4 py-3 font-body text-sm text-moss-900 placeholder-moss-300 focus:outline-none focus:border-moss-400 focus:ring-2 focus:ring-moss-100 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="block font-body text-xs text-moss-600 mb-1.5 font-500 tracking-wide uppercase">
                      Mensaje
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="¿En qué podemos ayudarte?"
                      className="w-full bg-parchment border border-moss-100 rounded-xl px-4 py-3 font-body text-sm text-moss-900 placeholder-moss-300 focus:outline-none focus:border-moss-400 focus:ring-2 focus:ring-moss-100 transition-all duration-200 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full btn-primary justify-center py-4"
                  >
                    Enviar mensaje
                    <Send className="w-4 h-4" />
                  </button>
                  <p className="text-center font-body text-xs text-moss-400">
                    También puedes llamarnos al{' '}
                    <a href="tel:+34677813491" className="text-moss-600 hover:underline">
                      +34 677 81 34 91
                    </a>
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function InfoCard({ icon: Icon, label, value, sub, href }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      className="bg-white rounded-2xl p-5 border border-moss-100 hover:border-moss-300 hover:shadow-md transition-all duration-300 block group"
    >
      <Icon className="w-5 h-5 text-moss-500 mb-3 group-hover:text-moss-700 transition-colors" strokeWidth={1.5} />
      <p className="font-body text-xs text-moss-400 mb-1 uppercase tracking-wide">{label}</p>
      <p className="font-display text-sm text-moss-900 font-500">{value}</p>
      <p className="font-body text-xs text-moss-500">{sub}</p>
    </a>
  )
}
