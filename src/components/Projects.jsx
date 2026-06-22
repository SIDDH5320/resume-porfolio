import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Globe, Lock } from 'lucide-react'
import Reveal from './Reveal'
import { projects } from '../data/content'

function LinkIcon({ label }) {
  if (label === 'GitHub') return <Github size={15} />
  if (label === 'Live') return <Globe size={15} />
  return <ArrowUpRight size={15} />
}

export default function Projects() {
  return (
    <section id="work" className="section-pad border-t border-line">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-4">Selected Work</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight mb-4">
            Projects
          </h2>
          <p className="text-muted max-w-2xl mb-16">
            A mix of client work and personal builds. Client projects are internal / under NDA,
            so they&apos;re described rather than shown.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08}>
              <motion.article
                data-cursor-hover
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="group relative h-full overflow-hidden rounded-2xl border border-line bg-paper/[0.02] p-7 hover:border-paper/30 transition-colors"
              >
                {/* accent glow on hover */}
                <div className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />

                <div className="relative flex items-center justify-between mb-6">
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                    {p.type.includes('Internal') ? <Lock size={12} /> : <Globe size={12} />}
                    {p.type}
                  </span>
                </div>

                <h3 className="relative font-display text-2xl font-semibold mb-3">{p.title}</h3>
                <p className="relative text-paper/75 mb-6">{p.blurb}</p>

                <div className="relative flex flex-wrap gap-2 mb-6">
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
                  <div className="relative flex flex-wrap gap-3">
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
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
