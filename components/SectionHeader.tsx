'use client'
import Reveal from './Reveal'
import '@/app/projects.css'

type Props = {
  num: string
  label: string
  titleId: string
  title: [string, string]
  statement: string
}

// Shared editorial section header for numbered portfolio sections (02 Projects, 03 Gallery, 04 Skills, 06 Journal).
export default function SectionHeader({ num, label, titleId, title, statement }: Props) {
  return (
    <>
      <div className="flex items-end gap-5 lg:gap-8">
        <Reveal><span className="pj-num" aria-hidden="true">{num}</span></Reveal>
        <div className="mb-2 flex flex-1 items-center gap-4 lg:mb-4">
          <Reveal delay={0.1}><p className="kicker">{label}</p></Reveal>
          <Reveal variant="line" delay={0.2} className="h-px flex-1 bg-fg/30" />
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
        <h2 id={titleId} className="pj-title lg:col-span-7">
          <span className="pj-line"><Reveal as="span" variant="rise">{title[0]}</Reveal></span>
          <span className="pj-line pj-accent"><Reveal as="span" variant="rise" delay={0.12}>{title[1]}</Reveal></span>
        </h2>
        <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9"><p className="pj-statement">{statement}</p></Reveal>
      </div>
    </>
  )
}
