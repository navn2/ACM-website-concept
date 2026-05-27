import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Compass } from 'lucide-react'

const stats = [
  { value: '200+', label: 'Active Members' },
  { value: '50+', label: 'Events Hosted' },
  { value: '30+', label: 'AI Projects' },
  { value: '15+', label: 'Research Papers' },
]

export default function Hero() {
  const scrollIndicatorRef = useRef()

  useEffect(() => {
    const handleScroll = () => {
      if (scrollIndicatorRef.current) {
        scrollIndicatorRef.current.style.opacity = window.scrollY > 100 ? '0' : '1'
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleScrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center justify-center bg-transparent pt-24 pb-20 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'linear-gradient(#e5e5e5 1px, transparent 1px), linear-gradient(90deg, #e5e5e5 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        opacity: 0.5,
        zIndex: -1
      }} />

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 flex flex-col items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 w-full items-center">
          {/* Text side */}
          <div className="flex flex-col gap-8 items-center lg:items-start text-center lg:text-left order-2 lg:order-1 max-w-2xl mx-auto lg:mx-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="section-label">
                <span className="w-2 h-2 bg-[#ea580c] inline-block mr-1" />
                SRM ACM Student Chapter
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold leading-[1.05] tracking-tight text-[#171717]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                SIGAI<br />
                <span className="text-[#2563eb]">Intelligence</span><br />
                Unleashed
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-[#404040] text-lg sm:text-xl leading-relaxed font-medium"
            >
              The SRM ACM Special Interest Group on Artificial Intelligence —
              a student-driven community pioneering innovation in AI, machine learning,
              and emerging technologies.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65 }}
              className="flex flex-wrap gap-4 mt-2 justify-center lg:justify-start"
            >
              <a href="#contact" className="btn-primary" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
                <ArrowRight className="w-4 h-4 mr-1" />
                Join Us
              </a>
              <a href="#events" className="btn-secondary" onClick={e => { e.preventDefault(); document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' }) }}>
                <Compass className="w-4 h-4 mr-1" />
                Explore Events
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-10 border-t-2 border-[#171717] mt-4 w-full"
            >
              {stats.map((stat, i) => (
                <div key={i} className="text-center lg:text-left">
                  <div className="text-3xl font-bold text-[#171717]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#737373] mt-1 uppercase mono-text font-bold">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Graphic side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full flex items-center justify-center lg:justify-end order-1 lg:order-2"
          >
            {/* Retro Brutalist Graphic Container */}
            <div className="relative w-full max-w-sm sm:max-w-lg aspect-square bg-[#f0ebe1] border-4 border-[#171717] shadow-[20px_20px_0px_#171717] p-8 flex flex-col items-center justify-center overflow-hidden">
              <div className="absolute top-4 left-4 flex gap-2">
                <div className="w-3.5 h-3.5 bg-[#ea580c] border-2 border-[#171717] rounded-full"></div>
                <div className="w-3.5 h-3.5 bg-[#f59e0b] border-2 border-[#171717] rounded-full"></div>
                <div className="w-3.5 h-3.5 bg-[#059669] border-2 border-[#171717] rounded-full"></div>
              </div>
              
              <div className="animate-spin-slow mt-8">
                 {/* Geometric AI Eye representation */}
                <svg viewBox="0 0 100 100" className="w-48 h-48 sm:w-64 sm:h-64 drop-shadow-[6px_6px_0px_#171717]">
                  <path d="M50 10 L90 50 L50 90 L10 50 Z" fill="#2563eb" stroke="#171717" strokeWidth="4" />
                  <circle cx="50" cy="50" r="15" fill="#f0ebe1" stroke="#171717" strokeWidth="4" />
                  <circle cx="50" cy="50" r="5" fill="#171717" />
                  <path d="M50 10 L50 90 M10 50 L90 50" stroke="#171717" strokeWidth="2" strokeDasharray="4 4" />
                </svg>
              </div>

              <div className="absolute bottom-4 right-4 bg-[#171717] text-white px-4 py-1.5 mono-text text-sm font-bold uppercase">
                SYS.READY //
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <button
        ref={scrollIndicatorRef}
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-500 cursor-pointer"
      >
        <span className="text-[#171717] font-bold text-xs tracking-widest uppercase mono-text">Scroll</span>
        <div className="w-6 h-10 border-2 border-[#171717] bg-white flex items-start justify-center pt-2 shadow-[2px_2px_0px_#171717]">
          <div className="w-1.5 h-3 bg-[#2563eb] animate-bounce" />
        </div>
      </button>
    </section>
  )
}
