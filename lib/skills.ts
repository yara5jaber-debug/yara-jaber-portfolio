import type { Lang } from './i18n'
import { getProject } from './projects'
import { galleryItems } from './gallery'

type L = Record<Lang, string>

// Every skill below comes from Yara's CV and her real projects. There are NO proficiency levels or percentages on purpose.
// `projects` lists only the projects where the skill is actually part of the project's documented stack or features.
export type ProjectId = 'talaq' | 'edutrack' | 'prayer-times' | 'photography-booking' | 'user-management-system'
export type SkillGroupId = 'frontend' | 'backend' | 'databases' | 'tools' | 'practices'

export type SkillGroup = { id: SkillGroupId; title: L; description: L }
export type Skill = { id: string; group: SkillGroupId; name: L; projects: ProjectId[] }

export const skillGroups: SkillGroup[] = [
  { id: 'frontend', title: { en: 'Frontend', ar: 'الواجهات الأمامية' }, description: { en: 'Languages, frameworks, UI and the React ecosystem.', ar: 'اللغات وأطر العمل وبناء الواجهات ومنظومة React.' } },
  { id: 'backend', title: { en: 'Backend', ar: 'الخلفية' }, description: { en: 'APIs, authentication and integrations.', ar: 'الواجهات البرمجية والمصادقة والتكاملات.' } },
  { id: 'databases', title: { en: 'Databases', ar: 'قواعد البيانات' }, description: { en: 'PostgreSQL, Supabase and database-level security.', ar: 'PostgreSQL وSupabase والحماية على مستوى قاعدة البيانات.' } },
  { id: 'tools', title: { en: 'Tools', ar: 'الأدوات' }, description: { en: 'Version control, hosting and editor.', ar: 'التحكم بالإصدارات والاستضافة والمحرر.' } },
  { id: 'practices', title: { en: 'Development Practices', ar: 'ممارسات التطوير' }, description: { en: 'How I build: validation, interface states, access control.', ar: 'كيف أبني: التحقق وحالات الواجهة والتحكم بالوصول.' } },
]

const same = (s: string): L => ({ en: s, ar: s }) // technology names stay in Latin letters in both languages

