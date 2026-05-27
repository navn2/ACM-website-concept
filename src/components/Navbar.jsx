import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Terminal } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Events', href: '#events' },
  { label: 'Projects', href: '#projects' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('')

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0
    }

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveLink(`#${entry.target.id}`)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    
    const sections = navLinks.map(l => l.href.slice(1))
    sections.forEach(s => {
      const el = document.getElementById(s)
      if (el) observer.observe(el)
    })

    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      const offset = el.offsetTop - 80
      window.scrollTo({ top: offset, behavior: 'smooth' })
    }
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b-4 border-[#171717] ${
        scrolled
          ? 'py-3 shadow-[6px_6px_0px_rgba(0,0,0,0.15)]'
          : 'py-5 shadow-[4px_4px_0px_rgba(0,0,0,0.05)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, '#')}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 border-2 border-[#171717] bg-[#2563eb] flex items-center justify-center shadow-[2px_2px_0px_#171717] transition-transform group-hover:-translate-y-1 group-hover:shadow-[4px_4px_0px_#171717]">
            <Terminal className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-[#171717] text-lg tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              SRM ACM <span className="text-[#ea580c]">SIGAI</span>
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-2 mono-text font-bold text-[13px]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`relative px-4 py-2 transition-all duration-300 uppercase tracking-wider ${
                activeLink === link.href
                  ? 'text-white'
                  : 'text-[#404040] hover:text-[#171717]'
              }`}
            >
              <span className="relative z-10">{link.label}</span>
              {activeLink === link.href && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-[#171717] border-2 border-[#171717] shadow-[2px_2px_0px_#2563eb]"
                  transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="btn-primary py-2 px-5 text-sm"
          >
            Join Chapter
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#171717] p-2 border-2 border-[#171717] shadow-[2px_2px_0px_#171717] bg-white active:translate-y-1 active:shadow-none transition-all"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-b-2 border-[#171717] bg-[#Fdfaf6] overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="py-3 px-4 border-2 border-transparent hover:border-[#171717] text-[#171717] mono-text text-sm font-bold uppercase transition-all bg-[#f0ebe1] hover:shadow-[2px_2px_0px_#171717]"
                >
                  {link.label}
                </motion.a>
              ))}
              <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="btn-primary mt-4 justify-center w-full">
                Join Chapter
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
