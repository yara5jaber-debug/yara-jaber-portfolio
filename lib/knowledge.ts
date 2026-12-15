// Verified featured-project facts, restated from docs/DOMAIN.md. Single source for Recruiter Mode and the future Ask Yara backend.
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