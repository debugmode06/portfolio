import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Briefcase,
  Code2,
  Home,
  Layers,
  Mail,
  Menu,
  Search,
  Send,
  Workflow,
  X,
} from 'lucide-react'
import BrandLogo from './BrandLogo'
import { GithubIcon, InstagramIcon, LinkedinIcon, XIcon } from './SocialIcons'
import { useWindowSize } from '../hooks/useWindowSize'
import { useModalA11y } from '../hooks/useModalA11y'
import { scrollToId, scrollToTop } from '../lib/smoothScroll'

interface NavbarProps {
  onOpenPalette: () => void
}

const links = [
  { id: 'about',      label: 'About',      icon: Home },
  { id: 'work',       label: 'Work',       icon: Layers },
  { id: 'stack',      label: 'Stack',      icon: Code2 },
  { id: 'process',    label: 'Process',    icon: Workflow },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'contact',    label: 'Contact',    icon: Mail },
] as const

const drawerSocials = [
  { href: 'https://github.com/debugmode06',   icon: <GithubIcon size={20} colored />,    label: 'GitHub' },
  { href: 'https://linkedin.com/in/mohans06', icon: <LinkedinIcon size={18} colored />,  label: 'LinkedIn' },
  { href: 'https://x.com/mohans06',           icon: <XIcon size={17} colored />,         label: 'X' },
  { href: 'https://instagram.com/mohans06',   icon: <InstagramIcon size={19} colored />, label: 'Instagram' },
] as const

/* Floating glass pill nav (§7). Active-section indicator via Framer layoutId.
 * Restraint zone: hover = underline only, no decorative motion. */
