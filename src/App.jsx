import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AcademicJourney from './components/AcademicJourney'
import ResearchPublications from './components/ResearchPublications'
import StudentImpact from './components/StudentImpact'
import AwardsContact from './components/AwardsContact'
import ScrollProgress from './components/ScrollProgress'
import ParticleBackground from './components/ParticleBackground'
import './index.css'

function App() {
  const [currentChapter, setCurrentChapter] = useState(1)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight
      
      // Calculate which chapter we're on based on scroll position
      const scrollPercent = scrollPosition / (documentHeight - windowHeight)
      
      if (scrollPercent < 0.2) setCurrentChapter(1)
      else if (scrollPercent < 0.4) setCurrentChapter(2)
      else if (scrollPercent < 0.6) setCurrentChapter(3)
      else if (scrollPercent < 0.8) setCurrentChapter(4)
      else setCurrentChapter(5)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen bg-obsidian custom-scrollbar">
      <ParticleBackground />
      <Navbar />
      <ScrollProgress currentChapter={currentChapter} totalChapters={5} />
      
      <main className="relative z-10">
        <section id="hero" className="min-h-screen">
          <Hero />
        </section>
        
        <section id="journey" className="min-h-screen py-20">
          <AcademicJourney />
        </section>
        
        <section id="research" className="min-h-screen py-20">
          <ResearchPublications />
        </section>
        
        <section id="impact" className="min-h-screen py-20">
          <StudentImpact />
        </section>
        
        <section id="awards" className="min-h-screen py-20">
          <AwardsContact />
        </section>
      </main>
    </div>
  )
}

export default App
