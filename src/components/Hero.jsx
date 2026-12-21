import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { portfolioData } from '../data/portfolioData'
import { Clock, FileText, Users, Lightbulb, ArrowRight } from 'lucide-react'
import { NeuralSphereCanvas } from './NeuralSphereCanvas'

const Hero = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const { personal, stats } = portfolioData

  const statIcons = [Clock, FileText, Users, Lightbulb]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden pt-32">
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 items-center relative z-10"
      >
        {/* Left Column - Content */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl lg:text-6xl font-bold mb-3 leading-tight">
              Dr. Bhawana Srivastava
            </h1>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-1">
            <h2 className="text-xl lg:text-2xl text-cyan-400 font-semibold">
              {personal.title}
            </h2>
            <p className="text-lg text-slate-300">{personal.subtitle}</p>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-slate-400 leading-relaxed max-w-xl text-base pt-2"
          >
            {personal.impactSummary}
          </motion.p>

          {/* Stats Grid - 2x2 Bento with Icons */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 max-w-xl">
            {stats.map((stat, index) => {
              const Icon = statIcons[index]
              return (
                <div
                  key={index}
                  className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 p-5 rounded-xl group"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/10 to-violet-500/10 border border-cyan-400/20 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gradient font-mono mb-1">
                        {stat.value}
                      </div>
                      <div className="text-xs text-slate-400">{stat.label}</div>
                    </div>
                  </div>
                </div>
              )
            })}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
            <a
              href={personal.shodhgangotri}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-medium hover:shadow-[0_0_30px_rgba(56,189,248,0.4)] transition-all duration-300 group"
            >
              <span>View Shodhgangotri Synopsis</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <button
              onClick={() => document.getElementById('research')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 text-slate-300 font-medium transition-all duration-300"
            >
              Explore Research
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <span>LinkedIn</span>
            </a>
            <span className="text-white/20">|</span>
            <a
              href={personal.researchgate}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2"
            >
              <Lightbulb className="w-4 h-4" />
              <span>ResearchGate</span>
            </a>
            <span className="text-white/20">|</span>
            <a
              href={personal.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <span>Twitter / X</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column - Portrait with 3D Neural Sphere */}
        <motion.div
          variants={itemVariants}
          className="relative flex items-center justify-center h-[550px]"
        >
          {/* 3D Rotating Fibonacci Neural Network Sphere - Behind Portrait */}
          <div className="absolute inset-0 flex items-center justify-center z-0">
            <NeuralSphereCanvas />
          </div>

          {/* Portrait Image - On top, larger size */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative z-10"
          >
            <img
              src={personal.photo}
              alt={personal.name}
              className="w-auto h-[550px] object-contain"
              style={{
                filter: 'drop-shadow(0 0 35px rgba(56, 189, 248, 0.25))',
                maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
              }}
              onError={(e) => {
                e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0ibW9ub3NwYWNlIiBmb250LXNpemU9IjE2IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMykiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Qb3J0cmFpdDwvdGV4dD48L3N2Zz4='
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 cursor-pointer"
        onClick={() => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-cyan-400 text-3xl"
        >
          ↓
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Hero
