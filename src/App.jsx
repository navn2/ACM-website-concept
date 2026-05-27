import React from 'react'
import Navbar from './components/Navbar'
import GridBackground from './components/GridBackground'
import Hero from './components/Hero'
import About from './components/About'
import Backbones from './components/Backbones'
import Events from './components/Events'
import Projects from './components/Projects'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Marquee from './components/Marquee'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <GridBackground />
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Main content */}
      <div className="relative" style={{ zIndex: 2 }}>
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Backbones />
          <Marquee />
          <Events />
          <Marquee />
          <Projects />
          <Marquee />
          <Team />
          <Marquee />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
