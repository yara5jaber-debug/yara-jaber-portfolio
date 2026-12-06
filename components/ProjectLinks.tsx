'use client'
import Link from 'next/link'
import { usePrefs } from './PrefsProvider'
import type { Project } from '@/lib/projects'

// Call-to-action row shared by the homepage showcases and the case-study pages.
export default function ProjectLinks({ project, caseStudy = true }: { project: Project; caseStudy?: boolean }) {
  const { t } = usePrefs()
  const s = t.projectsSection
  return (
    <div className="pj-links">
      {caseStudy && (
        <Link href={`/projects/${project.slug}`} className="btn btn-solid">
          {s.view} <span aria-hidden="true" className="pj-arrow inline-block rtl:-scale-x-100">→</span>
        </Link>
      )}
      <a href={project.links.live} target="_blank" rel="noopener noreferrer" className={`btn ${caseStudy ? 'btn-ghost' : 'btn-solid'}`}>
        {s.live} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">↗</span>
      </a>
      <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="link-u text-sm font-medium">{s.code}</a>
    </div>
  )
}