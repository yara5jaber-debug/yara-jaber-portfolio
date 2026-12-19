'use client'
import Link from 'next/link'
import { usePrefs } from './PrefsProvider'
import WhatsAppLink from './WhatsAppLink'
import { digits } from '@/lib/projects'
import { site } from '@/lib/site'
import '@/app/contact.css'

const links = ['about', 'projects', 'services', 'lab', 'contact'] as const

export default function Footer() {
  const { t, lang } = usePrefs()
  const f = t.footerSection
  const year = digits(String(new Date().getFullYear()), lang)

  return (
    <footer className={`ft${lang === 'ar' ? ' ft-ar' : ''}`}>
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="ft-grid">
          <div className="ft-brand">
            <Link href="/#home" className="ft-mark" aria-label={t.homeAria} dir="ltr">YJ<span>.</span></Link>
            <p className="ft-statement">{f.statement}</p>
          </div>
          <nav aria-label={f.explore} className="ft-col">
            <p className="kicker ft-head">{f.explore}</p>
            <ul>
              {links.map((id) => <li key={id}><Link href={`/#${id}`} className="ft-link">{t.nav[id]}</Link></li>)}
              <li><Link href="/recruiter" className="ft-link">{f.recruiter}</Link></li>
            </ul>
          </nav>
          <div className="ft-col">
            <p className="kicker ft-head">{f.elsewhere}</p>
            <ul>
              <li><a href={`mailto:${site.email}`} className="ft-link" dir="ltr">{site.email}</a></li>
              <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="ft-link" dir="ltr">LinkedIn<span className="sr-only"> {t.contactSection.newTab}</span></a></li>
              <li><a href={site.github} target="_blank" rel="noopener noreferrer" className="ft-link" dir="ltr">GitHub<span className="sr-only"> {t.contactSection.newTab}</span></a></li>
              {site.whatsapp && <li><WhatsAppLink href={site.whatsapp} label={t.contactSection.whatsapp} newTab={t.contactSection.newTab} className="ft-link" /></li>}
              <li><a href={site.cv} download="Yara-Hamed-Jaber-CV.pdf" className="ft-link">{t.cv}</a></li>
            </ul>
          </div>
        </div>
        <div className="ft-bar">
          <p>© {year} <span>{t.name.join(' ')}</span>. {f.rights}</p>
          <Link href="/#home" className="ft-top">{f.top} <span aria-hidden="true">↑</span></Link>
        </div>
      </div>
    </footer>
  )
}
