'use client'
import Link from 'next/link'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import MediaFrame from './MediaFrame'
import ProjectLinks from './ProjectLinks'
import { digits, otherProject, type Project } from '@/lib/projects'
import '@/app/projects.css'

// Dedicated case-study page for one project. Everything is read from lib/projects.ts.
export default function CaseStudy({ project }: { project: Project }) {
  const { t, lang } = usePrefs()
  const s = t.projectsSection
  const next = otherProject(project.slug)
  const gallery = [...project.media.slice(1), ...(project.extra ?? [])]
  const nameClass = project.layout === 'layered' ? 'pj-name-upright' : 'pj-name-italic'

  return (
    <article className={`cs${lang === 'ar' ? ' cs-ar' : ''}`}>
      <header className="cs-head">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <Reveal>
            <Link href="/#projects" className="link-u kicker">
              <span aria-hidden="true" className="inline-block rtl:-scale-x-100">←</span> {s.back}
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="pj-eyebrow mt-10">
              <span className="pj-index">{digits(project.number, lang)}</span>
              <span className="kicker">{s.caseLabel}</span>
              <span className="kicker cs-dot">{project.category[lang]}</span>
            </div>
          </Reveal>
          <h1 className={`pj-name cs-name ${nameClass}`} dir="ltr">
            <span className="pj-mask"><Reveal as="span" variant="rise">{project.name}</Reveal></span>
          </h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <Reveal delay={0.1} className="lg:col-span-6"><p className="pj-summary cs-lead">{project.summary[lang]}</p></Reveal>
            <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8"><ProjectLinks project={project} caseStudy={false} /></Reveal>
          </div>
          <Reveal delay={0.1} className="mt-12 lg:mt-16">
            <MediaFrame media={project.media[0]} domain={project.domain} sizes="(min-width: 1280px) 1200px, 100vw" priority />
          </Reveal>
        </div>
      </header>

      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="cs-body grid gap-10 lg:grid-cols-12 lg:gap-12">
          <nav className="cs-toc lg:col-span-3" aria-label={s.contents}>
            <p className="kicker">{s.contents}</p>
            <ol>
              {project.caseStudy.map((sec, i) => (
                <li key={sec.id}><a href={`#${sec.id}`}><span>{digits(`0${i + 1}`.slice(-2), lang)}</span>{sec.title[lang]}</a></li>
              ))}
            </ol>
          </nav>

          <div className="lg:col-span-9">
            {project.caseStudy.map((sec, i) => (
              <Reveal key={sec.id} className="cs-section">
                <section id={sec.id} aria-labelledby={`${sec.id}-h`}>
                  <div className="cs-sec-head">
                    <span className="cs-sec-num">{digits(`0${i + 1}`.slice(-2), lang)}</span>
                    <h2 id={`${sec.id}-h`} className="cs-sec-title">{sec.title[lang]}</h2>
                  </div>
                  <div className="cs-sec-body">
                    {sec.body?.[lang].map((p, idx) => <p key={`${sec.id}-p-${idx}`}>{p}</p>)}
                    {sec.list && <ul className="cs-list">{sec.list[lang].map((li, idx) => <li key={`${sec.id}-li-${idx}`}>{li}</li>)}</ul>}
                    {sec.kind === 'stack' && (
                      <ul className="pj-stack cs-stack" dir="ltr" aria-label="Technologies">{project.stack.map((x) => <li key={x}>{x}</li>)}</ul>
                    )}
                    {sec.kind === 'links' && <ProjectLinks project={project} caseStudy={false} />}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>
        </div>

        {gallery.length > 0 && (
          <section className="cs-gallery" aria-label={s.gallery}>
            <p className="kicker">{s.gallery}</p>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              {gallery.map((m, i) => (
                <Reveal key={`${m.file}-${i}`} delay={i * 0.1}>
                  <MediaFrame media={m} domain={project.domain} sizes="(min-width: 768px) 50vw, 100vw" />
                  <p className="kicker cs-cap">{m.caption[lang]}</p>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {next && (
          <Reveal>
            <Link href={`/projects/${next.slug}`} className="cs-next">
              <span className="kicker">{s.next}</span>
              <span className={`pj-name cs-next-name ${next.layout === 'layered' ? 'pj-name-upright' : 'pj-name-italic'}`} dir="ltr">{next.name}</span>
              <span aria-hidden="true" className="cs-next-arrow rtl:-scale-x-100">→</span>
            </Link>
          </Reveal>
        )}
      </div>
    </article>
  )
}