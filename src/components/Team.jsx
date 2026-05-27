import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, TrendingUp, Code2, Microscope, Calendar, Palette, Globe, Megaphone } from 'lucide-react'

function FadeIn({ children, delay = 0 }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

const team = [
  { name: 'Arjun Krishnamurthy', role: 'Chapter President', dept: 'CSE AI & ML', icon: <Star className="w-8 h-8" />, color: '#2563eb' },
  { name: 'Priya Venkataraman', role: 'Vice President', dept: 'CSE Data Science', icon: <TrendingUp className="w-8 h-8" />, color: '#7c3aed' },
  { name: 'Rohit Sharma', role: 'Technical Lead', dept: 'CSE Core', icon: <Code2 className="w-8 h-8" />, color: '#0891b2' },
  { name: 'Ananya Pillai', role: 'Research Head', dept: 'ECE', icon: <Microscope className="w-8 h-8" />, color: '#059669' },
  { name: 'Karthik Nair', role: 'Events Coordinator', dept: 'CSE AIML', icon: <Calendar className="w-8 h-8" />, color: '#ea580c' },
  { name: 'Divya Rajan', role: 'Design Lead', dept: 'CSE', icon: <Palette className="w-8 h-8" />, color: '#e11d48' },
  { name: 'Siddharth Menon', role: 'Web Developer', dept: 'CSE', icon: <Globe className="w-8 h-8" />, color: '#2563eb' },
  { name: 'Lakshmi Iyer', role: 'PR & Outreach', dept: 'IT', icon: <Megaphone className="w-8 h-8" />, color: '#f59e0b' },
]

export default function Team() {
  return (
    <section id="team" className="relative section-padding bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn><span className="section-label mb-4 inline-block bg-white">Our Team</span></FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-[#171717]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              The <span className="text-[#ea580c]">Minds</span> Behind SIGAI
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#404040] mt-4 text-lg max-w-2xl mx-auto font-medium">
              A passionate team of student leaders driving innovation, research, and community at SRM.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <FadeIn key={i} delay={0.04 * i}>
              <motion.div
                className="glass-card bg-white p-6 text-center group cursor-pointer"
              >
                {/* Avatar Box */}
                <div className="relative mx-auto mb-6">
                  <div
                    className="w-20 h-20 border-4 border-[#171717] bg-[#f0ebe1] flex items-center justify-center mx-auto transition-transform group-hover:-translate-y-2 group-hover:shadow-[4px_4px_0px_#171717]"
                    style={{ color: member.color }}
                  >
                    {member.icon}
                  </div>
                </div>

                <h3 className="text-[#171717] font-bold text-lg leading-snug mb-1"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {member.name}
                </h3>
                <p className="text-xs font-bold uppercase mono-text mb-2" style={{ color: member.color }}>{member.role}</p>
                <div className="border-t-2 border-[#171717] pt-2 mt-2">
                  <p className="text-[#404040] text-xs font-semibold uppercase mono-text">{member.dept}</p>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Join team CTA */}
        <FadeIn delay={0.3}>
          <div className="text-center mt-16 p-8 border-4 border-[#171717] bg-white shadow-[8px_8px_0px_#171717] max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-2 text-[#171717]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Want to be part of the SIGAI leadership?</h3>
            <p className="text-[#404040] mb-6 font-medium">We open applications for core committee members at the start of every academic year.</p>
            <a href="#contact"
              onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="btn-primary inline-flex">
              Apply for a Role
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
