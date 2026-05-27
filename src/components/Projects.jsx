import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FileCode, ShieldAlert, Stethoscope, Leaf, MessageSquare, Activity } from 'lucide-react'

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

const projects = [
  {
    title: 'NeuralScript',
    category: 'NLP / LLM',
    desc: 'An open-source framework for fine-tuning large language models on domain-specific datasets with minimal compute overhead.',
    tech: ['PyTorch', 'HuggingFace', 'PEFT', 'Python'],
    status: 'Active',
    color: '#2563eb', // Blue
    icon: <FileCode className="w-7 h-7" />,
  },
  {
    title: 'VisionGuard',
    category: 'Computer Vision',
    desc: 'Real-time anomaly detection system for campus security using YOLOv8 and edge-deployed neural networks.',
    tech: ['YOLOv8', 'OpenCV', 'ONNX', 'FastAPI'],
    status: 'Active',
    color: '#ea580c', // Orange
    icon: <ShieldAlert className="w-7 h-7" />,
  },
  {
    title: 'MedScan AI',
    category: 'Healthcare AI',
    desc: 'Deep learning pipeline for chest X-ray classification and lung disease detection using multi-label classification.',
    tech: ['TensorFlow', 'ResNet', 'Flask'],
    status: 'Research',
    color: '#0891b2', // Cyan
    icon: <Stethoscope className="w-7 h-7" />,
  },
  {
    title: 'AgriBot',
    category: 'AI + IoT',
    desc: 'Smart crop disease detection system using satellite imagery and ML models deployed on Raspberry Pi hardware.',
    tech: ['scikit-learn', 'GIS', 'React'],
    status: 'Completed',
    color: '#059669', // Green
    icon: <Leaf className="w-7 h-7" />,
  },
  {
    title: 'ChatSRM',
    category: 'Chatbot / RAG',
    desc: 'RAG-powered AI assistant for SRM students to query academic schedules, exam info, and campus services.',
    tech: ['LangChain', 'Qdrant', 'Next.js'],
    status: 'Active',
    color: '#7c3aed', // Violet
    icon: <MessageSquare className="w-7 h-7" />,
  },
  {
    title: 'EmoSense',
    category: 'Affective AI',
    desc: 'Multimodal emotion recognition from facial expressions and voice tone for mental health monitoring.',
    tech: ['MediaPipe', 'PyTorch', 'Streamlit'],
    status: 'Research',
    color: '#dc2626', // Red
    icon: <Activity className="w-7 h-7" />,
  },
]

const statusStyles = {
  Active: { bg: '#e5e7eb', text: '#171717' },
  Research: { bg: '#fef08a', text: '#854d0e' },
  Completed: { bg: '#bbf7d0', text: '#166534' },
}

export default function Projects() {
  return (
    <section id="projects" className="relative section-padding bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <FadeIn><span className="section-label mb-4 inline-block bg-white">Projects & Research</span></FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 text-[#171717]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Building the <span className="text-[#2563eb]">Future of AI</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#404040] mt-4 text-lg max-w-2xl mx-auto font-medium">
              Student-led AI projects that tackle real challenges — from healthcare to agriculture, NLP to computer vision.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, i) => {
            const sc = statusStyles[proj.status]
            return (
              <FadeIn key={i} delay={0.05 * i}>
                <motion.div
                  className="glass-card p-6 bg-white flex flex-col h-full group"
                >
                  {/* Top */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 border-2 border-[#171717] bg-[#f0ebe1] shadow-[2px_2px_0px_#171717]" style={{ color: proj.color }}>
                      {proj.icon}
                    </div>
                    <span className="text-xs font-bold px-3 py-1 uppercase mono-text border-2 border-[#171717]"
                      style={{ background: sc.bg, color: sc.text }}>
                      {proj.status}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="text-xs font-bold mb-2 uppercase mono-text" style={{ color: proj.color }}>{proj.category}</div>
                    <h3 className="text-[#171717] font-bold text-2xl mb-3"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {proj.title}
                    </h3>
                    <p className="text-[#404040] text-sm leading-relaxed font-medium mb-6">{proj.desc}</p>
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t-2 border-[#171717]">
                    {proj.tech.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 border border-[#171717] text-[#171717] bg-[#f0ebe1] font-bold mono-text shadow-[1px_1px_0px_#171717]">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
