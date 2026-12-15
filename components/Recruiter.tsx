'use client'
import Link from 'next/link'
import { usePrefs } from './PrefsProvider'
import { digits } from '@/lib/projects'
import { featuredFacts } from '@/lib/knowledge'
import { projectInfo, skillGroups, skills, skillsOf } from '@/lib/skills'
import { site } from '@/lib/site'
import '@/app/recruiter.css'

// Built only from existing verified data: About rows, lib/knowledge.ts, lib/skills.ts, lib/site.ts.
// No experience, certificates, education dates or student label.
const moreProjects = Array.from(new Set(skills.flatMap((s) => s.projects)))
  .map((id) => projectInfo(id))
  .filter((p) => p !== null)
  .filter((p) => !featuredFacts.some((f) => f.name === p.name))

export default function Recruiter() {
  const { t, lang } = usePrefs()
  const r = t.recruiterSection
  const sec = r.sections
  const num = (i: number) => digits(String(i).padStart(2, '0'), lang)
  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
  const hasMore = moreProjects.length > 0

  return (
    <div className={`rc${lang === 'ar' ? ' rc-ar' : ''}`}>
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="rc-grid">
          <aside className="rc-side">
            <p className="kicker rc-kicker">{r.label}</p>
            <h1 className="rc-name">{t.name[0]} <span>{t.name[1]}</span></h1>
            <p className="rc-role">{r.role}</p>
            <p className="rc-brand">{t.footerSection.statement}</p>
            <ul className="rc-actions" aria-label={r.actions}>
              {/* Temporarily disabled until the verified final CV PDF is ready for deployment. */}
              <li>
                <button
                  type="button"
                  disabled
                  aria-label={`${t.cv} — ${t.cvPending}`}
                  title={t.cvPending}
                  className="btn btn-solid cursor-not-allowed opacity-60"
                >
                  {t.cv}
                </button>
              </li>
              <li><a href={`mailto:${site.email}`} className="btn btn-ghost">{r.email}</a></li>
              <li><a href={site.linkedin} {...ext} className="rc-act"><span dir="ltr">LinkedIn</span><span aria-hidden="true">↗</span><span className="sr-only"> {r.newTab}</span></a></li>
              <li><a href={site.github} {...ext} className="rc-act"><span dir="ltr">GitHub</span><span aria-hidden="true">↗</span><span className="sr-only"> {r.newTab}</span></a></li>
              <li><button type="button" className="rc-act" onClick={() => window.print()}><span>{r.print}</span><span aria-hidden="true">⎙</span></button></li>
              <li><Link href="/" className="rc-act"><span>{r.full}</span><span aria-hidden="true" className="rtl:-scale-x-100">→</span></Link></li>
            </ul>
          </aside>

          <div className="rc-main">
            <section aria-labelledby="rc-snap" className="rc-sec">
              <h2 id="rc-snap" className="rc-h"><span>{num(1)}</span>{sec.snapshot}</h2>
              <dl className="rc-rows">
                {t.aboutSection.rows.map((row) => (
                  <div key={row.k} className="rc-row"><dt className="kicker">{row.k}</dt><dd dir={row.ltr ? 'ltr' : undefined}>{row.v}</dd></div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="rc-proj" className="rc-sec">
              <h2 id="rc-proj" className="rc-h"><span>{num(2)}</span>{sec.projects}</h2>
              <ul className="rc-projects">
                {featuredFacts.map((f) => (
                  <li key={f.id} className="rc-project">
                    <h3 dir="ltr" className="rc-pname">{f.name}</h3>
                    <p className="rc-psum">{f.summary[lang]}</p>
                    <ul className="rc-chips" dir="ltr">{f.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                    <Link href={f.href} className="link-u rc-case">{r.caseStudy}</Link>
                  </li>
                ))}
              </ul>
            </section>

            {hasMore && (
              <section aria-labelledby="rc-more" className="rc-sec">
                <h2 id="rc-more" className="rc-h"><span>{num(3)}</span>{sec.more}</h2>
                <ul className="rc-list">
                  {moreProjects.map((p) => (
                    <li key={p.id}><Link href={p.href} className="rc-link"><span dir="ltr">{p.name}</span><span aria-hidden="true" className="rtl:-scale-x-100">→</span></Link></li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="rc-skills" className="rc-sec">
              <h2 id="rc-skills" className="rc-h"><span>{num(hasMore ? 4 : 3)}</span>{sec.skills}</h2>
              <div className="rc-skillgroups">
                {skillGroups.map((g) => (
                  <div key={g.id} className="rc-skillgroup">
                    <h3 className="kicker">{g.title[lang]}</h3>
                    <ul className="rc-slash" dir="ltr">{skillsOf(g.id).map((s) => <li key={s.id}>{s.name[lang]}</li>)}</ul>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="rc-contact" className="rc-sec">
              <h2 id="rc-contact" className="rc-h"><span>{num(hasMore ? 5 : 4)}</span>{sec.contact}</h2>
              <p className="rc-contact-line">{r.contactLine}</p>
              <a href={`mailto:${site.email}`} className="rc-mail" dir="ltr">{site.email}</a>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}