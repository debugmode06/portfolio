import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUp,
  Briefcase,
  Check,
  Clock,
  Code2,
  FileText,
  Home,
  Layers,
  LayoutGrid,
  Link2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { GithubIcon, InstagramIcon, LinkedinIcon, XIcon } from '../components/SocialIcons'
import BrandLogo from '../components/BrandLogo'
import { scrollToId, scrollToTop } from '../lib/smoothScroll'

/* -------------------------------------------------------------------------- *
 *  FOOTER — floating editorial card matching the Contact & Hero design.       *
 *                                                                             *
 *  Three balanced columns (Identity + Live Status · Quick Links · Connect)    *
 *  over a soft cyan wave, followed by a crisp colophon + back-to-top action.  *
 * -------------------------------------------------------------------------- */

const quickLinks = [
  { id: 'about',      label: 'About',      icon: Home },
  { id: 'work',       label: 'Work',       icon: LayoutGrid },
  { id: 'stack',      label: 'Stack',      icon: Layers },
  { id: 'process',    label: 'Process',    icon: Code2 },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'contact',    label: 'Contact',    icon: Mail },
] as const

const connectLinks = [
  { href: 'https://github.com/debugmode06',   icon: <GithubIcon size={20} colored />,    label: 'GitHub' },
  { href: 'https://linkedin.com/in/mohans06', icon: <LinkedinIcon size={18} colored />,  label: 'LinkedIn' },
  { href: 'https://x.com/mohans06',           icon: <XIcon size={17} colored />,         label: 'X' },
  { href: 'https://instagram.com/mohans06',   icon: <InstagramIcon size={19} colored />, label: 'Instagram' },
] as const

function useIndiaTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(now)
}

