import { Terminal, ExternalLink } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const navSections = [
    {
      title: 'Navigate',
      links: [
        { label: 'About', href: '#about' },
        { label: 'Events', href: '#events' },
        { label: 'Projects', href: '#projects' },
        { label: 'Team', href: '#team' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'ACM Official', href: 'https://www.acm.org', external: true },
        { label: 'SIGAI Global', href: 'https://sigai.acm.org', external: true },
        { label: 'SRM University', href: 'https://www.srmist.edu.in', external: true },
        { label: 'GitHub', href: '#' },
      ],
    },
  ]

  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative border-t-4 border-[#171717] bg-transparent z-10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-[#171717] bg-[#2563eb] flex items-center justify-center shadow-[2px_2px_0px_#171717]">
                <Terminal className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-[#171717] text-xl tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                SRM ACM <span className="text-[#ea580c]">SIGAI</span>
              </span>
            </div>
            <p className="text-[#404040] text-sm leading-relaxed max-w-sm font-medium">
              Special Interest Group on Artificial Intelligence — SRM ACM Student Chapter.
              Pioneering student-driven AI research and innovation at SRM Institute of Science and Technology.
            </p>
            <div className="flex items-center gap-2 p-2 border-2 border-[#171717] bg-[#f0ebe1] inline-flex">
              <div className="w-3 h-3 border border-[#171717] rounded-full bg-[#059669] animate-pulse" />
              <span className="text-[#171717] text-xs font-bold uppercase mono-text">Active Chapter · Kattankulathur, TN</span>
            </div>
          </div>

          {/* Links */}
          {navSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-[#171717] font-bold text-sm mb-6 uppercase mono-text border-b-2 border-[#171717] pb-2 inline-block">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      onClick={link.external ? undefined : (e) => handleNavClick(e, link.href)}
                      className="text-[#404040] hover:text-[#2563eb] text-sm font-bold transition-colors inline-flex items-center gap-1 group"
                    >
                      <span className="group-hover:underline underline-offset-4">{link.label}</span>
                      {link.external && (
                        <ExternalLink className="w-3 h-3" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t-2 border-[#171717] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#171717] text-xs font-bold uppercase mono-text">
            © {currentYear} SRM ACM SIGAI Student Chapter. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[#404040] text-xs font-bold uppercase mono-text">A Chapter of</span>
            <div className="flex items-center gap-3">
              <span className="text-[#171717] text-xs font-bold px-2 py-1 border-2 border-[#171717] bg-white shadow-[2px_2px_0px_#171717]">
                ACM Student Chapter
              </span>
              <span className="text-[#171717] text-xs font-bold px-2 py-1 border-2 border-[#171717] bg-white shadow-[2px_2px_0px_#171717]">
                SIGAI
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
