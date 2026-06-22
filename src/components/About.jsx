import Reveal from './Reveal'
import { profile, skills } from '../data/content'

export default function About() {
  return (
    <section id="about" className="section-pad border-t border-line">
      <div className="container-x px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-8">About</p>
          <h2 className="font-display text-4xl md:text-7xl font-extrabold tracking-[-0.03em] leading-[0.95] max-w-5xl">
            Hello there, I&apos;m{' '}
            <span className="text-accent">{profile.name}</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7">
            <div className="space-y-6 text-lg md:text-2xl leading-relaxed text-paper/85 max-w-3xl">
              {profile.about.map((para, i) => (
                <Reveal key={i} delay={i * 0.08} as="p">
                  {para}
                </Reveal>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
              {skills.map((s, i) => (
                <Reveal key={s.group} delay={i * 0.05}>
                  <p className="eyebrow mb-3">{s.group}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-line px-3 py-1.5 text-sm text-paper/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
