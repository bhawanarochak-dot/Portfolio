import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { portfolioData } from '../data/portfolioData'
import { Award, Star, Medal, Trophy, Users, MapPin, Building2, Mail, ExternalLink, Copy, Check, GraduationCap, Microscope, BookOpen, Globe, Sparkles } from 'lucide-react'
import { useState } from 'react'

const AwardsContact = () => {
  const [headerRef, headerInView] = useInView({ triggerOnce: true, threshold: 0.3 })
  const [awardsRef, awardsInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [membersRef, membersInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [contactRef, contactInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  
  const { awards, personal } = portfolioData
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative py-20 pb-10">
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
            Chapter 05 — Recognition & Leadership
          </span>
          <h2 className="text-5xl font-bold mt-2 mb-4">
            Awards, Leadership & <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Recognition for excellence in teaching, research, and academic leadership
          </p>
        </motion.div>

        {/* Awards & Achievements - 4-Column Trophy Showcase */}
        <motion.div
          ref={awardsRef}
          initial={{ opacity: 0, y: 30 }}
          animate={awardsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold mb-6 flex items-center">
            <div className="p-2 rounded-xl bg-gradient-to-br from-amber-500/10 to-cyan-500/10 border border-amber-400/20 text-amber-400 mr-3">
              <Trophy className="w-5 h-5" />
            </div>
            Awards & Achievements
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {awards.map((award, index) => {
              const isElite = award.type === 'elite'
              const isMedal = award.type === 'medal'
              const isBestCounsellor = award.title === 'Best Counsellor Award'
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={awardsInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  className={`bg-white/[0.03] backdrop-blur-xl border hover:scale-105 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl ${
                    isElite ? 'border-amber-400/40 bg-gradient-to-br from-amber-500/5 to-transparent' :
                    isMedal ? 'border-slate-400/40 bg-gradient-to-br from-slate-400/5 to-transparent' :
                    isBestCounsellor ? 'border-cyan-400/40 bg-gradient-to-br from-cyan-500/5 to-transparent' :
                    'border-violet-400/40 bg-gradient-to-br from-violet-500/5 to-transparent'
                  }`}
                  style={
                    isElite ? { boxShadow: '0 0 30px rgba(251, 191, 36, 0.3)' } :
                    isMedal ? { boxShadow: '0 0 30px rgba(148, 163, 184, 0.3)' } :
                    isBestCounsellor ? { boxShadow: '0 0 30px rgba(56, 189, 248, 0.2)' } :
                    { boxShadow: '0 0 30px rgba(139, 92, 246, 0.2)' }
                  }
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className={`text-xs font-mono px-3 py-1 rounded-full flex items-center gap-1.5 uppercase ${
                      isElite ? 'bg-amber-500/20 text-amber-400 border border-amber-400/40' :
                      isMedal ? 'bg-slate-400/20 text-slate-300 border border-slate-300/40' :
                      isBestCounsellor ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/40' :
                      'bg-violet-500/20 text-violet-400 border border-violet-400/40'
                    }`}>
                      {isElite && <Star className="w-3 h-3" />}
                      {isMedal && <Medal className="w-3 h-3" />}
                      {isBestCounsellor && 'Departmental Award'}
                      {!isElite && !isMedal && !isBestCounsellor && 'Teaching Award'}
                      {isElite && 'Elite • 2026'}
                      {isMedal && 'Silver Medal • 2024'}
                    </span>
                  </div>
                  
                  <h4 className="font-bold text-white mb-2 text-base leading-tight">
                    {award.title}
                  </h4>
                  
                  <p className="text-sm text-slate-400 leading-relaxed">{award.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Professional Memberships - 2-Column Consolidated */}
        <motion.div
          ref={membersRef}
          initial={{ opacity: 0, y: 30 }}
          animate={membersInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold mb-6 flex items-center">
            <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-400/20 text-violet-400 mr-3">
              <Users className="w-5 h-5" />
            </div>
            Professional Memberships & Institutional Roles
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* IAENG Membership */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={membersInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-violet-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-400/20 flex-shrink-0">
                  <Globe className="w-6 h-6 text-violet-400" />
                </div>
                <div className="flex-1">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-violet-500/20 text-violet-400 border border-violet-400/30 uppercase mb-2 inline-block">
                    International Association
                  </span>
                  <h4 className="font-bold text-white text-lg mb-2">International Association of Engineers (IAENG)</h4>
                </div>
              </div>
              <div className="px-4 py-3 rounded-lg bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-400/20">
                <div className="text-violet-300 font-mono text-sm font-semibold mb-1">
                  Member ID: 556217 • Since 11 March 2026
                </div>
                <div className="text-xs text-slate-400 mt-1">Global network of engineering professionals and academic researchers.</div>
              </div>
            </motion.div>

            {/* Innovation Ambassador - Consolidated */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={membersInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.45)] p-6 rounded-xl"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="flex-1">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-400/30 uppercase mb-2 inline-block">
                    MoE Innovation Ambassador • 2025–26
                  </span>
                  <h4 className="font-bold text-white text-lg mb-2">Innovation Ambassador — Ministry of Education (MoE) & AICTE</h4>
                </div>
              </div>
              <div className="space-y-2">
                <div className="px-3 py-2 rounded-lg bg-cyan-500/5 border border-cyan-400/20 flex items-center justify-between text-sm">
                  <span className="text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    Foundation Level
                  </span>
                  <span className="text-cyan-400 font-mono text-xs">16 sessions | 30 hours</span>
                </div>
                <div className="px-3 py-2 rounded-lg bg-cyan-500/5 border border-cyan-400/20 flex items-center justify-between text-sm">
                  <span className="text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    Advanced Level
                  </span>
                  <span className="text-cyan-400 font-mono text-xs">16 sessions | 30 hours</span>
                </div>
                <div className="px-3 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500/10 to-violet-500/10 border border-cyan-400/30 flex items-center justify-between text-sm">
                  <span className="text-white font-semibold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    Reskilling Level
                  </span>
                  <span className="text-cyan-400 font-mono font-bold text-xs">21 sessions | 21 hours</span>
                </div>
              </div>
              <div className="mt-3 px-3 py-2 rounded-lg bg-white/[0.04] border border-cyan-400/20 text-xs text-slate-300 text-center font-mono">
                81 Total Contact Hours • Certified Innovation Leader
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Contact & Research Profiles - Compact 2-Column Bento Hub */}
        <motion.div
          ref={contactRef}
          initial={{ opacity: 0, y: 30 }}
          animate={contactInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)] rounded-2xl overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5 pointer-events-none" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Left Column - Contact Info */}
              <div className="lg:col-span-5 p-8 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-400/20">
                    <Mail className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="text-2xl font-bold">Let's Connect</h3>
                </div>
                <p className="text-slate-400 text-sm mb-6">
                  Interested in research collaboration, academic consultation, or guest lectures? I'd love to hear from you.
                </p>

                <div className="space-y-3 mb-6">
                  {/* Email with Copy Button */}
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.04] border border-white/10 group hover:border-cyan-400/30 transition-all">
                    <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <a 
                        href={`mailto:${personal.email}`}
                        className="text-white hover:text-cyan-400 transition-colors text-sm block truncate"
                      >
                        {personal.email}
                      </a>
                    </div>
                    <button
                      onClick={copyEmail}
                      className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400/40 transition-all flex-shrink-0"
                      title="Copy Email"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                    </button>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.04] border border-white/10">
                    <MapPin className="w-4 h-4 text-violet-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">{personal.location}</span>
                  </div>

                  {/* Institution */}
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.04] border border-white/10">
                    <Building2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">Manav Rachna University</span>
                  </div>
                </div>

                {/* Social Links - Horizontal Buttons */}
                <div className="pt-4 border-t border-white/10">
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-3 font-mono">Professional Networks</div>
                  <div className="flex gap-2">
                    <a
                      href={personal.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 p-3 rounded-lg bg-blue-500/10 border border-blue-400/30 hover:border-blue-400/60 hover:bg-blue-500/15 transition-all group"
                    >
                      <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                      <span className="text-xs text-blue-400 font-medium">LinkedIn</span>
                      <ExternalLink className="w-3 h-3 text-blue-400/60" />
                    </a>
                    <a
                      href={personal.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 p-3 rounded-lg bg-sky-500/10 border border-sky-400/30 hover:border-sky-400/60 hover:bg-sky-500/15 transition-all group"
                    >
                      <svg className="w-4 h-4 text-sky-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                      <span className="text-xs text-sky-400 font-medium">Twitter / X</span>
                      <ExternalLink className="w-3 h-3 text-sky-400/60" />
                    </a>
                    <a
                      href={`mailto:${personal.email}`}
                      className="flex-1 flex items-center justify-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-400/30 hover:border-red-400/60 hover:bg-red-500/15 transition-all group"
                    >
                      <Mail className="w-4 h-4 text-red-400" />
                      <span className="text-xs text-red-400 font-medium">Email</span>
                      <ExternalLink className="w-3 h-3 text-red-400/60" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column - Research Profiles Grid */}
              <div className="lg:col-span-7 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-400/20">
                    <GraduationCap className="w-5 h-5 text-violet-400" />
                  </div>
                  <h4 className="text-xl font-semibold">Research & Academic Profiles</h4>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* ORCID */}
                  <a
                    href={personal.orcidUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-green-400/40 transition-all duration-200 p-4 rounded-lg group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2 rounded-lg bg-green-500/10 border border-green-400/20">
                        <Microscope className="w-5 h-5 text-green-400" />
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-green-400 transition-colors" />
                    </div>
                    <div className="font-semibold text-white group-hover:text-green-400 transition-colors mb-1 text-sm">ORCID Profile</div>
                    <div className="text-xs text-slate-400 font-mono bg-white/[0.03] px-2 py-1 rounded border border-green-400/20 inline-block">
                      {personal.orcid}
                    </div>
                    <div className="text-xs text-green-400/60 mt-2 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-green-400"></span>
                      Verified Researcher
                    </div>
                  </a>

                  {/* Google Scholar */}
                  <a
                    href={personal.googleScholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-blue-400/40 transition-all duration-200 p-4 rounded-lg group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-400/20">
                        <GraduationCap className="w-5 h-5 text-blue-400" />
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                    </div>
                    <div className="font-semibold text-white group-hover:text-blue-400 transition-colors mb-1 text-sm">Google Scholar</div>
                    <div className="text-xs text-slate-400">View Citations & Publications</div>
                  </a>

                  {/* ResearchGate */}
                  <a
                    href={personal.researchgate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-teal-400/40 transition-all duration-200 p-4 rounded-lg group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2 rounded-lg bg-teal-500/10 border border-teal-400/20">
                        <Users className="w-5 h-5 text-teal-400" />
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-teal-400 transition-colors" />
                    </div>
                    <div className="font-semibold text-white group-hover:text-teal-400 transition-colors mb-1 text-sm">ResearchGate</div>
                    <div className="text-xs text-slate-400">Research Network & Collaborations</div>
                  </a>

                  {/* Shodhgangotri */}
                  <a
                    href={personal.shodhgangotri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-orange-400/40 transition-all duration-200 p-4 rounded-lg group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2 rounded-lg bg-orange-500/10 border border-orange-400/20">
                        <BookOpen className="w-5 h-5 text-orange-400" />
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-orange-400 transition-colors" />
                    </div>
                    <div className="font-semibold text-white group-hover:text-orange-400 transition-colors mb-1 text-sm">Shodhgangotri</div>
                    <div className="text-xs text-slate-400">Ph.D. Synopsis Repository</div>
                  </a>

                  {/* University Profile */}
                  <a
                    href={personal.universityProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-purple-400/40 transition-all duration-200 p-4 rounded-lg group sm:col-span-2"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-400/20">
                        <Building2 className="w-5 h-5 text-purple-400" />
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-purple-400 transition-colors" />
                    </div>
                    <div className="font-semibold text-white group-hover:text-purple-400 transition-colors mb-1 text-sm">MRU University Profile</div>
                    <div className="text-xs text-slate-400">Manav Rachna University Faculty Directory</div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer - Compact (outside max-w container for full width) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={contactInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center py-10 border-t border-white/5"
      >
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-xl">
          <span className="text-slate-300 text-sm font-mono">B.Tech CSE</span>
          <span className="w-1 h-1 rounded-full bg-cyan-400"></span>
          <span className="text-slate-300 text-sm font-mono">Faculty Competition Entry</span>
          <span className="w-1 h-1 rounded-full bg-cyan-400"></span>
          <span className="text-slate-300 text-sm font-mono">2026</span>
        </div>
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="text-slate-500 text-xs">Manav Rachna University</span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-500 text-xs">All Rights Reserved © 2026</span>
        </div>
        <div className="mt-2 text-slate-600 text-xs">
          Crafted with passion for academic excellence • Dr. Bhawana Srivastava
        </div>
      </motion.div>
    </div>
  )
}

export default AwardsContact
