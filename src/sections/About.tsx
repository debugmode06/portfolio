import { ArrowRight } from 'lucide-react'
import { Container, Section } from '../components/ui'
import { KineticText, Reveal } from '../components/Kinetic'
import { scrollToId } from '../lib/smoothScroll'

/* -------------------------------------------------------------------------- *
 *  ABOUT — the thesis. Single centered measure, no card, no columns. The      *
 *  display thesis is the visual centerpiece (high-contrast --ink); three      *
 *  Instrument-serif italic words carry the emphasis (no gradient text). A     *
 *  calm supporting paragraph and one link-underline CTA sit beneath it.       *
 * -------------------------------------------------------------------------- */

export default function About() {
  return (
    <Section id="about" aria-labelledby="about-thesis">
      <Container size="narrow" className="text-center">
        <Reveal>
          <span className="section-index text-[color:var(--accent-strong)]">The thesis</span>
        </Reveal>

        <KineticText
          as="h2"
          id="about-thesis"
          className="thesis mt-6 text-display text-[color:var(--ink)]"
        >
          {[
            'I build across the stack—responsive ',
            <span key="web" className="serif-italic text-[color:var(--ink)]">web apps</span>,
            ', cross-platform ',
            <span key="mobile" className="serif-italic text-[color:var(--ink)]">mobile</span>,
            ' experiences, and scalable APIs. From freelance client builds to founding my own ',
            <span key="saas" className="serif-italic text-[color:var(--ink)]">SaaS startup</span>,
            ', I ship clean, user-focused software end to end.',
          ]}
        </KineticText>

        <Reveal
          as="p"
          delay={0.1}
          className="mx-auto mt-8 max-w-[60ch] text-lede text-[color:var(--ink-muted)]"
        >
          Mohan Sundar (Mohan S) — Computer Science Engineering student at Hindusthan Institute of
          Technology (HIT), Coimbatore, and Full-Stack, Mobile &amp; Web Developer. Proficient in
          JavaScript, Dart, React.js, Flutter, Node.js, Express.js, MongoDB, RESTful APIs, and
          Agile software development.
        </Reveal>

        <Reveal delay={0.16} className="mt-9">
          <a
            href="#contact"
            data-cursor="target"
            onClick={e => {
              e.preventDefault()
              scrollToId('contact')
            }}
            className="link-underline group inline-flex min-h-[44px] items-center gap-2 font-display text-[color:var(--ink)]"
          >
            Start a conversation
            <ArrowRight
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
              className="text-[color:var(--accent-strong)] transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
        </Reveal>
      </Container>
    </Section>
  )
}
