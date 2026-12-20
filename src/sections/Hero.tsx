import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Code2, Download, Layers, Monitor, Smartphone } from 'lucide-react'
import { GithubIcon, LinkedinIcon, XIcon, InstagramIcon } from '../components/SocialIcons'
import { Container } from '../components/ui'
import { scrollToId } from '../lib/smoothScroll'

const ease = [0.23, 1, 0.32, 1] as const

/* Honest, resume-verifiable proof. */
const proof = [
  { value: '5+', label: 'mobile & web apps' },
  { value: '4', label: 'internship builds' },
  { value: '8.54', label: 'B.E. CSE CGPA' },
]

const socials = [
  { href: 'https://github.com/debugmode06',   icon: <GithubIcon size={21} colored />,    label: 'GitHub' },
  { href: 'https://linkedin.com/in/mohans06', icon: <LinkedinIcon size={19} colored />,  label: 'LinkedIn' },
  { href: 'https://x.com/mohans06',           icon: <XIcon size={18} colored />,         label: 'X' },
  { href: 'https://instagram.com/mohans06',   icon: <InstagramIcon size={20} colored />, label: 'Instagram' },
]

function CharReveal({ text, baseDelay = 0, italic = false }: { text: string; baseDelay?: number; italic?: boolean }) {
  return (
    <span className={italic ? 'serif-italic' : undefined}>
      {text.split('').map((c, i) => (
        <span key={`${c}-${i}`} className="char" style={{ animationDelay: `${baseDelay + 0.04 * i}s` }}>
          {c}
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLElement>(null)

  /* Device #2 — atmosphere parallax (never on text), clamped small. */
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const atmoY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <section
      id="hero"
      ref={ref}
      aria-label="Introduction"
      className="relative isolate"
      style={{ paddingTop: 'calc(var(--section-y-hero) + 1rem)', paddingBottom: 'var(--section-y-hero)' }}
    >
      <Container className="hero-container">
        <div className="hero-grid">
          {/* ---- Left: type (leads on every screen) ---- */}
          <div className="hero-copy relative z-[1] min-w-0">
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="flex flex-col items-start gap-2"
            >
              <span className="inline-flex items-start gap-2 font-mono text-eyebrow uppercase tracking-[0.16em] text-[color:var(--ink-faint)]">
                <span aria-hidden="true" className="relative mt-[0.2rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--ok)] before:absolute before:inset-0 before:animate-pulse-ring before:rounded-full before:bg-[color:var(--ok)]" />
                <span>Coimbatore · India · Open to work</span>
              </span>
              <p className="inline-flex items-start gap-2 font-mono text-eyebrow uppercase tracking-[0.16em] text-[color:var(--ink-faint)]">
                <span aria-hidden="true" className="mt-[0.2rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--ok)]" />
                <span>Full-Stack Developer · Mobile Developer · UI/UX Designer</span>
              </p>
            </motion.div>

            <h1
              aria-label="Mohan Sundar (Mohan S) — Computer Science Engineer, Full-Stack Developer, Mobile Developer and UI/UX Designer"
              className="hero-name mt-3 text-mega text-[color:var(--ink)]"
            >
              <span aria-hidden="true" className="block whitespace-nowrap">
                <CharReveal text="Mohan" />
              </span>
              <span aria-hidden="true" className="-mt-[0.06em] block whitespace-nowrap text-[color:var(--ink)]">
                <CharReveal text="S" baseDelay={0.26} italic />
                <span className="char serif-italic text-[color:var(--accent-strong)]" style={{ animationDelay: '0.4s' }}>.</span>
              </span>
            </h1>

            <p className="reveal-mask mt-5 block max-w-[58ch] text-lede text-[color:var(--ink-muted)]">
              <span style={{ animationDelay: '0.45s' }}>
                Full-Stack Developer experienced in developing responsive web and mobile
                applications using React.js, Flutter, Node.js, Express.js, and MongoDB. Freelance
                developer and SaaS founder building scalable products from UI/UX to deployment.
              </span>
            </p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href="#work" data-cursor="target" onClick={e => { e.preventDefault(); scrollToId('work') }} className="btn-primary group">
                View my work
                <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a href="/resume.pdf" download data-cursor="target" className="btn-ghost">
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                Download resume
              </a>
            </motion.div>

            {/* Honest proof strip — concrete, mono, tabular. */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.7, ease }}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-[color:var(--line)] pt-6"
            >
              {proof.map(p => (
                <span key={p.label} className="flex items-baseline gap-2">
                  <span className="data text-data-lg text-[color:var(--highlight)]">{p.value}</span>
                  <span className="text-small text-[color:var(--ink-faint)]">{p.label}</span>
                </span>
              ))}
              <span aria-hidden="true" className="hidden h-3 w-px bg-[color:var(--line-strong)] xl:block" />
              <ul className="flex items-center gap-2.5">
                {socials.map(s => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="target"
                      aria-label={s.label}
                      className="grid h-10 w-10 place-items-center rounded-[12px] border border-[#e5e7eb] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06),0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d1d5db] hover:shadow-[0_6px_16px_rgba(15,23,42,0.10)]"
                    >
                      {s.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* ---- Right: portrait, soft geometry, and floating role labels. ---- */}
          <div className="hero-portrait">
            <div className="hero-portrait-stage">
              <motion.div aria-hidden="true" style={{ y: reduceMotion ? 0 : atmoY }} className="absolute inset-0">
                <div className="hero-portrait-grid grid-bg absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_at_center,#000_36%,transparent_78%)]" />
                <div
                  className="ambient-glow top-[10%] left-[18%] h-[62%] w-[68%]"
                  style={{ background: 'radial-gradient(circle, var(--accent-glow), transparent 65%)' }}
                />
              </motion.div>

              {/* CSS cyan rounded rectangle behind portrait */}
              <div className="hero-portrait-backdrop" aria-hidden="true" />

              {/* Back half of white elliptical orbit (behind shoulder/sleeve) */}
              <div className="hero-orbit hero-orbit-back" aria-hidden="true" />

              {/* Portrait cutout — centered, object-contain, hands & torso visible */}
              <div className="hero-portrait-cutout">
                <img
                  className="hero-portrait-image"
                  src="/image/mohan-sundar-profile.png"
                  alt="Mohan Sundar (Mohan S), Computer Science Engineer and Full-Stack Developer"
                  width={1074}
                  height={1473}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              {/* Front half of white elliptical orbit (sweeping across lower torso) */}
              <div className="hero-orbit hero-orbit-front" aria-hidden="true" />

              {/* Three small teal decorative strokes upper-left of head */}
              <div className="hero-spark-group" aria-hidden="true">
                <span className="hero-spark-stroke hero-spark-1" />
                <span className="hero-spark-stroke hero-spark-2" />
                <span className="hero-spark-stroke hero-spark-3" />
              </div>

              <div className="hero-role hero-role-full">
                <span className="hero-role-icon"><Code2 size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <span>Full-Stack<br />Developer</span>
              </div>

              <div className="hero-role-stack">
                <div className="hero-role">
                  <span className="hero-role-icon"><Smartphone size={16} strokeWidth={1.9} aria-hidden="true" /></span>
                  <span>Mobile Developer</span>
                </div>
                <div className="hero-role">
                  <span className="hero-role-icon"><Monitor size={16} strokeWidth={1.9} aria-hidden="true" /></span>
                  <span>UI/UX Designer</span>
                </div>
                <div className="hero-role">
                  <span className="hero-role-icon"><Layers size={16} strokeWidth={1.9} aria-hidden="true" /></span>
                  <span>Product Builder</span>
                </div>
              </div>

              <div className="hero-availability">
                <span aria-hidden="true" />
                Available for Work
              </div>
              <p className="hero-portrait-caption">
                // THE PAGE IS THE PORTFOLIO
              </p>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.a
          href="#about"
          data-cursor="target"
          onClick={e => { e.preventDefault(); scrollToId('about') }}
          aria-label="Scroll down"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1, ease }}
          className="group mt-14 inline-flex items-center gap-2 font-mono text-eyebrow uppercase tracking-[0.18em] text-[color:var(--ink-faint)]"
        >
          <span>Scroll</span>
          <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full border border-[color:var(--line-strong)] transition-colors duration-200 group-hover:border-[color:var(--accent)] group-hover:text-[color:var(--accent-strong)]">
            <ArrowDown size={12} strokeWidth={1.5} />
          </span>
        </motion.a>
      </Container>
    </section>
  )
}