export const skills: Skill[] = [
  // Frontend
  { id: 'javascript', group: 'frontend', name: same('JavaScript (ES6+)'), projects: ['prayer-times', 'photography-booking'] },
  { id: 'typescript', group: 'frontend', name: same('TypeScript'), projects: ['talaq', 'edutrack', 'user-management-system'] },
  { id: 'react', group: 'frontend', name: same('React.js'), projects: ['talaq', 'edutrack', 'user-management-system'] },
  { id: 'nextjs', group: 'frontend', name: same('Next.js (App Router)'), projects: ['talaq', 'edutrack', 'user-management-system'] },
  { id: 'html', group: 'frontend', name: same('HTML5'), projects: [] },
  { id: 'css', group: 'frontend', name: same('CSS3'), projects: [] },
  { id: 'tailwind', group: 'frontend', name: same('Tailwind CSS'), projects: ['talaq', 'edutrack', 'user-management-system'] },
  { id: 'bootstrap', group: 'frontend', name: same('Bootstrap'), projects: [] },
  { id: 'flexbox', group: 'frontend', name: same('Flexbox'), projects: [] },
  { id: 'grid', group: 'frontend', name: same('CSS Grid'), projects: [] },
  { id: 'responsive', group: 'frontend', name: { en: 'Responsive Web Design', ar: 'التصميم المتجاوب' }, projects: ['prayer-times', 'photography-booking', 'user-management-system'] },
  { id: 'theme', group: 'frontend', name: { en: 'Light/Dark Mode', ar: 'الوضع الفاتح/الداكن' }, projects: ['edutrack'] },
  { id: 'rtl', group: 'frontend', name: { en: 'Arabic RTL Interfaces', ar: 'واجهات عربية RTL' }, projects: ['talaq'] },
  { id: 'hooks', group: 'frontend', name: same('React Hooks'), projects: [] },
  { id: 'tanstack', group: 'frontend', name: same('TanStack Query'), projects: ['edutrack'] },
  { id: 'rhf', group: 'frontend', name: same('React Hook Form'), projects: ['edutrack'] },
  { id: 'zod', group: 'frontend', name: same('Zod'), projects: ['edutrack'] },
  { id: 'server-actions', group: 'frontend', name: same('Server Actions'), projects: [] },
  // Backend
  { id: 'supabase-auth', group: 'backend', name: same('Supabase Auth'), projects: ['talaq', 'user-management-system'] },
  { id: 'rest', group: 'backend', name: { en: 'REST API Integration', ar: 'التكامل مع REST API' }, projects: ['prayer-times', 'edutrack'] },
  { id: 'axios', group: 'backend', name: same('Axios'), projects: ['prayer-times'] },
  { id: 'gemini', group: 'backend', name: same('Google Gemini API'), projects: ['talaq'] },
  { id: 'json-server', group: 'backend', name: same('JSON Server (mock API)'), projects: ['edutrack', 'user-management-system'] },
  { id: 'crud', group: 'backend', name: { en: 'Front-end CRUD', ar: 'عمليات CRUD من الواجهة' }, projects: ['edutrack'] },
  // Databases
  { id: 'postgres', group: 'databases', name: same('PostgreSQL'), projects: ['talaq'] },
  { id: 'rls', group: 'databases', name: same('Row Level Security'), projects: ['talaq'] },
  { id: 'supabase', group: 'databases', name: same('Supabase'), projects: ['talaq', 'user-management-system'] },
  // Tools
  { id: 'git', group: 'tools', name: same('Git'), projects: ['talaq', 'edutrack', 'user-management-system'] },
  { id: 'github', group: 'tools', name: same('GitHub'), projects: ['talaq', 'edutrack', 'user-management-system'] },
  { id: 'vercel', group: 'tools', name: same('Vercel'), projects: ['talaq', 'edutrack', 'user-management-system'] },
  { id: 'netlify', group: 'tools', name: same('Netlify'), projects: ['prayer-times', 'photography-booking'] },
  { id: 'vscode', group: 'tools', name: same('Visual Studio Code'), projects: [] },
  // Development practices
  { id: 'validation', group: 'practices', name: { en: 'Form validation', ar: 'التحقق من النماذج' }, projects: ['edutrack'] },
  { id: 'states', group: 'practices', name: { en: 'Loading, empty, and error states', ar: 'حالات التحميل والفراغ والخطأ' }, projects: ['edutrack'] },
  { id: 'auth-flows', group: 'practices', name: { en: 'Authentication flows', ar: 'تدفقات تسجيل الدخول' }, projects: ['talaq', 'edutrack', 'user-management-system'] },
  { id: 'rbac', group: 'practices', name: { en: 'Role-based access control', ar: 'التحكم بالصلاحيات حسب الأدوار' }, projects: ['talaq'] },
]

export const skillsOf = (group: SkillGroupId) => skills.filter((s) => s.group === group)

// Project names and links are read from the real project data, so they can never drift from lib/projects.ts and lib/gallery.ts.
export type ProjectInfo = { id: ProjectId; name: string; href: string; featured: boolean }
export function projectInfo(id: ProjectId): ProjectInfo | null {
  const featured = getProject(id)
  if (featured) return { id, name: featured.name, href: `/projects/${featured.slug}`, featured: true }
  const g = galleryItems.find((p) => p.slug === id && p.status === 'published')
  return g ? { id, name: g.name, href: '/#gallery', featured: false } : null
}

// Skills that appear in at least one of the same projects as `skill` (derived from the data above, nothing invented).
export const relatedSkills = (skill: Skill): Skill[] =>
  skills.filter((o) => o.id !== skill.id && o.projects.some((p) => skill.projects.includes(p)))