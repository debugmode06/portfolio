import { useRef, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  FileText,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react'
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon, XIcon } from '../components/SocialIcons'
import { Container, Section } from '../components/ui'
import { Reveal } from '../components/Kinetic'

/* -------------------------------------------------------------------------- *
 *  CONTACT (05) — editorial two-column connect + direct email composer.       *
 *                                                                             *
 *  No backend server is configured in this static portfolio, so valid form    *
 *  submissions hand off cleanly to the user's mail client via `mailto:` with  *
 *  honest feedback (never a fake server-sent confirmation).                   *
 * -------------------------------------------------------------------------- */

const EMAIL = 'Mohan_s06@outlook.com'
const WHATSAPP_DISPLAY = '+91 8940497627'
const WHATSAPP_URL = 'https://wa.me/918940497627'
const LOCATION_TEXT = 'Coimbatore, Tamil Nadu, India'

const openToItems = [
  {
    icon: Code2,
    label: 'Project Collaboration',
    tone: 'bg-[#e6f7fb] text-[#0891b2]',
  },
  {
    icon: Briefcase,
    label: 'Full-time Opportunities',
    tone: 'bg-[#eef2ff] text-[#4f46e5]',
  },
  {
    icon: MessageSquare,
    label: 'Technical Discussions',
    tone: 'bg-[#ecfdf5] text-[#07875b]',
  },
] as const

const socialLinks = [
  { href: 'https://github.com/debugmode06',   icon: <GithubIcon size={21} colored />,    label: 'GitHub' },
  { href: 'https://linkedin.com/in/mohans06', icon: <LinkedinIcon size={19} colored />,  label: 'LinkedIn' },
  { href: 'https://x.com/mohans06',           icon: <XIcon size={18} colored />,         label: 'X' },
  { href: 'https://instagram.com/mohans06',   icon: <InstagramIcon size={20} colored />, label: 'Instagram' },
] as const

type FieldName = 'name' | 'email' | 'subject' | 'message'
type FieldErrors = Partial<Record<FieldName, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldBaseClass =
  'w-full rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#0B1020] outline-none transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#20B8D0] focus:bg-white focus:ring-3 focus:ring-[#20B8D0]/15'

