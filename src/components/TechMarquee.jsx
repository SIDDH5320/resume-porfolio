import Marquee from './Marquee'
import { techMarquee } from '../data/content'

// Billie runs a client-logo marquee here; adapted to a tech-stack band.
export default function TechMarquee() {
  return (
    <section className="border-t border-line py-10 md:py-14 overflow-hidden">
      <Marquee duration={34} gap="3.5rem">
        {techMarquee.map((t) => (
          <span
            key={t}
            className="font-display text-3xl md:text-5xl font-semibold tracking-[-0.02em] text-paper/40"
          >
            {t}
          </span>
        ))}
      </Marquee>
    </section>
  )
}
