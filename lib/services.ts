import type { Lang } from '@/lib/i18n'

type L = Record<Lang, string>
export type Service = {
  id: string
  title: L
  summary: L
  covers: L[]
  stack: string[] // Latin-script names
  projects: { name: string; href: string }[]
}

// Every entry restates capabilities documented in About, EduTrack and TALAQ. Copy is provisional until owner approval.
const edutrack = { name: 'EduTrack', href: '/projects/edutrack' }
const talaq = { name: 'TALAQ', href: '/projects/talaq' }

export const services: Service[] = [
  {
    id: 'interfaces',
    title: { en: 'Front-end interfaces', ar: 'واجهات أمامية' },
    summary: { en: 'Responsive interfaces built from reusable components.', ar: 'واجهات متجاوبة مبنية من مكوّنات قابلة لإعادة الاستخدام.' },
    covers: [
      { en: 'Reusable component structure', ar: 'بنية مكوّنات قابلة لإعادة الاستخدام' },
      { en: 'Responsive layouts for mobile, tablet and desktop', ar: 'تخطيطات متجاوبة للجوال والتابلت وسطح المكتب' },
      { en: 'Light and dark mode', ar: 'الوضعان الفاتح والداكن' },
    ],
    stack: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    projects: [edutrack],
  },
  {
    id: 'data',
    title: { en: 'API integration & data flows', ar: 'التكامل مع واجهات API وتدفق البيانات' },
    summary: { en: 'Connecting interfaces to data, with loading and error states handled.', ar: 'ربط الواجهات بالبيانات مع معالجة حالات التحميل والخطأ.' },
    covers: [
      { en: 'REST API integration and CRUD operations', ar: 'التكامل مع REST API وعمليات CRUD' },
      { en: 'Data fetching and caching', ar: 'جلب البيانات والتخزين المؤقت' },
      { en: 'Form validation', ar: 'التحقق من النماذج' },
      { en: 'Loading and error states', ar: 'حالات التحميل والخطأ' },
    ],
    stack: ['REST APIs', 'TanStack Query', 'React Hook Form', 'Zod'],
    projects: [edutrack],
  },
  {
    id: 'auth',
    title: { en: 'Authentication & access control', ar: 'المصادقة والتحكم بالصلاحيات' },
    summary: { en: 'Sign-in flows and role-based access for different kinds of users.', ar: 'تدفقات تسجيل الدخول وصلاحيات حسب الأدوار لأنواع مختلفة من المستخدمين.' },
    covers: [
      { en: 'Authentication flows', ar: 'تدفقات تسجيل الدخول' },
      { en: 'Role-based access control', ar: 'التحكم بالصلاحيات حسب الأدوار' },
      { en: 'Separate experiences for customers, agents and managers', ar: 'تجارب منفصلة للعملاء والموظفين والمديرين' },
    ],
    stack: ['Supabase Auth', 'Next.js', 'TypeScript'],
    projects: [talaq],
  },
  {
    id: 'security',
    title: { en: 'Database-level security', ar: 'حماية البيانات على مستوى قاعدة البيانات' },
    summary: { en: 'Rules enforced in the database itself, not only in the interface.', ar: 'قواعد تُطبَّق في قاعدة البيانات نفسها، لا في الواجهة فقط.' },
    covers: [
      { en: 'PostgreSQL Row Level Security policies', ar: 'سياسات Row Level Security في PostgreSQL' },
      { en: 'Supabase-backed data', ar: 'بيانات مدعومة بـ Supabase' },
    ],
    stack: ['PostgreSQL', 'Row Level Security', 'Supabase'],
    projects: [talaq],
  },
]