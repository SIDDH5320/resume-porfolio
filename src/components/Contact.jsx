import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import Marquee from './Marquee'
import { contact, profile, education, trainings } from '../data/content'

export default function Contact() {
  const socials = [
    { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
    { label: 'LinkedIn', value: 'in/siddh-shah', href: contact.linkedin, Icon: Linkedin },
    { label: 'GitHub', value: 'SIDDH5320', href: contact.github, Icon: Github },
  ]

  return (
    <footer id="contact" className="border-t border-line">
      {/* Education + trainings */}
      <div className="container-x px-6 md:px-10 pt-24 md:pt-28">
        <div className="grid md:grid-cols-2 gap-10 pb-16 border-b border-line">
          <Reveal>
            <p className="eyebrow mb-3">Education</p>
            <p className="font-display text-xl font-semibold">{education.school}</p>
            <p className="text-paper/80">{education.degree}</p>
            <p className="text-muted text-sm mt-1">
              {education.period} · {education.score}
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="eyebrow mb-3">Training</p>
            {trainings.map((t) => (
              <div key={t.name} className="mb-4">
                <p className="font-display text-xl font-semibold">{t.name}</p>
                <p className="text-paper/80">{t.detail}</p>
                <p className="text-muted text-sm mt-1">{t.period}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      {/* Big CTA */}
      <div className="container-x px-6 md:px-10 py-20 md:py-28">
        <Reveal>
          <p className="eyebrow mb-6">Contact</p>
          <h2 className="font-display text-6xl md:text-[10rem] font-extrabold tracking-[-0.04em] leading-[0.85]">
            Let&apos;s
            <br />
            connect<span className="text-accent">.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <a
            href={`mailto:${contact.email}`}
            className="group mt-10 inline-flex items-center gap-3 text-xl md:text-3xl text-paper hover:text-accent transition-colors"
          >
            {contact.email}
            <ArrowUpRight
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              size={28}
            />
          </a>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {socials.map((it, i) => (
            <Reveal key={it.label} delay={i * 0.06}>
              <a
                href={it.href}
                target={it.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-line p-6 hover:border-paper/30 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <it.Icon
                    size={18}
                    className="text-muted group-hover:text-accent transition-colors"
                  />
                  <span>
                    <span className="block text-xs text-muted">{it.label}</span>
                    <span className="block text-paper">{it.value}</span>
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-muted group-hover:text-paper transition-colors"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Marquee band */}
      <div className="border-y border-line py-6 overflow-hidden">
        <Marquee duration={24} gap="2.5rem">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-display text-3xl md:text-5xl font-semibold tracking-[-0.02em] text-paper/70"
            >
              Let&apos;s work together
              <span className="text-accent">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* Bottom bar */}
      <div className="container-x px-6 md:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-muted">
        <span>
          © {new Date().getFullYear()} {profile.name}. Built with React, Vite &amp; Tailwind.
        </span>
        <a href="#top" className="hover:text-paper transition-colors">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
