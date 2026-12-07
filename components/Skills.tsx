'use client'
import Link from 'next/link'
import { useState } from 'react'
import { usePrefs } from './PrefsProvider'
import Reveal from './Reveal'
import { digits } from '@/lib/projects'
import { projectInfo, relatedSkills, skillGroups, skills, skillsOf, type SkillGroupId } from '@/lib/skills'
import '@/app/projects.css'
import '@/app/gallery.css'
import '@/app/skills.css'

// 04 / SKILLS. Pick a category, pick a skill, see the real projects it appears in and which skills share those projects.
// All data lives in lib/skills.ts (no proficiency levels); text lives in lib/i18n.ts (t.skillsSection).
export default function Skills() {
  const { t, lang } = usePrefs()
  const s = t.skillsSection
  const [groupId, setGroupId] = useState<SkillGroupId>('frontend')
  const [skillId, setSkillId] = useState<string>(skillsOf('frontend')[0].id)

  const group = skillGroups.find((g) => g.id === groupId) ?? skillGroups[0]
  const list = skillsOf(group.id)
  const skill = skills.find((k) => k.id === skillId) ?? list[0]
  const related = relatedSkills(skill)
  const relatedIds = new Set(related.map((r) => r.id))
  const used = skill.projects.map((id) => projectInfo(id)).filter((p) => p !== null)

  const pickGroup = (id: SkillGroupId) => { setGroupId(id); setSkillId(skillsOf(id)[0].id) }
  const jumpTo = (id: string) => { const k = skills.find((x) => x.id === id); if (k) { setGroupId(k.group); setSkillId(k.id) } }

  return (
    <section id="skills" className={`skills${lang === 'ar' ? ' skills-ar' : ''}`} aria-labelledby="skills-title">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex items-end gap-5 lg:gap-8">
          <Reveal><span className="pj-num" aria-hidden="true">{s.num}</span></Reveal>
          <div className="mb-2 flex flex-1 items-center gap-4 lg:mb-4">
            <Reveal delay={0.1}><p className="kicker">{s.label}</p></Reveal>
            <Reveal variant="line" delay={0.2} className="h-px flex-1 bg-fg/30" />
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
          <h2 id="skills-title" className="pj-title lg:col-span-7">
            <span className="pj-line"><Reveal as="span" variant="rise">{s.title[0]}</Reveal></span>
            <span className="pj-line pj-accent"><Reveal as="span" variant="rise" delay={0.12}>{s.title[1]}</Reveal></span>
          </h2>
          <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9"><p className="pj-statement">{s.statement}</p></Reveal>
        </div>

        <div className="sk-grid">
          <nav className="sk-groups" aria-label={s.groups}>
            {skillGroups.map((g, i) => {
              const on = g.id === groupId
              return (
                <Reveal key={g.id} delay={i * 0.06}>
                  <button type="button" className={`sk-group${on ? ' is-on' : ''}`} aria-pressed={on} onClick={() => pickGroup(g.id)}>
                    <span className="sk-group-num">{digits(`0${i + 1}`, lang)}</span>
                    <span className="sk-group-title">{g.title[lang]}</span>
                    <span className="sk-group-count kicker">{digits(String(skillsOf(g.id).length), lang)} {s.skillsWord}</span>
                    <span className="sk-group-desc">{g.description[lang]}</span>
                  </button>
                </Reveal>
              )
            })}
          </nav>

          <div className="sk-main">
            <ul key={group.id} className="sk-list" aria-label={`${s.list}: ${group.title[lang]}`}>
              {list.map((k, i) => (
                <li key={k.id} style={{ ['--i' as string]: i }}>
                  <button
                    type="button"
                    className={`sk-skill${k.id === skill.id ? ' is-on' : ''}${relatedIds.has(k.id) ? ' is-related' : ''}`}
                    aria-pressed={k.id === skill.id}
                    onClick={() => setSkillId(k.id)}
                    dir="ltr"
                  >
                    {k.name[lang]}
                  </button>
                </li>
              ))}
            </ul>

            <div key={skill.id} className="sk-detail" aria-live="polite">
              <div>
                <p className="kicker sk-detail-group">{skillGroups.find((g) => g.id === skill.group)?.title[lang]}</p>
                <h3 className="sk-detail-name" dir="ltr">{skill.name[lang]}</h3>
              </div>
              <div className="sk-detail-body">
                <p className="kicker sk-label">{s.usedIn}</p>
                {used.length > 0 ? (
                  <ul className="sk-projects">
                    {used.map((p) => (
                      <li key={p.id}>
                        <Link href={p.href} className="sk-proj">
                          <span className="sk-proj-name" dir="ltr">{p.name}</span>
                          <span aria-hidden="true" className="sk-proj-arrow rtl:-scale-x-100">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="sk-none">{s.noProjects}</p>
                )}
                {related.length > 0 && (
                  <>
                    <p className="kicker sk-label sk-label-2">{s.together}</p>
                    <ul className="sk-related">
                      {related.map((r) => (
                        <li key={r.id}><button type="button" className="sk-chip" dir="ltr" onClick={() => jumpTo(r.id)}>{r.name[lang]}</button></li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <Reveal>
          <a href="#experience" className="gal-next">
            <span className="kicker">{s.next}</span>
            <span className="gal-next-name">{t.nav.experience}</span>
            <span aria-hidden="true" className="gal-next-arrow">↓</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}