import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { portfolioData } from '../data/portfolioData'
import { Microscope, Lightbulb, FileText, Award, ExternalLink, BookOpen, Users } from 'lucide-react'

const ResearchPublications = () => {
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.3 })
  const [currentRef, currentInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [publicationsRef, publicationsInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [patentsRef, patentsInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [activeTab, setActiveTab] = useState('all')
  const { publications, communicatedPapers, patents, personal } = portfolioData

  const filterPublications = () => {
    if (activeTab === 'all') return publications
    return publications.filter(pub => pub.type === activeTab)
  }

  const filteredPubs = filterPublications()
  const featuredPaper = filteredPubs[0]
  const restPapers = filteredPubs.slice(1)

  return (
    <div className="relative py-20">
      {/* Max-width container */}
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
            Chapter 03
          </span>
          <h2 className="text-5xl font-bold mt-2 mb-4 relative z-10">
            Research, Publications & <span className="text-gradient">Patents</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mb-8">
            Cutting-edge research in AI, Deep Learning, and Intelligent Transportation Systems
          </p>

          {/* Top Row - Current Research Focus + Research Profiles & Metrics */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Current Research Focus */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl border-l-4 border-l-cyan-400"
            >
              <div className="flex items-start space-x-4">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 flex-shrink-0">
                  <Microscope className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-cyan-400 mb-2">Current Research Focus</h3>
                  <p className="text-slate-300 leading-relaxed text-sm">
                    {personal.currentResearchFocus}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Research Profiles & Impact Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-violet-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-400/20 text-violet-400 flex-shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-violet-400 mb-3">Research Profiles & Impact</h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <a 
                      href={personal.orcidUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-400/30 text-green-400 text-xs font-mono hover:border-green-400/60 transition-all duration-200 flex items-center gap-1"
                    >
                      ORCID: {personal.orcid.slice(-4)} <ExternalLink className="w-3 h-3" />
                    </a>
                    <a 
                      href={personal.googleScholar}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-400/30 text-blue-400 text-xs hover:border-blue-400/60 transition-all duration-200 flex items-center gap-1"
                    >
                      Google Scholar Verified <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center p-2 rounded-lg bg-cyan-500/10 border border-cyan-400/20">
                      <div className="text-2xl font-bold text-cyan-400 font-mono">{patents.length}</div>
                      <div className="text-xs text-slate-400">Published Patents</div>
                    </div>
                    <div className="text-center p-2 rounded-lg bg-violet-500/10 border border-violet-400/20">
                      <div className="text-2xl font-bold text-violet-400 font-mono">{publications.length}+</div>
                      <div className="text-xs text-slate-400">Research Papers</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Patents Section - 3-Column Bento Grid */}
        <motion.div
          ref={currentRef}
          initial={{ opacity: 0, y: 30 }}
          animate={currentInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold flex items-center">
              <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 mr-3">
                <Lightbulb className="w-5 h-5" />
              </div>
              Published Patents
              <span className="ml-3 text-sm glass-card px-3 py-1 rounded-full text-cyan-400 font-mono bg-cyan-500/10 border border-cyan-400/20">
                {patents.length} Patents
              </span>
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {patents.map((patent, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={currentInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-5 rounded-xl group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-xs font-mono px-2 py-1 rounded ${
                    patent.status === 'Published' 
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/30' 
                      : 'bg-violet-500/20 text-violet-400 border border-violet-400/30'
                  }`}>
                    {patent.status}
                  </span>
                  <div className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-400/20">
                    <Lightbulb className="w-4 h-4 text-amber-400" />
                  </div>
                </div>
                
                <h4 className="font-bold text-white mb-3 leading-tight group-hover:text-cyan-400 transition-colors">
                  {patent.title}
                </h4>
                
                <p className="text-xs text-slate-400 mb-3 leading-relaxed">{patent.inventors}</p>
                
                <div className="text-xs text-slate-500 font-mono space-y-1 pt-3 border-t border-white/5">
                  {patent.applicationNo && <div>App: {patent.applicationNo}</div>}
                  {patent.certificationNo && <div>Cert: {patent.certificationNo}</div>}
                  <div className="text-cyan-400">{patent.publishDate || patent.issueDate}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Communicated Papers - 3-Column Bento Grid */}
        <motion.div
          ref={publicationsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={publicationsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold flex items-center">
              <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-400/20 text-violet-400 mr-3">
                <Users className="w-5 h-5" />
              </div>
              Communicated & Under Review
              <span className="ml-3 text-sm glass-card px-3 py-1 rounded-full text-violet-400 font-mono bg-violet-500/10 border border-violet-400/20">
                {communicatedPapers.length} Papers
              </span>
            </h3>
          </div>
          <p className="text-sm text-slate-400 mb-6">Peer-reviewed research and scholarly works currently in advanced stages of review and acceptance</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {communicatedPapers.map((paper, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={publicationsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-5 rounded-xl"
              >
                <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                  <span className={`text-xs font-mono px-2 py-1 rounded ${
                    paper.status === 'Accepted' 
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-400/30' 
                      : 'bg-amber-500/20 text-amber-400 border border-amber-400/30'
                  }`}>
                    {paper.status}
                  </span>
                  {paper.indexed && (
                    <span className="text-xs glass-card px-2 py-1 rounded text-slate-400 font-mono bg-white/[0.02] border border-white/10">
                      {paper.indexed}
                    </span>
                  )}
                </div>
                
                <h4 className="font-bold text-white mb-3 leading-tight text-sm">
                  {paper.title}
                </h4>
                
                <p className="text-xs text-slate-400 mb-3">{paper.authors}</p>
                
                {paper.conference && (
                  <div className="mt-auto pt-3 border-t border-white/5">
                    <div className="flex items-center gap-1.5 text-xs text-cyan-400">
                      <BookOpen className="w-3 h-3" />
                      {paper.conference}
                    </div>
                  </div>
                )}
                {paper.type && (
                  <div className="mt-2">
                    <span className="text-xs px-2 py-1 rounded bg-violet-500/10 border border-violet-400/20 text-violet-400">
                      {paper.type}
                    </span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Publications Section - Featured + 2-Column Grid */}
        <motion.div
          ref={patentsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={patentsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold flex items-center">
              <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 mr-3">
                <FileText className="w-5 h-5" />
              </div>
              Published Research Papers
            </h3>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-3 mb-8">
            {[
              { id: 'all', label: 'All Papers', count: publications.length },
              { id: 'journal', label: 'Journal', count: publications.filter(p => p.type === 'journal').length },
              { id: 'conference', label: 'Conference', count: publications.filter(p => p.type === 'conference').length },
              { id: 'book-chapter', label: 'Book Chapter', count: publications.filter(p => p.type === 'book-chapter').length }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 rounded-lg font-mono text-sm transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white border border-cyan-400/50'
                    : 'bg-white/[0.03] border border-white/10 text-slate-400 hover:border-cyan-400/40'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>

          {/* Featured Paper - Full Width Spotlight */}
          {featuredPaper && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={patentsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="bg-white/[0.03] backdrop-blur-xl border border-cyan-400/30 hover:border-cyan-400/50 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-8 rounded-xl mb-6 bg-gradient-to-br from-cyan-500/5 to-violet-500/5"
            >
              <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-400/30 uppercase tracking-wider">
                    Featured Research
                  </span>
                  <span className={`text-xs font-mono px-3 py-1.5 rounded-full ${
                    featuredPaper.type === 'journal' ? 'bg-blue-500/20 text-blue-400 border border-blue-400/30' :
                    featuredPaper.type === 'conference' ? 'bg-violet-500/20 text-violet-400 border border-violet-400/30' :
                    'bg-green-500/20 text-green-400 border border-green-400/30'
                  } uppercase`}>
                    {featuredPaper.type}
                  </span>
                  {featuredPaper.indexed && (
                    <span className="text-xs px-2 py-1 rounded bg-white/[0.05] border border-white/10 text-slate-400 font-mono">
                      ● {featuredPaper.indexed}
                    </span>
                  )}
                </div>
                <span className="text-sm font-mono text-cyan-400">{featuredPaper.date}</span>
              </div>
              
              <h4 className="text-2xl font-bold text-white mb-3 leading-tight">{featuredPaper.title}</h4>
              <p className="text-sm text-cyan-400 mb-4">{featuredPaper.authors}</p>
              
              <div className="text-sm text-slate-300 mb-4">
                {featuredPaper.journal && <div className="mb-2 font-semibold">{featuredPaper.journal}</div>}
                {featuredPaper.conference && <div className="mb-2 font-semibold">{featuredPaper.conference}</div>}
                {featuredPaper.publisher && <div className="text-xs text-slate-400">{featuredPaper.publisher}</div>}
              </div>
              
              <div className="text-xs text-slate-500 font-mono flex flex-wrap gap-3 pt-4 border-t border-white/10">
                {featuredPaper.volume && <span>{featuredPaper.volume}</span>}
                {featuredPaper.pages && <span>{featuredPaper.pages}</span>}
                {featuredPaper.issn && <span>ISSN: {featuredPaper.issn}</span>}
                {featuredPaper.doi && <span>DOI: {featuredPaper.doi}</span>}
              </div>
            </motion.div>
          )}

          {/* Rest of Papers - 2-Column Grid */}
          <div className="grid md:grid-cols-2 gap-5">
            {restPapers.map((pub, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={patentsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.05 }}
                className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl"
              >
                <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                  <span className={`text-xs font-mono px-2 py-1 rounded ${
                    pub.type === 'journal' ? 'bg-blue-500/20 text-blue-400 border border-blue-400/30' :
                    pub.type === 'conference' ? 'bg-violet-500/20 text-violet-400 border border-violet-400/30' :
                    'bg-green-500/20 text-green-400 border border-green-400/30'
                  } uppercase`}>
                    {pub.type}
                  </span>
                  {pub.indexed && (
                    <span className="text-xs px-2 py-1 rounded bg-white/[0.05] border border-white/10 text-slate-400 font-mono">
                      {pub.indexed}
                    </span>
                  )}
                </div>
                
                <h4 className="text-lg font-bold text-white mb-2 leading-tight">{pub.title}</h4>
                <p className="text-sm text-cyan-400 mb-3">{pub.authors}</p>
                
                <div className="text-sm text-slate-300 mb-4">
                  {pub.journal && <div className="mb-1">{pub.journal}</div>}
                  {pub.conference && <div className="mb-1">{pub.conference}</div>}
                  {pub.book && <div className="mb-1">{pub.book}</div>}
                  {pub.publisher && <div className="text-xs text-slate-400">{pub.publisher}</div>}
                </div>
                
                <div className="text-xs text-slate-500 font-mono flex flex-col gap-1 pt-3 border-t border-white/5">
                  <div className="flex justify-between">
                    <span>{pub.date}</span>
                    {pub.pages && <span>{pub.pages}</span>}
                  </div>
                  {(pub.volume || pub.issn) && (
                    <div className="text-slate-600">
                      {pub.volume && <span>{pub.volume} </span>}
                      {pub.issn && <span>• ISSN: {pub.issn}</span>}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ResearchPublications
