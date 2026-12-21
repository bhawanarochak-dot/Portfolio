import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { portfolioData } from '../data/portfolioData'
import { Clock, FileText, Users, Lightbulb, Target, Rocket, Briefcase, GraduationCap, Award, Star, Medal, Camera, Building, Microscope } from 'lucide-react'

const AnimatedCounter = ({ value, duration = 2000 }) => {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true)
          setHasAnimated(true)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [hasAnimated])

  useEffect(() => {
    if (!isVisible) return

    const numericValue = parseInt(value.replace(/\D/g, ''))
    const suffix = value.replace(/\d/g, '')
    let startTime
    
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentCount = Math.floor(easeOutQuart * numericValue)
      
      setCount(currentCount)
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(numericValue)
      }
    }
    
    requestAnimationFrame(animate)
  }, [isVisible, value, duration])

  const numericValue = parseInt(value.replace(/\D/g, ''))
  const suffix = value.replace(/\d/g, '')

  return <span ref={ref}>{count}{suffix}</span>
}

const StudentImpact = () => {
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.3 })
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [rolesRef, rolesInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [eventsRef, eventsInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [certsRef, certsInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [photosRef, photosInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  
  const { stats, administrativeRoles, eventsOrganized, certifications } = portfolioData

  const statIcons = [Clock, FileText, Users, Lightbulb]

  return (
    <div className="relative py-20">
      {/* Max-width container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Chapter Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 relative"
        >
          {/* Ambient glow */}
          <div className="absolute -top-20 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
          
          <span className="text-cyan-400 font-mono text-sm uppercase tracking-wider">
            Chapter 04
          </span>
          <h2 className="text-5xl font-bold mt-2 mb-4">
            Student Mentorship & <span className="text-gradient">Innovation Impact</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Empowering the next generation of engineers through hands-on mentorship and cutting-edge training
          </p>
        </motion.div>

        {/* Impact Stats - Animated Counters with Icons */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={statsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => {
            const Icon = statIcons[index]
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 + index * 0.1 }}
                className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-500 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-8 rounded-2xl text-center group"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10 border border-cyan-400/20 mx-auto w-fit mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-cyan-400" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2 font-mono">
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-sm text-slate-200 font-semibold mb-1">{stat.label}</div>
                <div className="text-xs text-slate-400">{stat.description}</div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Administrative Leadership - Badge Cloud */}
        <motion.div
          ref={rolesRef}
          initial={{ opacity: 0, y: 30 }}
          animate={rolesInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold mb-6 flex items-center">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 mr-3">
              <Target className="w-5 h-5" />
            </div>
            Administrative Leadership & Coordination
          </h3>
          
          <div className="flex flex-wrap gap-3">
            {administrativeRoles.map((role, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={rolesInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="px-4 py-2.5 rounded-xl bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-200 shadow-[0_8px_32px_rgba(0,0,0,0.45)] flex items-center gap-2.5 group cursor-default"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:scale-150 transition-transform" />
                <span className="text-sm text-slate-200">{role}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Events & Training Organized - Credential Plaques */}
        <motion.div
          ref={eventsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={eventsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold mb-6 flex items-center">
            <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-400/20 text-violet-400 mr-3">
              <Rocket className="w-5 h-5" />
            </div>
            Industry Training & FDP Programs Organized
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {eventsOrganized.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={eventsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 + index * 0.1 }}
                className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-violet-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className={`text-xs font-mono px-3 py-1 rounded-full ${
                    event.type === 'fdp' 
                      ? 'bg-violet-500/20 text-violet-400 border border-violet-400/30' 
                      : 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/30'
                  } uppercase`}>
                    {event.type}
                  </span>
                  <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/10 to-violet-500/10 border border-cyan-400/20">
                    {event.type === 'fdp' ? <GraduationCap className="w-5 h-5 text-violet-400" /> : <Briefcase className="w-5 h-5 text-cyan-400" />}
                  </div>
                </div>
                
                <h4 className="font-bold text-white mb-4 text-sm leading-tight min-h-[2.5rem]">
                  {event.title}
                </h4>
                
                <div className="space-y-2">
                  {/* Partner Pills with Glow */}
                  <div className="flex flex-wrap gap-1.5">
                    {event.partner.split(' × ').map((partner, i) => (
                      <span 
                        key={i} 
                        className="text-xs px-2 py-1 rounded bg-gradient-to-r from-cyan-500/10 to-violet-500/10 border border-cyan-400/20 text-cyan-400"
                        style={{ boxShadow: '0 0 10px rgba(56, 189, 248, 0.2)' }}
                      >
                        {partner.trim()}
                      </span>
                    ))}
                  </div>
                  {event.audience && (
                    <div className="text-xs text-slate-400 flex items-center gap-1.5">
                      <Users className="w-3 h-3" />
                      Target: {event.audience}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* NPTEL & Professional Certifications - Metallic Badges */}
        <motion.div
          ref={certsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={certsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold mb-6 flex items-center">
            <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500/10 to-slate-400/10 border border-amber-400/20 mr-3">
              <Award className="w-5 h-5 text-amber-400" />
            </div>
            NPTEL & Professional Certifications
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => {
              const isElite = cert.grade === 'Elite'
              const isSilver = cert.grade === 'Silver Medal'
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={certsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className={`bg-white/[0.03] backdrop-blur-xl border hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl ${
                    isElite ? 'border-amber-400/30 bg-gradient-to-br from-amber-500/5 to-transparent' :
                    isSilver ? 'border-slate-400/30 bg-gradient-to-br from-slate-400/5 to-transparent' :
                    'border-white/10 border-l-4 border-l-cyan-400/50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-bold text-white mb-2">{cert.name}</h4>
                      <p className="text-sm text-cyan-400 mb-1">{cert.provider}</p>
                      {cert.duration && (
                        <p className="text-xs text-slate-400">{cert.duration}</p>
                      )}
                    </div>
                    {cert.grade && (
                      <span className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                        isElite 
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-400/40' 
                          : isSilver
                          ? 'bg-slate-400/20 text-slate-300 border border-slate-300/40'
                          : 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/30'
                      }`}
                      style={isElite ? { boxShadow: '0 0 20px rgba(251, 191, 36, 0.4)' } : isSilver ? { boxShadow: '0 0 20px rgba(148, 163, 184, 0.4)' } : {}}
                      >
                        {isElite && <Star className="w-3 h-3" />}
                        {isSilver && <Medal className="w-3 h-3" />}
                        {cert.grade}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 font-mono">{cert.date}</div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* PhD Gallery - Asymmetric Bento Layout */}
        <motion.div
          ref={photosRef}
          initial={{ opacity: 0, y: 30 }}
          animate={photosInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold mb-6 flex items-center">
            <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-400/20 text-violet-400 mr-3">
              <Camera className="w-5 h-5" />
            </div>
            Ph.D. Journey Highlights
          </h3>
          <p className="text-sm text-slate-400 mb-6">Doctoral Defense, Research Milestones & Convocation • MRIIRS Faridabad (2026)</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Large Featured Photo - Left Side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={photosInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 }}
              className="md:col-span-2 md:row-span-2 bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] rounded-xl overflow-hidden group relative aspect-video md:aspect-auto"
            >
              <img
                src="/bhawanamamportfolio/images/phd-1.jpeg"
                alt="Ph.D. Thesis Defense & Viva Voce"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-white/[0.03]"><span class="text-slate-400 text-sm">Ph.D. Photo 1</span></div>';
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-1">
                  <Building className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs text-cyan-400 font-mono">MRIIRS Faridabad</span>
                  <span className="text-xs text-slate-400">• January 2026</span>
                </div>
                <h4 className="text-sm font-semibold text-white">Ph.D. Thesis Defense & Viva Voce • Anomaly-Aware ANPR Deep Learning</h4>
              </div>
            </motion.div>

            {/* Top Right Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={photosInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-violet-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] rounded-xl overflow-hidden group relative aspect-video"
            >
              <img
                src="/bhawanamamportfolio/images/phd-2.jpeg"
                alt="Doctoral Convocation Ceremony"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-white/[0.03]"><span class="text-slate-400 text-sm">Ph.D. Photo 2</span></div>';
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-3 backdrop-blur-sm">
                <div className="flex items-center gap-1.5 mb-1">
                  <GraduationCap className="w-3 h-3 text-violet-400" />
                  <span className="text-xs text-violet-400">Doctoral Convocation • MRIIRS (2026)</span>
                </div>
              </div>
            </motion.div>

            {/* Bottom Right Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={photosInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] rounded-xl overflow-hidden group relative aspect-video"
            >
              <img
                src="/bhawanamamportfolio/images/phd-2.jpeg"
                alt="Deep Learning & Computer Vision Research"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-white/[0.03]"><span class="text-slate-400 text-sm">Ph.D. Photo 3</span></div>';
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-3 backdrop-blur-sm">
                <div className="flex items-center gap-1.5">
                  <Microscope className="w-3 h-3 text-cyan-400" />
                  <span className="text-xs text-cyan-400">Deep Learning & Computer Vision Research</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default StudentImpact
