import { useEffect, useRef } from 'react'

export default function GridBackground() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e
      
      // Update custom properties for interaction
      container.style.setProperty('--mouse-x', `${clientX}px`)
      container.style.setProperty('--mouse-y', `${clientY}px`)
      
      // Depth tilt effect
      const xPercent = (clientX / window.innerWidth - 0.5) * 10
      const yPercent = (clientY / window.innerHeight - 0.5) * 10
      container.style.setProperty('--tilt-x', `${-yPercent}deg`)
      container.style.setProperty('--tilt-y', `${xPercent}deg`)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0, backgroundColor: '#Fdfaf6' }}
    >
      {/* 3D Perspective Grid */}
      <div 
        className="absolute inset-0 transition-transform duration-500 ease-out"
        style={{ 
          perspective: '1200px',
          transformStyle: 'preserve-3d'
        }}
      >
        <div 
          className="absolute inset-[-100%] opacity-[0.12]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #171717 1px, transparent 1px),
              linear-gradient(to bottom, #171717 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
            transform: 'rotateX(65deg) translateY(-10%) rotateY(var(--tilt-y, 0deg)) rotateX(calc(65deg + var(--tilt-x, 0deg)))',
            transformOrigin: 'center center',
            maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black, transparent 80%)'
          }}
        />
      </div>

      {/* Interactive Cursor Spotlight */}
      <div 
        className="absolute w-[800px] h-[800px] rounded-full opacity-[0.06] blur-[120px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #2563eb 0%, transparent 70%)',
          left: 'var(--mouse-x, 0px)',
          top: 'var(--mouse-y, 0px)',
          transform: 'translate(-50%, -50%)',
          transition: 'left 0.15s ease-out, top 0.15s ease-out'
        }}
      />

      {/* Subtle Static Texture */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(#171717 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  )
}
