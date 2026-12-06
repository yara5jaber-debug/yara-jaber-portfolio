'use client'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import ProjectShowcase from './ProjectShowcase'
import { projects } from '@/lib/projects'
import '@/app/projects.css'

// 02 / SELECTED WORK. Text comes from lib/i18n.ts (t.projectsSection); project data from lib/projects.ts.
export default function FeaturedProjects() {
  const { t, lang } = usePrefs()
  const s = t.projectsSection
  return (
    <section id="projects" className={`projects${lang === 'ar' ? ' projects-ar' : ''}`} aria-labelledby="projects-title">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex items-end gap-5 lg:gap-8">
          <Reveal><span className="pj-num" aria-hidden="true">{s.num}</span></Reveal>
          <div className="mb-2 flex flex-1 items-center gap-4 lg:mb-4">
            <Reveal delay={0.1}><p className="kicker">{s.label}</p></Reveal>
            <Reveal variant="line" delay={0.2} className="h-px flex-1 bg-fg/30" />
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <h2 id="projects-title" className="pj-title lg:col-span-7">
            <span className="pj-line"><Reveal as="span" variant="rise">{s.title[0]}</Reveal></span>
            <span className="pj-line pj-accent"><Reveal as="span" variant="rise" delay={0.12}>{s.title[1]}</Reveal></span>
          </h2>
          <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9"><p className="pj-statement">{s.statement}</p></Reveal>
        </div>

        <div className="mt-20 lg:mt-28">
          {projects.map((p, i) => (
            <div key={p.slug} className="pj-block">
              {i > 0 && <Reveal variant="line" className="pj-divider" />}
              <ProjectShowcase project={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}