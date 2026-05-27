import { motion } from 'framer-motion'

export default function Marquee() {
  const text = "INNOVATE • CREATE • RESEARCH • BUILD • "
  
  return (
    <div className="w-full bg-[#171717] text-white border-y-2 border-[#171717] overflow-hidden py-3 flex relative shadow-[0_4px_0_#171717] z-20">
      <motion.div 
        className="whitespace-nowrap flex"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
      >
        <span className="text-sm font-bold uppercase mono-text tracking-widest px-4">{text.repeat(10)}</span>
        <span className="text-sm font-bold uppercase mono-text tracking-widest px-4">{text.repeat(10)}</span>
      </motion.div>
    </div>
  )
}
