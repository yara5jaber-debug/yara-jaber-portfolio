'use client'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import ProjectShowcase from './ProjectShowcase'
import SectionHeader from './SectionHeader'
import { projects } from '@/lib/projects'
import '@/app/projects.css'

// 02 / SELECTED WORK. Text comes from lib/i18n.ts (t.projectsSection); project data from lib/projects.ts.
export default function FeaturedProjects() {
  const { t, lang } = usePrefs()
  const s = t.projectsSection
  return (
    <section id="projects" className={`projects${lang === 'ar' ? ' projects-ar' : ''}`} aria-labelledby="projects-title">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <SectionHeader as="h1" num={s.num} label={s.label} titleId="projects-title" title={s.title} statement={s.statement} />

        <div className="section-content">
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
