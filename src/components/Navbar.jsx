import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Download } from 'lucide-react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      // Detect which section is in view
      const sections = ['hero', 'journey', 'research', 'impact', 'awards']
      const scrollPosition = window.scrollY + 200 // Offset for better detection
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial check
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'journey', label: 'Journey' },
    { id: 'research', label: 'Research' },
    { id: 'impact', label: 'Impact' },
    { id: 'awards', label: 'Contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-card py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Empty left space - no logo as requested */}
        <div></div>

        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-sm transition-all duration-300 relative ${
                activeSection === item.id
                  ? 'text-cyan-400 font-medium'
                  : 'text-slate-300 hover:text-cyan-400'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-violet-400"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        <a
          href="/bhawanamamportfolio/cv/Dr-Bhawana-Srivastava-CV.pdf"
          download
          className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-cyan-400 transition-all flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span>Download CV</span>
        </a>
      </div>
    </motion.nav>
  )
}

export default Navbar
