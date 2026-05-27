import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { BrainCircuit, Zap, Mic, Eye, Trophy, Activity, Users as UsersIcon } from 'lucide-react'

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

const events = [
  {
    tag: 'Workshop',
    tagColor: '#2563eb', // Blue
    title: 'Deep Learning Bootcamp',
    date: 'March 2025',
    desc: 'A 3-day intensive workshop covering neural networks, CNNs, transformers, and hands-on PyTorch sessions with real datasets.',
    icon: <BrainCircuit className="w-8 h-8" />,
    participants: '180+',
  },
  {
    tag: 'Hackathon',
    tagColor: '#ea580c', // Orange
    title: 'AI Hack 2025',
    date: 'February 2025',
    desc: '24-hour hackathon focused on solving real-world problems using AI/ML. Teams competed for prizes and internship opportunities.',
    icon: <Zap className="w-8 h-8" />,
    participants: '250+',
  },
  {
    tag: 'Seminar',
    tagColor: '#0891b2', // Cyan
    title: 'Future of Generative AI',
    date: 'January 2025',
    desc: 'Industry expert panel on LLMs, diffusion models, and the ethical implications of generative AI in production systems.',
    icon: <Mic className="w-8 h-8" />,
    participants: '300+',
  },
  {
    tag: 'Workshop',
    tagColor: '#2563eb', // Blue
    title: 'Computer Vision Masterclass',
    date: 'December 2024',
    desc: 'End-to-end image classification, object detection, and segmentation using state-of-the-art frameworks.',
    icon: <Eye className="w-8 h-8" />,
    participants: '120+',
  },
  {
    tag: 'Competition',
    tagColor: '#059669', // Green
    title: 'ML Model Challenge',
    date: 'November 2024',
    desc: 'Kaggle-style competition where students built the most accurate predictive model on a surprise dataset.',
    icon: <Trophy className="w-8 h-8" />,
    participants: '90+',
  },
  {
    tag: 'Talk',
    tagColor: '#7c3aed', // Violet
    title: 'AI in Healthcare',
    date: 'October 2024',
    desc: 'Guest lecture by medical AI researchers on diagnostic imaging, drug discovery, and clinical decision systems.',
    icon: <Activity className="w-8 h-8" />,
    participants: '200+',
  },
]

export default function Events() {
  return (
    <section id="events" className="relative section-padding bg-transparent">
      {/* Grid Pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(#171717 1px, transparent 1px)',
        backgroundSize: '32px 32px',
        opacity: 0.05,
        zIndex: 0
      }} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <FadeIn><span className="section-label mb-4 inline-block bg-white">Events & Activities</span></FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-[#171717]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Where We <span className="text-[#ea580c]">Learn & Build</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#404040] mt-4 text-lg max-w-2xl mx-auto font-medium">
              From hands-on workshops to high-stakes hackathons, our events are designed to push the frontiers of what students can achieve.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((ev, i) => (
            <FadeIn key={i} delay={0.05 * i}>
              <motion.div
                className="glass-card bg-white p-6 flex flex-col gap-4 h-full cursor-pointer group"
              >
                {/* Header */}
                <div className="flex items-start justify-between border-b-2 border-[#171717] pb-4">
                  <span
                    className="text-xs font-bold px-3 py-1 uppercase mono-text border-2 border-[#171717]"
                    style={{ background: ev.tagColor, color: 'white', boxShadow: `2px 2px 0px #171717` }}
                  >
                    {ev.tag}
                  </span>
                  <span className="text-[#404040] text-xs font-bold mono-text border-2 border-transparent px-2 py-1">{ev.date}</span>
                </div>

                {/* Content */}
                <div className="flex-1 py-2">
                  <div className="mb-4 text-[#171717] p-3 border-2 border-[#171717] inline-block shadow-[4px_4px_0px_#171717] group-hover:bg-[#f0ebe1] transition-colors" style={{ color: ev.tagColor }}>
                    {ev.icon}
                  </div>
                  <h3 className="text-[#171717] font-bold text-xl mb-3"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {ev.title}
                  </h3>
                  <p className="text-[#404040] text-sm leading-relaxed font-medium">{ev.desc}</p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t-2 border-[#171717]">
                  <span className="text-[#171717] text-xs flex items-center gap-2 font-bold mono-text">
                    <UsersIcon className="w-4 h-4" /> {ev.participants}
                  </span>
                  <span
                    className="text-xs font-bold uppercase mono-text group-hover:underline underline-offset-4 decoration-2"
                    style={{ color: ev.tagColor }}
                  >
                    View Details →
                  </span>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