const fieldLabelClass =
  'font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-[#526079]'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [copied, setCopied] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const subjectRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const validate = (data: typeof formData): FieldErrors => {
    const next: FieldErrors = {}
    if (!data.name.trim()) next.name = 'Please enter your full name.'
    if (!data.email.trim()) next.email = 'Please enter your email address.'
    else if (!EMAIL_RE.test(data.email.trim())) next.email = 'Please enter a valid email address.'
    if (!data.subject.trim()) next.subject = 'Please add a short subject.'
    if (!data.message.trim()) next.message = 'Please enter your message.'
    return next
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return

    const nextErrors = validate(formData)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus(null)
      if (nextErrors.name) nameRef.current?.focus()
      else if (nextErrors.email) emailRef.current?.focus()
      else if (nextErrors.subject) subjectRef.current?.focus()
      else if (nextErrors.message) messageRef.current?.focus()
      return
    }

    setSubmitting(true)
    setStatus(null)

    const cleanName = formData.name.trim()
    const cleanEmail = formData.email.trim()
    const cleanSubject = formData.subject.trim()
    const cleanMessage = formData.message.trim()
    const body = `${cleanMessage}\n\nFrom: ${cleanName}\nReply to: ${cleanEmail}`
    const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(body)}`

    window.setTimeout(() => {
      try {
        window.location.href = mailtoUrl
        setStatus({
          type: 'success',
          text: `Email draft opened in your mail app for ${EMAIL}.`,
        })
      } catch {
        setStatus({
          type: 'error',
          text: `Could not open your mail app automatically — please copy ${EMAIL} instead.`,
        })
      } finally {
        setSubmitting(false)
      }
    }, 220)
  }

  return (
    <Section id="contact" aria-labelledby="contact-heading" className="contact-section divide-rule">
      <Container className="contact-container">
        <div className="contact-grid">
          {/* ===== LEFT COLUMN (42%) — Intro + Connect Cards + Open To + Socials ===== */}
          <Reveal className="flex min-w-0 flex-col">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] text-[#526079] shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#20B8D0]" />
                Let&apos;s connect
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#07875B]/20 bg-[#F0FDF4] px-3 py-1.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#07875B]">
                <span aria-hidden="true" className="relative h-1.5 w-1.5 rounded-full bg-[#07875B] before:absolute before:inset-0 before:animate-pulse-ring before:rounded-full before:bg-[#07875B]" />
                Open to opportunities
              </span>
            </div>

            <h2
              id="contact-heading"
              className="mt-5 font-display text-[clamp(2.15rem,4vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0B1020]"
            >
              Have an idea?
              <span className="mt-1 block">
                Let&apos;s{' '}
                <span className="relative inline-block text-[#20B8D0]">
                  <span className="serif-italic font-normal">build something</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 14"
                    fill="none"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 10.5C68 3 152 2.5 217 8.5"
                      stroke="#20B8D0"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeOpacity="0.45"
                    />
                  </svg>
                </span>{' '}
                together.
              </span>
            </h2>

            <p className="mt-5 max-w-[46ch] text-[1rem] leading-[1.65] text-[#526079]">
              I&apos;m always interested in building meaningful digital products, collaborating on
              challenging projects and connecting with people who love technology.
            </p>

            {/* What I'm open to */}
            <div className="mt-7">
              <p className={fieldLabelClass}>What I&apos;m open to</p>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {openToItems.map(item => {
                  const Icon = item.icon
                  return (
                    <li
                      key={item.label}
                      className="flex items-center gap-2.5 rounded-[14px] border border-[#E2E8F0] bg-white px-3 py-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
                    >
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-[10px] ${item.tone}`}>
                        <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="text-[0.8rem] font-medium leading-[1.25] text-[#0B1020]">
                        {item.label}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Direct contact cards */}
            <div className="mt-6 flex flex-col gap-3">
              {/* Email with copy */}
              <div className="group flex items-center justify-between gap-3 rounded-[16px] border border-[#E2E8F0] bg-white p-3.5 shadow-[0_4px_16px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#20B8D0]/60 hover:shadow-[0_10px_24px_rgba(32,184,208,0.10)]">
                <a
                  href={`mailto:${EMAIL}`}
                  data-cursor="target"
                  className="flex min-w-0 flex-1 items-center gap-3.5 rounded-[10px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20B8D0]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[#FEF2F2] text-[#E11D48]">
                    <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.82rem] font-semibold text-[#0B1020]">
                      Email
                    </span>
                    <span className="data block truncate text-[0.85rem] text-[#526079]">
                      {EMAIL}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="target"
                  aria-label={copied ? 'Email address copied' : `Copy email address ${EMAIL}`}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-[0.78rem] font-medium text-[#526079] transition-colors duration-200 hover:border-[#20B8D0] hover:text-[#0B1020]"
                >
                  {copied ? (
                    <Check size={14} strokeWidth={2} aria-hidden="true" className="text-[#07875B]" />
                  ) : (
                    <Copy size={14} strokeWidth={1.8} aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* WhatsApp */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="target"
                className="group flex items-center justify-between gap-3 rounded-[16px] border border-[#E2E8F0] bg-white p-3.5 shadow-[0_4px_16px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#20B8D0]/60 hover:shadow-[0_10px_24px_rgba(32,184,208,0.10)]"
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[#ECFDF5] text-[#07875B]">
                    <WhatsappIcon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.82rem] font-semibold text-[#0B1020]">
                      WhatsApp
                    </span>
                    <span className="data block truncate text-[0.85rem] text-[#526079]">
                      {WHATSAPP_DISPLAY}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="shrink-0 text-[#94A3B8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#20B8D0]"
                />
              </a>

              {/* Location */}
              <div className="flex items-center justify-between gap-3 rounded-[16px] border border-[#E2E8F0] bg-white p-3.5 shadow-[0_4px_16px_rgba(15,23,42,0.04)]">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-[#F5F3FF] text-[#7C3AED]">
                    <MapPin size={18} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[0.82rem] font-semibold text-[#0B1020]">
                      Location
                    </span>
                    <span className="block truncate text-[0.85rem] text-[#526079]">
                      {LOCATION_TEXT}
                    </span>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#F8FAFC] px-2.5 py-1 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[#526079]">
                  Remote
                </span>
              </div>
            </div>

            {/* Social profiles */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5">
              <span className={fieldLabelClass}>Find me online</span>
              <ul className="flex items-center gap-2.5">
                {socialLinks.map(s => (
                  <li key={s.label}>
                    <a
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
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* ===== RIGHT COLUMN (58%) — Floating Form Card + Backdrop + Flight Path ===== */}
          <Reveal delay={0.12} className="contact-stage relative min-w-0">
            {/* Technical grid + cyan glow + tilted cyan backdrop */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden sm:-inset-4 sm:overflow-visible">
              <div className="contact-grid-bg grid-bg absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,#000_35%,transparent_75%)]" />
              <div
                className="ambient-glow top-[8%] right-[6%] h-[65%] w-[70%]"
                style={{ background: 'radial-gradient(circle, rgba(32, 184, 208, 0.18), transparent 68%)' }}
              />
            </div>

            <div className="contact-card-backdrop" aria-hidden="true" />

            {/* Form Card */}
            <div className="relative z-[2] rounded-[24px] border border-[#E2E8F0] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08),0_2px_10px_rgba(15,23,42,0.04)] sm:p-8 lg:p-9">
              {/* Decorative floating envelope + cyan sparks (top-right, outside fields) */}
              <div aria-hidden="true" className="pointer-events-none absolute right-6 top-6 hidden items-center gap-2 sm:flex">
                <div className="flex flex-col items-end gap-1">
                  <span className="block h-1 w-3.5 rotate-[-24deg] rounded-full bg-[#20B8D0]" />
                  <span className="block h-1 w-2.5 rotate-[14deg] rounded-full bg-[#20B8D0]/75" />
                </div>
                <svg viewBox="0 0 64 52" fill="none" className="h-12 w-14 rotate-[10deg] drop-shadow-[0_8px_14px_rgba(32,184,208,0.22)]">
                  <rect x="4" y="8" width="56" height="38" rx="10" fill="#E6F7FB" stroke="#20B8D0" strokeWidth="1.5" strokeOpacity="0.45" />
                  <path d="M8 13L32 30L56 13" stroke="#20B8D0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 42L24 27M56 42L40 27" stroke="#20B8D0" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.45" />
                </svg>
              </div>

              {/* Card Header */}
              <div className="flex items-start gap-4 pr-0 sm:pr-20">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border border-[#20B8D0]/25 bg-[#E6F7FB] text-[#0891b2]">
                  <Mail size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-[1.4rem] font-bold tracking-[-0.02em] text-[#0B1020] sm:text-[1.55rem]">
                    Send me a message
                  </h3>
                  <p className="mt-1 text-[0.92rem] text-[#526079]">
                    Have something interesting in mind? Tell me about it.
                  </p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col gap-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className={fieldLabelClass}>
                      Full Name <span className="text-[#20B8D0]" aria-hidden="true">*</span>
                    </label>
                    <div className="relative">
                      <User
                        size={16}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                      />
                      <input
                        ref={nameRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={e => {
                          const value = e.target.value
                          setFormData(f => ({ ...f, name: value }))
                          if (errors.name) setErrors(prev => ({ ...prev, name: undefined }))
                        }}
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className={`${fieldBaseClass} py-2.5 pl-10 pr-3.5`}
                      />
                    </div>
                    {errors.name && (
                      <p id="name-error" className="text-[0.82rem] text-[color:var(--err)]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className={fieldLabelClass}>
                      Email Address <span className="text-[#20B8D0]" aria-hidden="true">*</span>
                    </label>
                    <div className="relative">
                      <Mail
                        size={16}
                        strokeWidth={1.7}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                      />
                      <input
                        ref={emailRef}
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={e => {
                          const value = e.target.value
                          setFormData(f => ({ ...f, email: value }))
                          if (errors.email) setErrors(prev => ({ ...prev, email: undefined }))
                        }}
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`${fieldBaseClass} py-2.5 pl-10 pr-3.5`}
                      />
                    </div>
                    {errors.email && (
                      <p id="email-error" className="text-[0.82rem] text-[color:var(--err)]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-subject" className={fieldLabelClass}>
                    Subject <span className="text-[#20B8D0]" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <FileText
                      size={16}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                    />
                    <input
                      ref={subjectRef}
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      placeholder="Project collaboration, full-time role, or quick question"
                      value={formData.subject}
                      onChange={e => {
                        const value = e.target.value
                        setFormData(f => ({ ...f, subject: value }))
                        if (errors.subject) setErrors(prev => ({ ...prev, subject: undefined }))
                      }}
                      aria-invalid={errors.subject ? true : undefined}
                      aria-describedby={errors.subject ? 'subject-error' : undefined}
                      className={`${fieldBaseClass} py-2.5 pl-10 pr-3.5`}
                    />
                  </div>
                  {errors.subject && (
                    <p id="subject-error" className="text-[0.82rem] text-[color:var(--err)]">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className={fieldLabelClass}>
                    Message <span className="text-[#20B8D0]" aria-hidden="true">*</span>
                  </label>
                  <div className="relative">
                    <MessageSquare
                      size={16}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-3.5 text-[#94A3B8]"
                    />
                    <textarea
                      ref={messageRef}
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      placeholder="What are you building, and how can I help?"
                      value={formData.message}
                      onChange={e => {
                        const value = e.target.value
                        setFormData(f => ({ ...f, message: value }))
                        if (errors.message) setErrors(prev => ({ ...prev, message: undefined }))
                      }}
                      aria-invalid={errors.message ? true : undefined}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={`${fieldBaseClass} resize-y py-2.5 pl-10 pr-3.5`}
                    />
                  </div>
                  {errors.message && (
                    <p id="message-error" className="text-[0.82rem] text-[color:var(--err)]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Primary CTA Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  data-cursor="target"
                  className="contact-submit-btn group"
                >
                  {submitting ? (
                    <Loader2 size={17} strokeWidth={1.8} aria-hidden="true" className="animate-spin" />
                  ) : (
                    <Send
                      size={16}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="text-[#20B8D0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  )}
                  <span>{submitting ? 'Opening mail client...' : 'Send Message'}</span>
                  {!submitting && (
                    <ArrowRight
                      size={16}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  )}
                </button>

                {status && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`rounded-[12px] border px-3.5 py-2.5 text-[0.85rem] font-medium ${
                      status.type === 'success'
                        ? 'border-[#07875B]/20 bg-[#F0FDF4] text-[#07875B]'
                        : 'border-[color:var(--err)]/25 bg-[color:var(--err)]/10 text-[color:var(--err)]'
                    }`}
                  >
                    {status.text}
                  </p>
                )}

                {/* Bottom card trust row */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4 text-[0.8rem] text-[#526079]">
                  <span className="inline-flex items-center gap-2">
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#07875B]" />
                    Usually responds within 24 hours.
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck size={15} strokeWidth={1.8} aria-hidden="true" className="text-[#20B8D0]" />
                    Direct email draft · No tracking
                  </span>
                </div>
              </form>
            </div>

            {/* Curved flight path + paper plane underneath bottom-right corner */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 56"
              fill="none"
              className="pointer-events-none relative -mt-3 ml-auto mr-2 hidden h-12 w-[78%] sm:block"
            >
              <path
                d="M12 12C115 50 292 52 384 18"
                stroke="#20B8D0"
                strokeWidth="1.8"
                strokeDasharray="5 6"
                strokeLinecap="round"
                strokeOpacity="0.65"
              />
              <path
                d="M378 16L406 8L392 31L387 21L378 16Z"
                fill="#20B8D0"
              />
              <path
                d="M387 21L406 8"
                stroke="#0B1020"
                strokeOpacity="0.2"
                strokeWidth="1.2"
              />
            </svg>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
