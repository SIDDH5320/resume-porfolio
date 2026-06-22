import { motion } from 'framer-motion'
import { ArrowDownRight, FileDown } from 'lucide-react'
import Marquee from './Marquee'
import { profile, BASE } from '../data/content'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}
const word = {
  hidden: { opacity: 0, y: '0.6em' },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const nameWords = profile.name.toUpperCase().split(' ')

  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-between pt-28 pb-10">
      <div className="container-x px-6 md:px-10 flex-1 flex flex-col justify-center">
        <motion.p
          className="eyebrow mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {profile.role} · {profile.location}
        </motion.p>

        <motion.h1
          className="font-display font-extrabold leading-[0.9] tracking-[-0.03em] text-[clamp(3.5rem,13vw,13rem)]"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {nameWords.map((w, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span variants={word} className="inline-block">
                {w}
              </motion.span>
            </span>
          ))}
        </motion.h1>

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
            <ArrowDownRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />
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

      {/* Marquee tagline band — Billie's signature scrolling intro */}
      <motion.div
        className="border-y border-line py-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
      >
        <Marquee duration={28} gap="2.5rem">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="flex items-center gap-10 text-lg md:text-xl text-paper/80"
            >
              {profile.tagline}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </Marquee>
      </motion.div>
    </section>
  )
}
