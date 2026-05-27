import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Microscope, Users, Lightbulb, Binary } from 'lucide-react'

function FadeIn({ children, delay = 0, direction = 'up' }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: direction === 'up' ? 40 : direction === 'right' ? 0 : 0, x: direction === 'right' ? -40 : direction === 'left' ? 40 : 0 }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

const pillars = [
  {
    icon: <Microscope className="w-6 h-6" />, title: 'Research',
    desc: 'Pushing boundaries in machine learning, deep learning, and AI research with faculty guidance.',
    color: '#2563eb', // Blue
  },
  {
    icon: <Users className="w-6 h-6" />, title: 'Community',
    desc: 'A thriving network of AI enthusiasts fostering collaboration, mentorship, and knowledge sharing.',
    color: '#7c3aed', // Violet
  },
  {
    icon: <Lightbulb className="w-6 h-6" />, title: 'Innovation',
    desc: 'Building real-world AI solutions, hackathon projects, and open-source tools with meaningful impact.',
    color: '#0891b2', // Cyan
  },
]

export default function About() {
  return (
    <section id="about" className="relative section-padding bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual card */}
          <FadeIn direction="right">
            <div className="relative">
              <div className="glass-card p-8 bg-transparent relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#e5e5e5] -mr-16 -mt-16 rounded-full border-4 border-[#171717]" />
                
                <div className="relative h-48 mb-8 border-4 border-[#171717] bg-[#f0ebe1] flex items-center justify-center p-6 shadow-[8px_8px_0px_#171717]">
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-[#171717] bg-white flex items-center justify-center mx-auto mb-4 shadow-[4px_4px_0px_#2563eb]">
                      <Binary className="w-8 h-8 text-[#171717]" />
                    </div>
                    <p className="text-[#171717] font-bold text-lg uppercase mono-text">ACM SIGAI Chapter</p>
                    <p className="text-[#404040] text-xs font-semibold mono-text">SRM Institute of Science & Tech</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {[
                    { label: 'Vision', text: 'To be the foremost student-led AI community in India, driving research and real-world impact.', color: '#2563eb' },
                    { label: 'Mission', text: 'Foster a culture of curiosity, collaboration, and continuous learning in AI and emerging tech.', color: '#ea580c' },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-4">
                      <div className="w-2 h-auto flex-shrink-0 border-2 border-[#171717]" style={{ background: item.color }} />
                      <div>
                        <h4 className="text-[#171717] font-bold mb-1 uppercase mono-text text-sm">{item.label}</h4>
                        <p className="text-[#404040] text-sm leading-relaxed font-medium">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-[#f0ebe1] border-2 border-[#171717] shadow-[4px_4px_0px_#171717] px-4 py-2 flex items-center gap-2">
                <div className="w-3 h-3 bg-[#ea580c] border border-[#171717]" />
                <span className="text-[#171717] text-xs font-bold uppercase mono-text">Est. 2023</span>
              </motion.div>
            </div>
          </FadeIn>

          {/* Text */}
          <div className="space-y-8">
            <FadeIn delay={0.1}><span className="section-label">About SIGAI</span></FadeIn>
            <FadeIn delay={0.2}>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight text-[#171717]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Where <span className="text-[#2563eb]">Curiosity</span> Meets <span className="text-[#ea580c]">Intelligence</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="text-[#404040] text-lg leading-relaxed font-medium">
                SRM ACM SIGAI is the official Special Interest Group on Artificial Intelligence under the ACM Student Chapter at SRM Institute of Science and Technology — uniting passionate students, researchers, and innovators.
              </p>
            </FadeIn>
            <div className="space-y-4 pt-4">
              {pillars.map((p, i) => (
                <FadeIn key={i} delay={0.4 + i * 0.1}>
                  <div className="glass-card p-4 flex items-start gap-5 bg-white">
                    <div className="p-3 border-2 border-[#171717] bg-[#f0ebe1] flex-shrink-0 shadow-[2px_2px_0px_#171717]" style={{ color: p.color }}>
                      {p.icon}
                    </div>
                    <div>
                      <h4 className="text-[#171717] font-bold text-lg mb-1 mono-text uppercase">{p.title}</h4>
                      <p className="text-[#404040] text-sm leading-relaxed font-medium">{p.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
