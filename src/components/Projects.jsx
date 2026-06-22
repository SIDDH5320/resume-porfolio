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
  const [active, setActive] = useState(null) // hovered project index
  const previewRef = useRef(null)

  // Move the floating thumbnail with the cursor (eased via CSS transition).
  function handleMove(e) {
    const el = previewRef.current
    if (!el) return
    el.style.top = `${e.clientY}px`
    el.style.left = `${e.clientX}px`
  }

  const current = active !== null ? projects[active] : null

  return (
    <section id="work" className="section-pad border-t border-line" onMouseMove={handleMove}>
      <div className="container-x px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">Selected Work</p>
          <h2 className="font-display text-5xl md:text-7xl font-extrabold tracking-[-0.03em] mb-6">
            Projects
          </h2>
          <p className="text-muted max-w-2xl mb-14">
            A mix of client work and personal builds. Client projects are internal / under NDA,
            so they&apos;re described rather than shown.
          </p>
        </Reveal>

        {/* Billie-style hover list */}
        <div className="border-t border-line">
          {projects.map((p, i) => {
            const dimmed = active !== null && active !== i
            return (
              <Reveal key={p.title} delay={i * 0.04}>
                <div
                  data-cursor-hover
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  className={`group relative grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline py-7 md:py-9 border-b border-line transition-all duration-500 ${
                    dimmed ? 'opacity-35' : 'opacity-100'
                  }`}
                >
                  <div className="md:col-span-1 hidden md:block text-sm text-muted">
                    0{i + 1}
                  </div>
                  <h3 className="md:col-span-7 font-display text-3xl md:text-5xl font-semibold tracking-[-0.02em] transition-transform duration-500 group-hover:md:translate-x-3">
                    {p.title}
                  </h3>
                  <div className="md:col-span-3 text-muted">{p.category}</div>
                  <div className="md:col-span-1 flex items-center justify-start md:justify-end gap-1.5 text-xs text-muted">
                    {p.type.includes('Internal') ? <Lock size={12} /> : <Globe size={12} />}
                  </div>

                  {/* details revealed on hover (description, tags, links) */}
                  <div className="md:col-span-12 grid transition-all duration-500 ease-out grid-rows-[0fr] group-hover:grid-rows-[1fr] opacity-0 group-hover:opacity-100">
                    <div className="overflow-hidden">
                      <div className="pt-5 flex flex-col gap-4 md:max-w-3xl">
                        <p className="text-paper/75">{p.blurb}</p>
                        <div className="flex flex-wrap gap-2">
                          {p.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-line px-2.5 py-1 text-xs text-muted"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        {p.links.length > 0 && (
                          <div className="flex flex-wrap gap-4">
                            {p.links.map((l) => (
                              <a
                                key={l.href}
                                href={l.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm text-paper hover:text-accent transition-colors"
                              >
                                <LinkIcon label={l.label} />
                                {l.label}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>

      {/* Floating thumbnail that follows the cursor (replaces NDA screenshots) */}
      <div
        ref={previewRef}
        className="pointer-events-none fixed z-40 hidden md:block"
        style={{ top: 0, left: 0, transition: 'top .25s ease, left .25s ease' }}
      >
        <AnimatePresence>
          {current && (
            <motion.div
              key={current.title}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="-translate-x-1/2 -translate-y-1/2 w-72 h-44 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center p-6"
              style={{
                background: `linear-gradient(135deg, ${current.thumb[0]}, ${current.thumb[1]})`,
              }}
            >
              <div className="text-center">
                <p className="font-display text-xl font-bold text-white leading-tight drop-shadow">
                  {current.title}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/80">
                  {current.category}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
