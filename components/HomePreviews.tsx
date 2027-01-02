import PreviewImage from './PreviewImage'
import Link from 'next/link'
import { dict, type Lang } from '@/lib/i18n'
import type { PublishedCredential } from '@/lib/credentials'
import type { Experiment } from '@/lib/lab'
import { digits, projects } from '@/lib/projects'
import { services } from '@/lib/services'
import { site } from '@/lib/site'
import { skillGroups, skillsOf } from '@/lib/skills'

type Props = {
  credentials: PublishedCredential[]
  experiments: Experiment[]
}

function text(get: (lang: Lang) => string) {
  const en = get('en')
  const ar = get('ar')
  return en === ar ? en : <><span className="hp-en" lang="en">{en}</span><span className="hp-ar-text" lang="ar">{ar}</span></>
}

export default function HomePreviews({ credentials, experiments }: Props) {
  const num = (v: number) => text((lang) => digits(String(v).padStart(2, '0'), lang))
  const arrow = <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>

  return (
    <div className="hp-wrap">
      {/* 01 / ABOUT PREVIEW */}
      <section id="about" className="hp-sec" aria-labelledby="hp-about-title">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="hp-kicker-row">
            <span className="pj-index" aria-hidden="true">{num(1)}</span>
            <p className="kicker text-muted">{text((lang) => dict[lang].aboutSection.label)}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 id="hp-about-title" className="hp-heading">
                {text((lang) => dict[lang].aboutSection.title[0])} <span className="text-accent">{text((lang) => dict[lang].aboutSection.title[1])}</span>
              </h2>
              <p className="hp-copy mt-3">{text((lang) => dict[lang].aboutSection.lead)}</p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 lg:text-end">
              <Link prefetch={false} href="/about" className="link-u text-sm font-medium">
                {text((lang) => lang === 'ar' ? 'اقرأ النبذة الكاملة' : 'Read full profile')} {arrow}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / PROJECTS PREVIEW */}
      <section id="projects" className="hp-sec" aria-labelledby="hp-projects-title">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="hp-kicker-row">
            <span className="pj-index" aria-hidden="true">{num(2)}</span>
            <p className="kicker text-muted">{text((lang) => dict[lang].projectsSection.label)}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
          </div>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="hp-projects-title" className="hp-heading">
              {text((lang) => dict[lang].projectsSection.title[0])} <span className="text-accent">{text((lang) => dict[lang].projectsSection.title[1])}</span>
            </h2>
            <Link id="gallery" prefetch={false} href="/projects#gallery" className="link-u text-sm font-medium">
              {text((lang) => lang === 'ar' ? 'عرض جميع المشاريع والمعرض' : 'All projects & gallery')} {arrow}
            </Link>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {projects.map((p) => {
              const cover = p.media[0]
              return (
                <article key={p.slug} className="hp-card">
                  {cover?.ready && (
                    <Link prefetch={false} href={`/projects/${p.slug}`} className="hp-thumb">
                      <PreviewImage
                        src={cover.file}
                        alt={cover.alt}
                        fill
                        sizes="(min-width: 768px) 46vw, 100vw"
                        className="object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </Link>
                  )}
                  <div className="mt-4">
                    <p className="kicker text-muted">{text((lang) => p.category[lang])}</p>
                    <h3 className="hp-card-title mt-2" dir="ltr">
                      <Link prefetch={false} href={`/projects/${p.slug}`} className="hover:text-accent transition-colors">
                        {p.name}
                      </Link>
                    </h3>
                    <p className="hp-copy mt-2">{text((lang) => p.summary[lang])}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-4 text-sm font-medium">
                      <Link prefetch={false} href={`/projects/${p.slug}`} className="link-u">
                        {text((lang) => dict[lang].projectsSection.view)} {arrow}
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 03 / SKILLS PREVIEW */}
      <section id="skills" className="hp-sec" aria-labelledby="hp-skills-title">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="hp-kicker-row">
            <span className="pj-index" aria-hidden="true">{num(3)}</span>
            <p className="kicker text-muted">{text((lang) => dict[lang].skillsSection.label)}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
          </div>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="hp-skills-title" className="hp-heading">
              {text((lang) => dict[lang].skillsSection.title[0])} <span className="text-accent">{text((lang) => dict[lang].skillsSection.title[1])}</span>
            </h2>
            <Link prefetch={false} href="/skills" className="link-u text-sm font-medium">
              {text((lang) => lang === 'ar' ? 'استكشف المهارات كاملة' : 'Explore full skills')} {arrow}
            </Link>
          </div>
          <dl className="hp-list mt-6">
            {skillGroups.map((g) => {
              const skills = skillsOf(g.id)
              const suffix = skills.length > 5 ? ` · +${skills.length - 5}` : ''
              return (
                <div key={g.id} className="hp-list-row">
                  <dt className="font-medium">{text((lang) => g.title[lang])}</dt>
                  <dd className="text-muted" dir="ltr">
                    {text((lang) => skills.slice(0, 5).map((skill) => skill.name[lang]).join(' · ') + suffix)}
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
      </section>

      {/* 04 / EXPERIENCE & CREDENTIALS PREVIEW */}
      <section id="experience" className="hp-sec" aria-labelledby="hp-exp-title">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="hp-kicker-row">
            <span className="pj-index" aria-hidden="true">{num(4)}</span>
            <p className="kicker text-muted">{text((lang) => dict[lang].credentialsSection.label)}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
          </div>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="hp-exp-title" className="hp-heading">
              {text((lang) => dict[lang].credentialsSection.title[0])} <span className="text-accent">{text((lang) => dict[lang].credentialsSection.title[1])}</span>
            </h2>
            <Link prefetch={false} href="/experience" className="link-u text-sm font-medium">
              {text((lang) => lang === 'ar' ? 'عرض الشهادات والوثائق' : 'View credentials & PDFs')} {arrow}
            </Link>
          </div>
          <ul className="hp-list mt-6">
            {credentials.map((c) => (
              <li key={c.id} className="hp-list-row">
                <span className="font-medium">
                  {text((lang) => c.kind === 'training' ? `${c.role[lang]} — ${c.organization}` : `${c.title[lang]} — ${c.issuer[lang]}`)}
                </span>
                <span className="text-muted">{text((lang) => c.period[lang])}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 & 06 / SERVICES & YARA LAB COMPACT PREVIEWS */}
      <section id="services" className="hp-sec" aria-labelledby="hp-services-title">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="hp-kicker-row">
                <span className="pj-index" aria-hidden="true">{num(5)}</span>
                <p className="kicker text-muted">{text((lang) => dict[lang].servicesSection.label)}</p>
                <span aria-hidden="true" className="h-px flex-1 bg-line" />
              </div>
              <h2 id="hp-services-title" className="hp-heading mt-5">
                {text((lang) => dict[lang].servicesSection.title[0])} <span className="text-accent">{text((lang) => dict[lang].servicesSection.title[1])}</span>
              </h2>
              <ul className="hp-compact-ul mt-4">
                {services.map((s) => (
                  <li key={s.id}>{text((lang) => s.title[lang])}</li>
                ))}
              </ul>
              <div className="mt-5">
                <Link prefetch={false} href="/services" className="link-u text-sm font-medium">
                  {text((lang) => lang === 'ar' ? 'تفاصيل الخدمات' : 'Explore services')} {arrow}
                </Link>
              </div>
            </div>

            <div id="lab">
              <div className="hp-kicker-row">
                <span className="pj-index" aria-hidden="true">{num(6)}</span>
                <p className="kicker text-muted">{text((lang) => dict[lang].labSection.label)}</p>
                <span aria-hidden="true" className="h-px flex-1 bg-line" />
              </div>
              <h2 className="hp-heading mt-5">
                {text((lang) => dict[lang].labSection.title[0])} <span className="text-accent">{text((lang) => dict[lang].labSection.title[1])}</span>
              </h2>
              <ul className="hp-compact-ul mt-4">
                {experiments.map((e) => (
                  <li key={e.id}>{text((lang) => e.title[lang])}</li>
                ))}
              </ul>
              <div className="mt-5">
                <Link prefetch={false} href="/lab" className="link-u text-sm font-medium">
                  {text((lang) => lang === 'ar' ? 'فتح مختبر يارا التفاعلي' : 'Open Yara Lab workbenches')} {arrow}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07 / CONTACT PREVIEW */}
      <section id="contact" className="hp-sec" aria-labelledby="hp-contact-title">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="hp-kicker-row">
            <span className="pj-index" aria-hidden="true">{num(7)}</span>
            <p className="kicker text-muted">{text((lang) => dict[lang].contactSection.label)}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 id="hp-contact-title" className="hp-heading">
                {text((lang) => dict[lang].contactSection.title[0])} <span className="text-accent">{text((lang) => dict[lang].contactSection.title[1])}</span>
              </h2>
              <p className="hp-copy mt-2">{text((lang) => dict[lang].contactSection.statement)}</p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link prefetch={false} href="/contact" className="btn btn-solid">
                {text((lang) => dict[lang].getInTouch)} {arrow}
              </Link>
              <a href={`mailto:${site.email}`} className="link-u text-sm font-medium" dir="ltr">
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
