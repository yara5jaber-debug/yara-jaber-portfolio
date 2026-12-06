import type { Lang } from './i18n'
import type { Media } from './projects'

type L = Record<Lang, string>
type LL = Record<Lang, string[]>

// Projects shown in the Creative Project Gallery (TALAQ and EduTrack live in Featured Projects, not here).
// To add a project: append an object to `galleryItems` below. The gallery component never needs to change.
export type GalleryProject = {
  slug: string
  name: string // Latin letters in both languages
  status: 'draft' | 'published' // only 'published' projects with the required fields are shown
  category?: L
  summary?: L
  features?: LL // optional short feature list
  stack?: string[]
  media?: Media[] // media[0] is shown first; more than one adds a view switcher
  links?: { live?: string; github?: string }
  detailsHref?: string // optional: a dedicated details page
}

export type PublishedGalleryProject = GalleryProject & Required<Pick<GalleryProject, 'category' | 'summary' | 'stack' | 'media'>>

// A project is shown only when it is published AND has all the fields the gallery needs.
const isPublishable = (p: GalleryProject): p is PublishedGalleryProject =>
  p.status === 'published' && !!p.category && !!p.summary && !!p.stack && !!p.media && p.media.length > 0

// One screenshot. The file must exist in /public/images/projects/. Use ready: false only for a slot whose file is still missing.
const shot = (file: string, en: string, ar: string, altEn: string, altAr: string, ready = true): Media => ({
  file, ready, alt: { en: altEn, ar: altAr }, caption: { en, ar },
})

export const galleryItems: GalleryProject[] = [
  {
    slug: 'prayer-times',
    name: 'Prayer Times',
    status: 'published',
    category: { en: 'Web Application', ar: 'تطبيق ويب' },
    summary: { en: 'Prayer times by city in a responsive interface.', ar: 'مواقيت الصلاة حسب المدينة في واجهة متجاوبة.' },
    stack: ['JavaScript', 'Axios', 'Aladhan REST API'],
    links: { live: 'https://prayer3times.netlify.app' },
    media: [shot('/images/projects/prayer-times-overview.png', 'Overview', 'نظرة عامة', 'Prayer Times application overview', 'نظرة عامة على تطبيق مواقيت الصلاة')],
  },
  {
    slug: 'photography-booking',
    name: 'Photography Booking',
    status: 'published',
    category: { en: 'Booking Interface', ar: 'واجهة حجز' },
    summary: {
      en: 'A booking interface with session durations, time slots, and booking status.',
      ar: 'واجهة حجز تضم مدد الجلسات والفترات الزمنية وحالة الحجز.',
    },
    stack: ['JavaScript'],
    links: { live: 'https://yara-photography-booking.netlify.app' },
    media: [
      shot('/images/projects/booking-interface-overview.png', 'Booking interface', 'واجهة الحجز', 'Photography Booking interface', 'واجهة حجز جلسات التصوير'),
      // Add this second view only after checking that the file really differs from the overview:
      // shot('/images/projects/booking-interface-selected.png', 'Selected slot', 'فترة مختارة', 'Photography Booking with a selected slot', 'واجهة الحجز مع فترة مختارة'),
    ],
  },
  {
    slug: 'user-management-system',
    name: 'User Management',
    status: 'published',
    category: { en: 'Web Application', ar: 'تطبيق ويب' },
    summary: {
      en: 'Started as a JSON Server training project during AfaaqWare training, then developed into a deployable application using Supabase Auth, a database, and Vercel.',
      ar: 'بدأ كمشروع تدريبي باستخدام JSON Server خلال تدريب AfaaqWare، ثم تطوّر إلى تطبيق قابل للنشر باستخدام Supabase Auth وقاعدة بيانات وVercel.',
    },
    features: {
      en: ['Authentication', 'User listing and searching', 'Editing users', 'Dashboard statistics', 'Profile management', 'Responsive layout', 'Arabic and English support'],
      ar: ['تسجيل الدخول والمصادقة', 'عرض المستخدمين والبحث فيهم', 'تعديل بيانات المستخدمين', 'إحصائيات لوحة التحكم', 'إدارة الملف الشخصي', 'تصميم متجاوب', 'دعم العربية والإنجليزية'],
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    links: { live: 'https://user-management-system-mu-six.vercel.app', github: 'https://github.com/yara5jaber-debug/user-management-system' },
    media: [
      shot('/images/projects/user-management-dashboard.png', 'Dashboard', 'لوحة التحكم', 'User Management System dashboard', 'لوحة تحكم نظام إدارة المستخدمين'),
      shot('/images/projects/user-management-users.png', 'Users list', 'قائمة المستخدمين', 'User Management System users list', 'قائمة المستخدمين في نظام إدارة المستخدمين'),
      shot('/images/projects/user-management-login.png', 'Sign in', 'تسجيل الدخول', 'User Management System sign-in', 'تسجيل الدخول في نظام إدارة المستخدمين'),
    ],
  },
]

export const publishedGalleryProjects: PublishedGalleryProject[] = galleryItems.filter(isPublishable)