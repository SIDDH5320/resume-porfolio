import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, Globe, Lock } from 'lucide-react'
import Reveal from './Reveal'
import { projects } from '../data/content'

function LinkIcon({ label }) {
  if (label === 'GitHub') return <Github size={14} />
  if (label === 'Live') return <Globe size={14} />
  return <ArrowUpRight size={14} />
}

export default function Projects() {
  const [active, setActive] = useState(null) // currently expanded project index
  const [hoveredActive, setHoveredActive] = useState(null) // currently hovered header index (for floating card)
  const previewRef = useRef(null)

  // Move the floating thumbnail with the cursor (eased via CSS transition).
  function handleMove(e) {
    const el = previewRef.current
    if (!el) return
    el.style.top = `${e.clientY}px`
    el.style.left = `${e.clientX}px`
  }

  // Handle dynamic cursor accent colors on hover
  const setCursorColors = (color) => {
    if (color) {
      document.documentElement.style.setProperty('--cursor-accent', color)
      document.documentElement.style.setProperty('--cursor-accent-glow', `${color}80`)
      document.documentElement.style.setProperty('--cursor-accent-bg', `${color}1a`)
    } else {
      document.documentElement.style.removeProperty('--cursor-accent')
      document.documentElement.style.removeProperty('--cursor-accent-glow')
      document.documentElement.style.removeProperty('--cursor-accent-bg')
    }
  }

  const current = hoveredActive !== null ? projects[hoveredActive] : null

  return (
    <section id="work" className="section-pad border-t border-line" onMouseMove={handleMove}>
      <div className="container-x px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">Selected Work</p>
          <h2 className="font-display text-5xl md:text-7xl font-extrabold tracking-[-0.03em] mb-6">
            Projects
          </h2>
          <p className="text-muted max-w-2xl mb-14">
            A mix of professional client developments and open-source builds. Client applications are internal / under NDA,
            featuring rich database structures, APIs, and dashboard systems.
          </p>
        </Reveal>

        {/* Dynamic Project Rows */}
        <div className="border-t border-line">
          {projects.map((p, i) => {
            const dimmed = active !== null && active !== i
            const isExpanded = active === i

            return (
              <Reveal key={p.title} delay={i * 0.04}>
                <div
                  onMouseLeave={() => {
                    // Close the project details when mouse leaves the entire project block container
                    setActive(null)
                    setHoveredActive(null)
                    setCursorColors(null)
                  }}
                  className={`group relative border-b border-line transition-all duration-500 ${
                    dimmed ? 'opacity-35' : 'opacity-100'
                  }`}
                >
                  {/* Header Row — Handles floating card display */}
                  <div
                    data-cursor-hover
                    onMouseEnter={() => {
                      setActive(i)
                      setHoveredActive(i)
                      setCursorColors(p.color)
                    }}
                    onMouseLeave={() => {
                      // Hide floating card when leaving the header row specifically
                      setHoveredActive(null)
                    }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline py-7 md:py-9 cursor-pointer"
                  >
                    <div className="md:col-span-1 hidden md:block text-sm font-mono text-muted">
                      0{i + 1}
                    </div>
                    <h3 className="md:col-span-7 font-display text-3xl md:text-5xl font-semibold tracking-[-0.02em] transition-all duration-500 group-hover:md:translate-x-3" style={{ color: isExpanded ? p.color : 'inherit' }}>
                      {p.title}
                    </h3>
                    <div className="md:col-span-3 text-muted">{p.category}</div>
                    <div className="md:col-span-1 flex items-center justify-start md:justify-end gap-1.5 text-xs text-muted">
                      {p.type.includes('Internal') ? <Lock size={12} className="text-muted/60" /> : <Globe size={12} className="text-accent" />}
                    </div>
                  </div>

                  {/* Enhanced Detailed Accordion Section */}
                  <div 
                    className="md:col-span-12 grid transition-all duration-500 ease-out"
                    style={{
                      gridTemplateRows: isExpanded ? '1fr' : '0fr',
                      opacity: isExpanded ? 1 : 0
                    }}
                    onMouseEnter={() => {
                      // Make sure hover-card remains hidden while mouse is inside details block
                      setHoveredActive(null)
                      setCursorColors(p.color)
                    }}
                  >
                    <div className="overflow-hidden">
                      <div className="pt-6 pb-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 border-t border-line/50 mt-1">
                        {/* Left Info: Overview & Tech Tags */}
                        <div className="md:col-span-7 flex flex-col gap-5">
                          <div>
                            <h4 className="text-xs uppercase tracking-[0.20em] text-muted mb-2 font-semibold">Project Overview</h4>
                            <p className="text-paper/80 text-base leading-relaxed">{p.blurb}</p>
                          </div>
                          <div>
                            <h4 className="text-xs uppercase tracking-[0.20em] text-muted mb-3 font-semibold">Technologies Utilized</h4>
                            <div className="flex flex-wrap gap-2">
                              {p.tags.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-md border border-line bg-white/[0.02] px-3 py-1.5 text-xs text-paper/90 font-mono transition-all duration-300 hover:border-paper/40"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Right Info: Role, Year, and Impacts */}
                        <div className="md:col-span-5 flex flex-col gap-5 md:border-l md:border-line md:pl-8">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-xs uppercase tracking-[0.20em] text-muted mb-1 font-semibold">Role</h4>
                              <p className="text-sm font-semibold text-paper" style={{ color: p.color }}>{p.role}</p>
                            </div>
                            <div>
                              <h4 className="text-xs uppercase tracking-[0.20em] text-muted mb-1 font-semibold">Timeline / Year</h4>
                              <p className="text-sm font-semibold text-paper">{p.year}</p>
                            </div>
                          </div>

                          {p.impact && p.impact.length > 0 && (
                            <div>
                              <h4 className="text-xs uppercase tracking-[0.20em] text-muted mb-2 font-semibold">Key Achievements & Impact</h4>
                              <ul className="flex flex-col gap-2.5">
                                {p.impact.map((imp, idx) => (
                                  <li key={idx} className="flex items-start gap-2.5 text-sm text-paper/85 leading-relaxed">
                                    <span className="mt-1.5 flex h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: p.color || '#0099ff' }} />
                                    {imp}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {p.links.length > 0 && (
                            <div className="pt-2">
                              <h4 className="text-xs uppercase tracking-[0.20em] text-muted mb-3 font-semibold font-sans">Project Links</h4>
                              <div className="flex flex-wrap gap-4">
                                {p.links.map((l) => (
                                  <a
                                    key={l.href}
                                    href={l.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-lg bg-white/[0.04] border border-line px-4 py-2 text-sm text-paper hover:bg-white/[0.08] hover:border-paper transition-all duration-300 shadow-sm"
                                  >
                                    <LinkIcon label={l.label} />
                                    {l.label}
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>

      {/* Floating high-end Spec Card (Offset dynamically to avoid overlapping cursor) */}
      <div
        ref={previewRef}
        className="pointer-events-none fixed z-40 hidden md:block translate-x-8 -translate-y-1/2"
        style={{ top: 0, left: 0, transition: 'top .20s ease-out, left .20s ease-out' }}
      >
        <AnimatePresence>
          {current && (
            <motion.div
              key={current.title}
              initial={{ opacity: 0, scale: 0.90, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.90, y: 10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="w-80 rounded-xl overflow-hidden backdrop-blur-md bg-ink/75 border border-line shadow-2xl p-5 flex flex-col gap-4"
              style={{
                boxShadow: `0 20px 40px rgba(0, 0, 0, 0.5), 0 0 30px ${current.color}15`,
                borderColor: `${current.color}40`
              }}
            >
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] uppercase tracking-[0.2em] px-2 py-0.5 rounded" style={{ backgroundColor: `${current.color}20`, color: current.color }}>
                    {current.category}
                  </span>
                  <span className="text-[10px] text-muted font-mono">{current.year}</span>
                </div>
                <h4 className="font-display text-lg font-bold text-paper leading-snug">
                  {current.title}
                </h4>
              </div>

              <div className="border-t border-line/40 my-1" />

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[10px] text-muted uppercase block tracking-wider">Role</span>
                  <span className="font-medium text-paper/90">{current.role}</span>
                </div>
                <div>
                  <span className="text-[10px] text-muted uppercase block tracking-wider">Type</span>
                  <span className="font-medium text-paper/90">{current.type}</span>
                </div>
              </div>

              {current.impact && current.impact.length > 0 && (
                <div className="bg-white/[0.02] p-2.5 rounded-lg border border-line/20">
                  <span className="text-[9px] text-muted uppercase block tracking-wider mb-1">Highlight</span>
                  <p className="text-xs text-paper/85 leading-normal italic">
                    &ldquo;{current.impact[0]}&rdquo;
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

