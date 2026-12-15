import type { Lang } from './i18n'

type L = Record<Lang, string>

// Single source of truth for shared professional identity facts across portfolio, SEO, JSON-LD, Ask Yara, and CV.
export const profile = {
  fullName: 'Yara Hamed Jaber',
  shortName: {
    en: ['YARA', 'JABER'] as [string, string],
    ar: ['يارا', 'جبر'] as [string, string],
  },
  title: {
    en: 'Front-End Developer | React.js | Next.js | TypeScript',
    ar: 'مطوّرة واجهات أمامية (Front-End) | React.js | Next.js | TypeScript',
  } satisfies L,
  tagline: {
    en: 'Front-end today. Full-stack tomorrow.',
    ar: 'واجهات أمامية اليوم. وتطوير متكامل (Full-Stack) غداً.',
  } satisfies L,
  languages: {
    en: 'Arabic · English',
    ar: 'العربية · الإنجليزية',
  } satisfies L,
  education: {
    institution: 'Al-Azhar University',
    degree: {
      en: "Bachelor's Degree in Computer Systems Engineering",
      ar: 'بكالوريوس هندسة أنظمة الحاسوب',
    } satisfies L,
  },
} as const