export default function Navbar({ onOpenPalette }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const { isMobile } = useWindowSize()
  const reduceMotion = useReducedMotion()
  const menuRef = useRef<HTMLDivElement>(null)
  const drawerOpen = menuOpen && isMobile

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useModalA11y(drawerOpen, menuRef, () => setMenuOpen(false), { initialFocus: 'first' })

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    links.forEach(l => { const el = document.getElementById(l.id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  const go = (id: string) => {
    setMenuOpen(false)
    scrollToId(id)
  }

  const isMac = typeof navigator !== 'undefined' && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || navigator.userAgent || '')

  return (
    <>
      <motion.nav
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="fixed inset-x-0 top-4 z-40 flex justify-center px-3 sm:top-6"
        aria-label="Primary"
      >
        <div className="glass flex w-full max-w-[1100px] items-center justify-between gap-2 rounded-[var(--r-pill)] py-2 pl-4 pr-2 shadow-[var(--shadow-sm)]">
          {/* Logo */}
          <button
            type="button"
            data-cursor="target"
            onClick={scrollToTop}
            className="flex flex-shrink-0 items-center gap-2 font-display text-[1.02rem] font-bold tracking-[-0.02em] text-[color:var(--ink)]"
            aria-label="Mohan S — back to top"
          >
            <BrandLogo size={26} />
            <span>Mohan</span>
            <span aria-hidden="true" className="text-[color:var(--accent-strong)]">.</span>
          </button>

          {/* Desktop links */}
          {!isMobile && (
            <ul className="flex items-center gap-0.5">
              {links.map(l => {
                const isActive = active === l.id
                return (
                  <li key={l.id}>
                    <button
                      type="button"
                      aria-current={isActive ? 'page' : undefined}
                      data-cursor="target"
                      onClick={() => go(l.id)}
                      className={`relative rounded-[var(--r-sm)] px-3 py-1.5 text-small font-medium transition-colors duration-200 ${
                        isActive ? 'text-[color:var(--accent-strong)]' : 'text-[color:var(--ink-muted)] hover:text-[color:var(--ink)]'
                      }`}
                    >
                      {l.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-dot"
                          aria-hidden="true"
                          className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[color:var(--accent)]"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          {/* Controls */}
          <div className="flex items-center gap-1.5">
            {!isMobile && (
              <button
                type="button"
                onClick={onOpenPalette}
                data-cursor="target"
                aria-label="Open command palette"
                title="Search (press ⌘K)"
                className="hidden h-9 items-center gap-2 rounded-[var(--r-sm)] border border-[color:var(--line)] bg-[color:var(--surface)] pl-2.5 pr-1.5 text-[color:var(--ink-muted)] transition-colors duration-200 hover:border-[color:var(--line-strong)] hover:text-[color:var(--ink)] sm:inline-flex"
              >
                <Search size={14} strokeWidth={1.5} aria-hidden="true" />
                <kbd className="text-[0.62rem]">{isMac ? '⌘' : 'Ctrl '}K</kbd>
              </button>
            )}

            {!isMobile && (
              <a
                href="mailto:Mohan_s06@outlook.com"
                data-cursor="target"
                className="inline-flex h-9 items-center gap-1.5 rounded-[var(--r-sm)] bg-[color:var(--ink)] px-3.5 font-display text-[0.8rem] font-semibold text-[color:var(--bg)] transition-[transform,background,color] duration-200 hover:-translate-y-0.5 hover:bg-[color:var(--accent)] hover:text-[color:var(--accent-ink)] active:scale-95"
                aria-label="Hire Mohan — open email"
              >
                Hire me
                <span aria-hidden="true">→</span>
              </a>
            )}

            {isMobile && (
              <>
                <button
                  type="button"
                  onClick={onOpenPalette}
                  data-cursor="target"
                  className="grid h-9 w-9 place-items-center rounded-[var(--r-sm)] border border-[color:var(--line)] bg-[color:var(--surface)] text-[color:var(--ink-muted)]"
                  aria-label="Open command palette"
                >
                  <Search size={16} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => setMenuOpen(o => !o)}
                  data-cursor="target"
                  className="grid h-9 w-9 place-items-center rounded-[var(--r-sm)] border border-[color:var(--line)] bg-[color:var(--surface)] text-[color:var(--ink-muted)]"
                  aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={drawerOpen}
                  aria-controls="mobile-menu"
                >
                  {drawerOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
                </button>
              </>
            )}
          </div>
        </div>
      </motion.nav>

      {/* Mobile slide-over drawer — clean pure white background */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Translucent backdrop */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-[#0B1020]/45 backdrop-blur-sm"
            />

            {/* Right-aligned pure-white drawer */}
            <motion.aside
              ref={menuRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={reduceMotion ? { opacity: 0 } : { x: '100%' }}
              animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.23, 1, 0.32, 1] }}
              className="mobile-drawer"
            >
              {/* Drawer scroll wrapper */}
              <div className="flex h-full flex-col overflow-y-auto bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))]">
                {/* Header — pure white without gradients */}
                <div className="border-b border-[#E2E8F0] bg-white pb-4 pt-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <BrandLogo size={42} />
                      <div className="min-w-0">
                        <p className="font-display text-[1.15rem] font-bold tracking-[-0.02em] text-[#0B1020]">
                          Mohan S<span className="text-[#20B8D0]">.</span>
                        </p>
                        <p className="text-[0.8rem] font-medium text-[#526079]">
                          Full-Stack Developer
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setMenuOpen(false)}
                      data-cursor="target"
                      aria-label="Close navigation menu"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] border border-[#E2E8F0] bg-white text-[#0B1020] shadow-[0_2px_8px_rgba(15,23,42,0.05)] transition-colors duration-200 hover:border-[#20B8D0] hover:text-[#0891b2]"
                    >
                      <X size={18} strokeWidth={1.8} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3.5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#07875B]/20 bg-[#F0FDF4] px-3 py-1 text-[0.76rem] font-semibold text-[#07875B]">
                      <span
                        aria-hidden="true"
                        className="relative h-2 w-2 rounded-full bg-[#07875B] before:absolute before:inset-0 before:animate-pulse-ring before:rounded-full before:bg-[#07875B]"
                      />
                      Available for Work
                    </span>
                  </div>
                </div>

                {/* Vertical navigation links */}
                <nav aria-label="Mobile sections" className="mt-4 flex flex-col gap-1">
                  {links.map(l => {
                    const Icon = l.icon
                    const isActive = (active || 'about') === l.id
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => go(l.id)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`group relative flex min-h-[52px] w-full items-center gap-3.5 rounded-[14px] px-4 text-left font-display text-[0.98rem] font-semibold transition-all duration-200 ${
                          isActive
                            ? 'bg-[#E6F7FB] text-[#0891b2]'
                            : 'text-[#0B1020] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute left-1.5 top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-[#20B8D0]"
                          />
                        )}
                        <Icon
                          size={18}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className={`shrink-0 transition-colors duration-200 ${
                            isActive
                              ? 'text-[#0891b2]'
                              : 'text-[#64748B] group-hover:text-[#0B1020]'
                          }`}
                        />
                        <span>{l.label}</span>
                      </button>
                    )
                  })}
                </nav>

                {/* Divider + Hire Me CTA */}
                <div className="mt-4 border-t border-[#E2E8F0] pt-4">
                  <button
                    type="button"
                    onClick={() => go('contact')}
                    className="mobile-drawer-cta group"
                  >
                    <Send
                      size={16}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="text-[#20B8D0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                    <span>Hire me</span>
                    <ArrowRight
                      size={16}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </button>
                </div>

                {/* Social links */}
                <div className="mt-auto pt-5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#64748B]">
                    Connect
                  </p>
                  <ul className="mt-2.5 flex items-center gap-2.5">
                    {drawerSocials.map(s => (
                      <li key={s.label}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.label}
                          title={s.label}
                          className="grid h-11 w-11 place-items-center rounded-[12px] border border-[#E2E8F0] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06),0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#cbd5e1] hover:shadow-[0_6px_16px_rgba(15,23,42,0.10)]"
                        >
                          {s.icon}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
