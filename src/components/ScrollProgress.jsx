import { motion } from 'framer-motion'

const ScrollProgress = ({ currentChapter, totalChapters }) => {
  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
      {/* Chapter Counter */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="glass-card px-3 py-2 rounded-lg font-mono text-xs mb-4"
      >
        <span className="text-cyan-neon text-lg font-bold">0{currentChapter}</span>
        <span className="text-white/40 text-xs"> / 0{totalChapters}</span>
      </motion.div>

      {/* Progress Line */}
      <div className="relative w-0.5 h-48 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-full bg-gradient-to-b from-cyan-neon to-violet-electric rounded-full"
          initial={{ height: '0%' }}
          animate={{ height: `${(currentChapter / totalChapters) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Chapter Dots */}
        {[...Array(totalChapters)].map((_, i) => (
          <div
            key={i}
            className={`absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border transition-all duration-300 ${
              i + 1 <= currentChapter
                ? 'bg-cyan-neon border-cyan-neon scale-125'
                : 'bg-transparent border-white/30'
            }`}
            style={{ top: `${(i / (totalChapters - 1)) * 100}%` }}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      {currentChapter < totalChapters && (
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-3 text-center text-white/40 text-[10px] font-mono"
        >
          SCROLL
          <div className="mt-1">↓</div>
        </motion.div>
      )}
    </div>
  )
}

export default ScrollProgress