export default function Footer() {
  const year = new Date().getFullYear()
  const istTime = useIndiaTime()
  const [linkCopied, setLinkCopied] = useState(false)

  const copyPortfolioLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin)
      setLinkCopied(true)
      window.setTimeout(() => setLinkCopied(false), 2000)
    } catch {
      setLinkCopied(false)
    }
  }

  return (
    <footer aria-label="Site footer" className="footer-section">
      {/* Upper full-width band + soft bottom cyan wave */}
      <div className="relative w-full overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-20"
        >
          <path
            d="M0 54C250 18 470 96 755 58C1040 20 1235 74 1440 32V120H0V54Z"
            className="fill-[#B8EAF2]/35"
          />
          <path
            d="M0 78C310 44 575 108 910 72C1150 46 1305 78 1440 54V120H0V78Z"
            className="fill-[#B8EAF2]/45"
          />
        </svg>

        <div className="footer-inner relative z-[1] pb-12 pt-10 sm:pb-14 sm:pt-12">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.95fr_1fr] lg:gap-10">
            {/* ===== LEFT COLUMN — Brand identity + bio + status pills ===== */}
            <div className="min-w-0">
              <button
                type="button"
                onClick={scrollToTop}
                data-cursor="target"
                aria-label="Mohan S — back to top"
                className="group inline-flex items-center gap-3 rounded-[14px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20B8D0]"
              >
                <BrandLogo size={44} />
                <span className="font-display text-[1.45rem] font-bold tracking-[-0.03em] text-[#0B1020] transition-colors duration-200 group-hover:text-[#20B8D0]">
                  Mohan S<span aria-hidden="true" className="text-[#20B8D0]">.</span>
                </span>
              </button>

              <p className="mt-4 max-w-[38ch] text-[0.92rem] leading-[1.6] text-[#526079]">
                Mohan Sundar (Mohan S · Mohan2007) — Computer Science Engineer and Full-Stack
                Developer building React.js, Flutter, Node.js, and MongoDB products—and founding
                Dayflow.app.
              </p>

              <div className="mt-5 flex flex-col items-start gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-[0.78rem] font-medium text-[#0B1020] shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
                  <span
                    aria-hidden="true"
                    className="relative h-2 w-2 rounded-full bg-[#07875B] before:absolute before:inset-0 before:animate-pulse-ring before:rounded-full before:bg-[#07875B]"
                  />
                  Open to full-time &amp; freelance
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 text-[0.78rem] font-medium text-[#526079] shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
                    <MapPin size={13} strokeWidth={1.8} aria-hidden="true" className="text-[#94A3B8]" />
                    Coimbatore, India
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 font-mono text-[0.76rem] tabular-nums text-[#526079] shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
                    <Clock size={13} strokeWidth={1.8} aria-hidden="true" className="text-[#94A3B8]" />
                    {istTime} IST
                  </span>
                </div>
              </div>
            </div>

            {/* ===== MIDDLE COLUMN — Quick Links ===== */}
            <nav aria-label="Footer navigation" className="min-w-0 lg:border-l lg:border-[#E2E8F0]/80 lg:pl-8">
              <h3 className="font-display text-[1rem] font-bold tracking-[-0.01em] text-[#0B1020]">
                Quick Links
              </h3>
              <span aria-hidden="true" className="mt-2 block h-[2.5px] w-7 rounded-full bg-[#20B8D0]" />

              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5">
                {quickLinks.map(item => {
                  const Icon = item.icon
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        data-cursor="target"
                        onClick={e => {
                          e.preventDefault()
                          scrollToId(item.id)
                        }}
                        className="group inline-flex min-h-[38px] items-center gap-2.5 rounded-[10px] px-1.5 text-[0.88rem] font-medium text-[#526079] transition-colors duration-200 hover:text-[#0B1020] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20B8D0]"
                      >
                        <Icon
                          size={15}
                          strokeWidth={1.7}
                          aria-hidden="true"
                          className="shrink-0 text-[#64748B] transition-colors duration-200 group-hover:text-[#20B8D0]"
                        />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  )
                })}
                <li>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="target"
                    className="group inline-flex min-h-[38px] items-center gap-2.5 rounded-[10px] px-1.5 text-[0.88rem] font-medium text-[#526079] transition-colors duration-200 hover:text-[#0B1020] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20B8D0]"
                  >
                    <FileText
                      size={15}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="shrink-0 text-[#64748B] transition-colors duration-200 group-hover:text-[#20B8D0]"
                    />
                    <span>Resume</span>
                  </a>
                </li>
              </ul>
            </nav>

            {/* ===== RIGHT COLUMN — Connect with Me + Paper Plane + CTA ===== */}
            <div className="relative min-w-0 lg:border-l lg:border-[#E2E8F0]/80 lg:pl-8">
              {/* Decorative paper plane + looping flight trail */}
              <svg
                aria-hidden="true"
                viewBox="0 0 110 76"
                fill="none"
                className="pointer-events-none absolute -right-1 -top-1 hidden h-16 w-24 sm:block"
              >
                <path
                  d="M8 68C28 60 40 44 33 34C27 26 16 33 22 42C29 52 54 44 78 24"
                  stroke="#94A3B8"
                  strokeOpacity="0.45"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
                <path d="M74 20L104 10L89 36L84 25L74 20Z" fill="#38BDF8" />
                <path d="M84 25L104 10L80 22L84 25Z" fill="#0284C7" fillOpacity="0.35" />
              </svg>

              <h3 className="font-display text-[1rem] font-bold tracking-[-0.01em] text-[#0B1020]">
                Connect with Me
              </h3>
              <span aria-hidden="true" className="mt-2 block h-[2.5px] w-7 rounded-full bg-[#20B8D0]" />
              <p className="mt-3 text-[0.86rem] text-[#526079]">
                Let&apos;s build something great together.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {connectLinks.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="target"
                    aria-label={s.label}
                    title={s.label}
                    className="grid h-10 w-10 place-items-center rounded-[12px] border border-[#E2E8F0] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06),0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#cbd5e1] hover:shadow-[0_6px_16px_rgba(15,23,42,0.10)]"
                  >
                    {s.icon}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={copyPortfolioLink}
                  data-cursor="target"
                  aria-label={linkCopied ? 'Portfolio link copied' : 'Copy portfolio link'}
                  title={linkCopied ? 'Link copied!' : 'Copy portfolio link'}
                  className="footer-link-btn"
                >
                  {linkCopied ? (
                    <Check size={17} strokeWidth={2} aria-hidden="true" className="text-[#07875B]" />
                  ) : (
                    <Link2 size={18} strokeWidth={1.8} aria-hidden="true" />
                  )}
                </button>
              </div>

              <a
                href="#contact"
                onClick={e => {
                  e.preventDefault()
                  scrollToId('contact')
                }}
                data-cursor="target"
                className="footer-cta-btn group mt-5"
              >
                <Send
                  size={15}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="text-[#20B8D0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
                <span>Get in Touch</span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== FULL-WIDTH COLOPHON BAR ===== */}
      <div className="w-full border-t border-[#E2E8F0] bg-white">
        <div className="footer-inner flex flex-col gap-4 py-4 text-[0.8rem] text-[#526079] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 tabular-nums">
            <p>© {year} Mohan Sundar (Mohan S). All rights reserved.</p>
            <p className="inline-flex items-center gap-1.5">
              <Code2 size={14} strokeWidth={1.7} aria-hidden="true" className="text-[#64748B]" />
              <span>Built with React 19 + Vite</span>
            </p>
            <p className="inline-flex items-center gap-1.5">
              <Layers size={14} strokeWidth={1.7} aria-hidden="true" className="text-[#64748B]" />
              <span>Type: Bricolage Grotesque, Geist, Geist Mono, Instrument Serif.</span>
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            data-cursor="target"
            aria-label="Back to top"
            className="grid h-9 w-9 shrink-0 place-items-center self-end rounded-[10px] border border-[#20B8D0]/45 bg-[#F8FAFC] text-[#0B1020] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#20B8D0] hover:bg-[#E6F7FB] hover:text-[#0891b2] md:self-auto"
          >
            <ArrowUp size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
