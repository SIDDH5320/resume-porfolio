import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { services } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="section-pad border-t border-line">
      <div className="container-x px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">Services</p>
          <h2 className="font-display text-4xl md:text-7xl font-extrabold tracking-[-0.03em] mb-14">
            What I do
          </h2>
        </Reveal>

        <div className="border-t border-line">
          {services.map((s, i) => (
            <Reveal key={s} delay={(i % 4) * 0.04}>
              <motion.div
                data-cursor-hover
                whileHover={{ x: 12 }}
                transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                className="group flex items-center justify-between py-6 border-b border-line"
              >
                <span className="flex items-baseline gap-5">
                  <span className="text-sm text-muted w-8">0{i + 1}</span>
                  <span className="font-display text-2xl md:text-4xl font-semibold tracking-[-0.02em] group-hover:text-accent transition-colors">
                    {s}
                  </span>
                </span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
