import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Briefcase, Camera, GitBranch, Bird, Mail, MapPin, Clock, Send } from 'lucide-react'

function FadeIn({ children, delay = 0 }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

const socialLinks = [
  { name: 'LinkedIn', href: '#', icon: <Briefcase className="w-5 h-5" />, color: '#0077b5' },
  { name: 'Instagram', href: '#', icon: <Camera className="w-5 h-5" />, color: '#e1306c' },
  { name: 'GitHub', href: '#', icon: <GitBranch className="w-5 h-5" />, color: '#171717' },
  { name: 'Twitter / X', href: '#', icon: <Bird className="w-5 h-5" />, color: '#1da1f2' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', interest: 'General' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setForm({ name: '', email: '', message: '', interest: 'General' })
  }

  return (
    <section id="contact" className="relative section-padding bg-transparent border-t-4 border-[#171717]">
      {/* Dots Pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: 'radial-gradient(#171717 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        opacity: 0.05,
        zIndex: 0
      }} />

      <div className="max-w-7xl mx-auto relative z-10 px-6 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Side: Header & Info */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <FadeIn><span className="section-label mb-4 inline-block bg-white">Join & Connect</span></FadeIn>
              <FadeIn delay={0.1}>
                <h2 className="text-5xl lg:text-6xl font-bold mt-4 text-[#171717] leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Be Part of the <span className="text-[#2563eb]">Movement</span>
                </h2>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="text-[#404040] mt-6 text-xl leading-relaxed font-medium">
                  Ready to join the SRM ACM SIGAI community? Drop us a message and let's build the future of AI together.
                </p>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <FadeIn delay={0.3}>
                <div className="space-y-6">
                  {[
                    { icon: <Mail className="w-6 h-6"/>, label: 'Email', value: 'sigai@srmist.edu.in', color: '#2563eb' },
                    { icon: <MapPin className="w-6 h-6"/>, label: 'Location', value: 'SRM IST, Kattankulathur, TN', color: '#ea580c' },
                    { icon: <Clock className="w-6 h-6"/>, label: 'Response Time', value: 'Within 48 hours', color: '#059669' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-5 group">
                      <div className="p-3 border-2 border-[#171717] bg-white text-[#171717] shadow-[3px_3px_0px_#171717] group-hover:-translate-y-1 transition-transform" style={{ color: item.color }}>
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-[#737373] text-xs font-bold uppercase mono-text tracking-wider">{item.label}</div>
                        <div className="text-[#171717] text-lg font-bold">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.4}>
              <div className="pt-8 border-t-2 border-[#171717]">
                <h3 className="text-[#171717] font-bold text-lg mono-text uppercase tracking-widest mb-6">Social Channels //</h3>
                <div className="flex flex-wrap gap-4">
                  {socialLinks.map((s) => (
                    <a key={s.name} href={s.href}
                      title={s.name}
                      className="w-12 h-12 flex items-center justify-center border-2 border-[#171717] bg-white text-[#171717] hover:bg-[#171717] hover:text-white transition-all shadow-[3px_3px_0px_#171717] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.2}>
              <div className="bg-[#f0ebe1] border-4 border-[#171717] shadow-[12px_12px_0px_#171717] p-8 sm:p-12 relative overflow-hidden">
                {/* Decorative bits */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#171717] text-white flex items-center justify-center rotate-45 translate-x-12 -translate-y-12 font-bold mono-text text-xs">
                  FORM
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-20"
                  >
                    <div className="w-20 h-20 border-4 border-[#171717] bg-[#10b981] flex items-center justify-center mx-auto mb-8 shadow-[6px_6px_0px_#171717]">
                      <span className="text-white text-4xl font-bold">✓</span>
                    </div>
                    <h3 className="text-[#171717] font-bold text-3xl mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Application Sent!</h3>
                    <p className="text-[#404040] font-bold mono-text uppercase text-sm tracking-widest">We will reach out shortly.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold uppercase mono-text text-[#171717] tracking-widest">Name</label>
                        <input
                          type="text" name="name" value={form.name} onChange={handleChange} required
                          placeholder="Alan Turing"
                          className="w-full px-5 py-4 border-2 border-[#171717] bg-white text-base text-[#171717] placeholder-[#a3a3a3] outline-none transition-all focus:shadow-[4px_4px_0px_#2563eb] font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold uppercase mono-text text-[#171717] tracking-widest">Email</label>
                        <input
                          type="email" name="email" value={form.email} onChange={handleChange} required
                          placeholder="alan@srmist.edu.in"
                          className="w-full px-5 py-4 border-2 border-[#171717] bg-white text-base text-[#171717] placeholder-[#a3a3a3] outline-none transition-all focus:shadow-[4px_4px_0px_#ea580c] font-medium"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase mono-text text-[#171717] tracking-widest">Interested In</label>
                      <div className="relative">
                        <select
                          name="interest" value={form.interest} onChange={handleChange}
                          className="w-full px-5 py-4 border-2 border-[#171717] bg-white text-base text-[#171717] outline-none transition-all appearance-none cursor-pointer focus:shadow-[4px_4px_0px_#059669] font-medium"
                        >
                          {['General Inquiry', 'Machine Learning', 'Computer Vision', 'NLP / LLMs', 'Robotics', 'Research', 'Events & Outreach'].map(o => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </select>
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                          <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-[#171717]"></div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase mono-text text-[#171717] tracking-widest">Your Message</label>
                      <textarea
                        name="message" value={form.message} onChange={handleChange} rows={5}
                        placeholder="Tell us about yourself and why you'd like to join SIGAI..."
                        className="w-full px-5 py-4 border-2 border-[#171717] bg-white text-base text-[#171717] placeholder-[#a3a3a3] outline-none transition-all resize-none focus:shadow-[4px_4px_0px_#7c3aed] font-medium"
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-primary w-full justify-center py-5 text-lg"
                    >
                      Submit Application
                      <Send className="w-6 h-6 ml-3" />
                    </button>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  )
}
