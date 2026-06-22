import Reveal from './Reveal'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <section id="experience" className="section-pad border-t border-line">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-4">Experience</p>
          <h2 className="font-display text-4xl md:text-7xl font-extrabold tracking-[-0.03em] mb-16">
            Where I&apos;ve worked
          </h2>
        </Reveal>

        <div className="border-t border-line">
          {experience.map((job, i) => (
            <Reveal key={job.company + job.period} delay={i * 0.04}>
              <div className="group grid md:grid-cols-12 gap-4 md:gap-8 py-10 border-b border-line hover:bg-paper/[0.02] transition-colors">
                <div className="md:col-span-3">
                  <p className="text-sm text-muted">{job.period}</p>
                  <p className="text-sm text-muted mt-1">{job.location}</p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-2xl md:text-3xl font-semibold">
                    {job.company}
                  </h3>
                  <p className="text-accent mt-1 mb-5">{job.role}</p>
                  <ul className="space-y-3 max-w-3xl">
                    {job.points.map((p, j) => (
                      <li key={j} className="flex gap-3 text-paper/80">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-muted" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
