'use client'
import Reveal from './Reveal'
import '@/app/projects.css'

type Props = {
  as?: 'h1' | 'h2'
  num: string
  label: string
  titleId: string
  title: [string, string]
  statement: string
}

// Shared editorial section header with understated index kicker (no giant outlined numerals).
export default function SectionHeader({ as: Heading = 'h2', num, label, titleId, title, statement }: Props) {
  return (
    <>
      <div className="flex items-center gap-4">
        <Reveal><span className="pj-index" aria-hidden="true">{num}</span></Reveal>
        <Reveal delay={0.05}><p className="kicker text-muted">{label}</p></Reveal>
        <Reveal variant="line" delay={0.1} className="h-px flex-1 bg-line" />
      </div>

      <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-end">
        <Heading id={titleId} className="pj-title lg:col-span-7">
          <span className="pj-line"><Reveal as="span" variant="rise">{title[0]}</Reveal></span>
          <span className="pj-line pj-accent"><Reveal as="span" variant="rise" delay={0.08}>{title[1]}</Reveal></span>
        </Heading>
        <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9"><p className="pj-statement">{statement}</p></Reveal>
      </div>
    </>
  )
}
