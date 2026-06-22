import { motion } from 'framer-motion'
import { ArrowDownRight, FileDown } from 'lucide-react'
import { profile, BASE } from '../data/content'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}
const word = {
  hidden: { opacity: 0, y: '0.5em' },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const nameWords = profile.name.split(' ')

  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-center section-pad">
      <div className="container-x">
        <motion.p
          className="eyebrow mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {profile.role} · {profile.location}
        </motion.p>

        <motion.h1
          className="font-display font-bold leading-[0.95] tracking-tight text-[clamp(3rem,12vw,11rem)]"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {nameWords.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.2em]">
              <motion.span variants={word} className="inline-block">
                {w}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          className="mt-8 max-w-2xl text-lg md:text-xl text-muted"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          className="mt-12 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-accent text-ink px-7 py-3.5 text-sm font-semibold hover:bg-paper transition-colors"
          >
            View Work
            <ArrowDownRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
          <a
            href={`${BASE}${profile.resumeFile}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-paper hover:border-paper transition-colors"
          >
            <FileDown size={18} />
            Download Resume
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-0 right-0 container-x px-6 md:px-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <span className="eyebrow">Scroll to explore</span>
      </motion.div>
    </section>
  )
}
