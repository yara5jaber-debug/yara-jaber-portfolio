// Verified portfolio facts, assembled strictly from published in-repo sources.
// Relative imports allow both Next.js and Node unit tests to evaluate this module directly.
import type { Lang } from './i18n'
import { publishedCredentials } from './credentials'
import { publishedGalleryProjects } from './gallery'
import { labExperiments } from './lab-data'
import { profile } from './profile'
import { projects } from './projects'
import { services } from './services'
import { site, siteUrl } from './site'
import { skillGroups, skillsOf } from './skills'

type L = { en: string; ar: string }
export type FeaturedFact = { id: string; name: string; href: string; summary: L; stack: string[] }

export const featuredFacts: FeaturedFact[] = [
  {
    id: 'talaq', name: 'TALAQ', href: '/projects/talaq',
    summary: {
      en: 'Arabic (RTL) support-ticket management platform for customers, agents and managers, with manager tools and Google Gemini summaries.',
      ar: 'منصة عربية (RTL) لإدارة تذاكر الدعم للعملاء والموظفين والمديرين، مع أدوات للمدير وملخصات بمساعدة Google Gemini.',
    },
    stack: ['Supabase Auth', 'PostgreSQL Row Level Security', 'Google Gemini'],
  },
  {
    id: 'edutrack', name: 'EduTrack', href: '/projects/edutrack',
    summary: {
      en: 'Learning platform with course discovery, enrollment, lessons, assignments, calendar, profile and progress tracking, in light and dark mode. Authentication is a demo flow, not production authentication.',
      ar: 'منصة تعلّم تضم استكشاف الدورات والتسجيل والدروس والواجبات والتقويم والملف الشخصي وتتبّع التقدّم، بوضعين فاتح وداكن. المصادقة تجريبية وليست مصادقة إنتاجية.',
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'React Hook Form', 'Zod', 'JSON Server'],
  },
]

const hasText = (v?: string | null) => Boolean(v && v.trim().length > 0)

// Build grounded, published-only portfolio context for the Ask Yara API route.
export function buildPortfolioKnowledge(lang: Lang): string {
  const isAr = lang === 'ar'

  const identityLines = isAr
    ? [
        '## الهوية المعتمدة',
        `- الاسم: يارا جبر / YARA JABER (${profile.fullName})`,
        `- المسمى المهني الحالي: ${profile.title.ar}`,
        '- الهدف المهني المستقبلي: أن تصبح مطوّرة Full-Stack.',
        `- الشعار المهني: ${profile.tagline.ar}`,
        `- التعليم: ${profile.education.institution} — ${profile.education.degree.ar}`,
        `- اللغات: ${profile.languages.ar}`,
        `- البريد الإلكتروني للتواصل: ${site.email}`,
        ...(site.whatsapp ? [`- قناة التواصل عبر واتساب: ${site.whatsapp}`] : []),
        `- GitHub: ${site.github}`,
        `- LinkedIn: ${site.linkedin}`,
        `- الموقع الرسمي: ${siteUrl}`,
        '- تنبيه مهم: لا يُذكر أي موقع جغرافي (مدينة أو دولة) ولا يُذكر وضع التخرّج أو سنوات غير موثّقة.',
      ]
    : [
        '## Verified Identity',
        `- Name: YARA JABER (${profile.fullName})`,
        `- Current professional title: ${profile.title.en}`,
        '- Future career goal: Become a Full-Stack Developer.',
        `- Tagline: ${profile.tagline.en}`,
        `- Education: ${profile.education.institution} — ${profile.education.degree.en}`,
        `- Languages: ${profile.languages.en}`,
        `- Email: ${site.email}`,
        ...(site.whatsapp ? [`- WhatsApp contact: ${site.whatsapp}`] : []),
        `- GitHub: ${site.github}`,
        `- LinkedIn: ${site.linkedin}`,
        `- Portfolio URL: ${siteUrl}`,
        '- Strict boundary: No geographic location (city/country), no graduation status/year, and no unverified claims.',
      ]

  const featuredLines = projects.map((p) => {
    const highlights = p.highlights[lang].join('; ')
    return `- ${p.name} (/projects/${p.slug}): ${p.category[lang]}. ${p.summary[lang]} Highlights: ${highlights}. Stack: ${p.stack.join(', ')}. Live: ${p.links.live} | GitHub: ${p.links.github}`
  })

  const galleryLines = publishedGalleryProjects.map((g) => {
    const feat = g.features ? ` Features: ${g.features[lang].join('; ')}.` : ''
    const urls = [g.links?.live ? `Live: ${g.links.live}` : '', g.links?.github ? `GitHub: ${g.links.github}` : '']
      .filter(Boolean)
      .join(' | ')
    return `- ${g.name} (${g.category[lang]}): ${g.summary[lang]}${feat} Stack: ${g.stack.join(', ')}.${urls ? ` ${urls}` : ''}`
  })

  const skillsLines = skillGroups.map((group) => {
    const items = skillsOf(group.id).map((s) => s.name[lang]).join(', ')
    if (group.id === 'ai') {
      return `- ${group.title[lang]} (workflow tools, not specialized AI/ML engineering): ${items}`
    }
    return `- ${group.title[lang]}: ${items}`
  })

  const credentialLines = publishedCredentials.map((cred) => {
    if (cred.kind === 'training') {
      return `- ${cred.badge[lang]} — ${cred.organization} | ${cred.role[lang]} (${cred.period[lang]}): ${cred.responsibilities[lang].join(' ')} Note: Practical training experience only, not permanent employment.`
    }
    return `- ${cred.badge[lang]} — ${cred.issuer[lang]}: ${cred.title[lang]} (${cred.hours[lang]}, ${cred.period[lang]}).`
  })

  const serviceLines = services.map((s) => {
    const covers = s.covers.map((c) => c[lang]).join(', ')
    const seen = s.projects.map((p) => p.name).join(', ')
    return `- ${s.title[lang]}: ${s.summary[lang]} Covers: ${covers}. Stack: ${s.stack.join(', ')}. Seen in: ${seen}.`
  })

  const publishedLab = labExperiments.filter(
    (e) => e.status === 'published' && hasText(e.slug) && hasText(e.title.en) && hasText(e.title.ar),
  )
  const labLines = publishedLab.map(
    (e) => `- ${e.title[lang]}: ${e.summary[lang]} Stack: ${e.stack.join(', ')}.`,
  )

  return [
    ...identityLines,
    '',
    '## Featured Projects (TALAQ & EduTrack)',
    ...featuredLines,
    '',
    '## Additional Published Projects',
    ...galleryLines,
    '',
    '## Verified Skills',
    ...skillsLines,
    '',
    '## Verified Training & Certificate (Strict: no other certificates or employers)',
    ...credentialLines,
    '',
    '## Services',
    ...serviceLines,
    '',
    '## Yara Lab Interactive Experiments',
    ...labLines,
  ].join('\n')
}
