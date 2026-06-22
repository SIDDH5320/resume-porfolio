import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { contact, profile, education, trainings } from '../data/content'

export default function Contact() {
  const items = [
    { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
    { label: 'LinkedIn', value: 'in/siddh-shah', href: contact.linkedin, Icon: Linkedin },
    { label: 'GitHub', value: 'SIDDH5320', href: contact.github, Icon: Github },
  ]

  return (
    <footer id="contact" className="section-pad border-t border-line">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-4">Contact</p>
          <h2 className="font-display text-5xl md:text-8xl font-bold tracking-tight leading-[0.95]">
            Let&apos;s build
            <br />
            something.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <a
            href={`mailto:${contact.email}`}
            className="group mt-10 inline-flex items-center gap-3 text-xl md:text-2xl text-paper hover:text-accent transition-colors"
          >
            {contact.email}
            <ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 0.06}>
              <a
                href={it.href}
                target={it.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-line p-6 hover:border-paper/30 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <it.Icon size={18} className="text-muted group-hover:text-accent transition-colors" />
                  <span>
                    <span className="block text-xs text-muted">{it.label}</span>
                    <span className="block text-paper">{it.value}</span>
                  </span>
                </span>
                <ArrowUpRight size={18} className="text-muted group-hover:text-paper transition-colors" />
              </a>
            </Reveal>
          ))}
        </div>

        {/* Education + trainings */}
        <div className="mt-20 grid md:grid-cols-2 gap-10 border-t border-line pt-12">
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

        <div className="mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-line pt-8 text-sm text-muted">
          <span>
            © {new Date().getFullYear()} {profile.name}. Built with React, Vite & Tailwind.
          </span>
          <a href="#top" className="hover:text-paper transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
