import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { portfolioData } from '../data/portfolioData'
import { Brain, Network, Eye, Car, Search, Settings, Gem, TrendingUp, GraduationCap, Briefcase, BookOpen, Lightbulb } from 'lucide-react'

const AcademicJourney = () => {
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.3 })
  const [researchRef, researchInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [educationRef, educationInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [experienceRef, experienceInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [subjectsRef, subjectsInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  
  const { education, experience, subjects, researchAreas, personal } = portfolioData

  const researchIcons = {
    "Artificial Intelligence": Settings,
    "Deep Learning": Brain,
    "Computer Vision": Eye,
    "ANPR Systems": Car,
    "Anomaly Detection": Search,
    "Machine Learning": Network,
    "Data Mining": Gem,
    "Intelligent Transportation": TrendingUp
  }

  return (
    <div className="relative py-20">
      {/* Max-width container to prevent overlap */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Chapter Header with Ambient Glow */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 relative"
        >
          {/* Ambient glow blur */}
          <div className="absolute -top-20 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -top-20 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
          
          <span className="text-cyan-400 font-mono text-sm uppercase tracking-wider">
            Chapter 02
          </span>
          <h2 className="text-5xl font-bold mt-2 mb-4 relative z-10">
            Academic Journey & <span className="text-gradient">Teaching Philosophy</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mb-8">
            18+ years of transforming students into engineers, backed by continuous research and academic excellence
          </p>
          
          {/* Teaching Philosophy Card - Upgraded Glassmorphism */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl border-l-4 border-l-cyan-400 max-w-3xl"
          >
            <div className="flex items-start space-x-4">
              {/* Icon container */}
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 flex-shrink-0">
                <Lightbulb className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-cyan-400 mb-2">Teaching Philosophy</h3>
                <p className="text-slate-300 leading-relaxed">
                  {personal.teachingPhilosophy}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Research Areas Grid - Icons instead of Emojis */}
        <motion.div
          ref={researchRef}
          initial={{ opacity: 0, y: 30 }}
          animate={researchInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold mb-6 flex items-center">
            <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10 border border-cyan-400/20 text-cyan-400 mr-3">
              <Network className="w-5 h-5" />
            </div>
            Research Expertise
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {researchAreas.map((area, index) => {
              const Icon = researchIcons[area.name] || Settings
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={researchInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-4 rounded-xl text-center group"
                >
                  <div className={`p-3 rounded-xl mb-3 mx-auto w-fit ${
                    area.color === 'cyan' 
                      ? 'bg-cyan-500/10 border border-cyan-400/20 text-cyan-400' 
                      : 'bg-violet-500/10 border border-violet-400/20 text-violet-400'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-sm font-medium text-slate-200">{area.name}</div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Education Timeline - Upgraded Glassmorphism */}
        <motion.div
          ref={educationRef}
          initial={{ opacity: 0, y: 30 }}
          animate={educationInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold mb-8 flex items-center">
            <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-400/20 text-violet-400 mr-3">
              <GraduationCap className="w-5 h-5" />
            </div>
            Educational Background
          </h3>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={educationInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.1 + index * 0.1 }}
                className={`bg-white/[0.03] backdrop-blur-xl border hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl ${
                  index === 0 
                    ? 'border-l-4 border-l-cyan-400 bg-gradient-to-r from-cyan-500/5 to-violet-500/5 border border-cyan-400/30' 
                    : 'border border-white/10 border-l-4 border-l-cyan-400/50'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <div>
                    <h4 className="text-xl font-bold text-cyan-400">{edu.degree}</h4>
                    <p className="text-slate-200">{edu.institution}</p>
                    <p className="text-sm text-slate-400">{edu.location}</p>
                  </div>
                  <div className="text-right mt-2 md:mt-0">
                    <span className="inline-block bg-white/[0.05] backdrop-blur-xl border border-white/10 px-4 py-2 rounded-lg font-mono text-sm text-violet-400">
                      {edu.year}
                    </span>
                  </div>
                </div>
                
                {edu.thesis && (
                  <div className="mt-3 text-sm text-slate-300">
                    <span className="font-semibold text-slate-200">Thesis:</span> {edu.thesis}
                  </div>
                )}
                
                {edu.registration && (
                  <div className="mt-2 text-sm text-slate-400 font-mono">
                    Registration: {edu.registration}
                    {edu.guide && ` | Guide: ${edu.guide}`}
                  </div>
                )}

                {/* Ph.D. Metrics - Glowing Pills */}
                {edu.highlights && (
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {edu.highlights.map((highlight, i) => {
                      const isMetric = highlight.includes('mAP') || highlight.includes('Precision') || highlight.includes('Recall') || highlight.includes('F1-score')
                      return (
                        <div key={i} className={isMetric 
                          ? 'px-3 py-2 rounded-lg bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/30 text-sm text-cyan-300 font-mono shadow-[0_0_15px_rgba(56,189,248,0.3)]'
                          : 'flex items-start space-x-2 text-sm'
                        }>
                          {!isMetric && <span className="text-cyan-400 mt-1">▸</span>}
                          <span className={isMetric ? 'font-semibold' : 'text-slate-300'}>{highlight}</span>
                        </div>
                      )
                    })}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Professional Experience - Glowing Timeline */}
        <motion.div
          ref={experienceRef}
          initial={{ opacity: 0, y: 30 }}
          animate={experienceInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold mb-8 flex items-center">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 mr-3">
              <Briefcase className="w-5 h-5" />
            </div>
            Professional Experience
          </h3>
          <div className="relative">
            {/* Glowing Timeline Line - Gradient */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-violet-400 to-cyan-400" 
                 style={{ boxShadow: '0 0 10px rgba(56, 189, 248, 0.5)' }} />
            
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  animate={experienceInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  className="relative pl-0 md:pl-20"
                >
                  {/* Glowing Timeline Dot */}
                  <div className={`absolute left-0 md:left-[26px] top-6 w-5 h-5 rounded-full border-4 ${
                    exp.type === 'current' 
                      ? 'bg-cyan-400 border-cyan-400 animate-pulse' 
                      : 'bg-violet-400/50 border-violet-400/50'
                  }`} style={{ boxShadow: exp.type === 'current' ? '0 0 15px rgba(56, 189, 248, 0.8)' : '0 0 10px rgba(129, 140, 248, 0.5)' }} />
                  
                  <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <div>
                        <h4 className="text-lg font-bold text-white">{exp.position}</h4>
                        <p className="text-cyan-400">{exp.organization}</p>
                        <p className="text-sm text-slate-400">{exp.location}</p>
                      </div>
                      <div className="mt-2 md:mt-0">
                        <span className={`inline-block px-4 py-2 rounded-lg font-mono text-xs ${
                          exp.type === 'current' 
                            ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/50' 
                            : 'bg-white/[0.05] text-slate-400 border border-white/10'
                        }`}>
                          {exp.period}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Subjects Taught - Interactive Pills */}
        <motion.div
          ref={subjectsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={subjectsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold mb-8 flex items-center">
            <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-400/20 text-violet-400 mr-3">
              <BookOpen className="w-5 h-5" />
            </div>
            Subjects Taught
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {/* B.Tech Programs */}
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl">
              <h4 className="text-lg font-bold text-cyan-400 mb-4">B.Tech. Programs</h4>
              <div className="flex flex-wrap gap-2">
                {subjects.btech.map((subject, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-400/40 text-sm text-slate-200 transition-all duration-200 cursor-default">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
            
            {/* M.Tech Programs */}
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-violet-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl">
              <h4 className="text-lg font-bold text-violet-400 mb-4">M.Tech. Programs</h4>
              <div className="flex flex-wrap gap-2">
                {subjects.mtech.map((subject, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-violet-400/40 text-sm text-slate-200 transition-all duration-200 cursor-default">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
            
            {/* MBA Programs */}
            <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl">
              <h4 className="text-lg font-bold text-cyan-400 mb-4">MBA Programs</h4>
              <div className="flex flex-wrap gap-2">
                {subjects.mba.map((subject, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-cyan-400/40 text-sm text-slate-200 transition-all duration-200 cursor-default">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AcademicJourney
