import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useInView } from 'framer-motion'

function FadeIn({ children, delay = 0 }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-100px' })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

export default function Backbones() {
  return (
    <section className="bg-transparent py-20 border-t-2 border-[#171717]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div className="text-center mb-16">
          <FadeIn>
            <span className="section-label mb-4 inline-block bg-white">Strategic Partners</span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold text-[#171717]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Our <span className="text-[#ea580c]">Backbone</span>
            </h2>
          </FadeIn>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center">
          {[1, 2, 3, 4].map((i) => (
            <FadeIn key={i} delay={0.1 * i}>
              <div className="group relative">
                {/* Decorative shadow box */}
                <div className="absolute inset-0 bg-[#171717] translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3" />

                {/* Main Logo Container */}
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 bg-white border-2 border-[#171717] flex items-center justify-center p-6 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1">
                  <div className="w-full h-full border-2 border-dashed border-[#d1d5db] flex items-center justify-center bg-[#f9fafb]">
                    <span className="text-[#9ca3af] font-bold mono-text text-xs uppercase tracking-tighter">
                      Logo {i}
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
