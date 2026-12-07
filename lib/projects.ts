import type { Lang } from './i18n'

type L = Record<Lang, string>
type LL = Record<Lang, string[]>

// A screenshot slot. `file` is the image in /public/images/projects/; ready: true means the file really exists there.
// While ready is false, the site shows a clearly labelled empty frame (never a fake screenshot).
// width/height are optional: leave them out and the image keeps its own proportions.
export type Media = { file: string; width?: number; height?: number; ready: boolean; alt: L; caption: L }

export type CaseSection = {
  id: string
  title: L
  body?: LL // paragraphs
  list?: LL // bullet list
  kind?: 'stack' | 'links' // special renderers: technology list / live + GitHub buttons
}

export type Project = {
  slug: 'talaq' | 'edutrack'
  number: string
  layout: 'layered' | 'stage' // two different homepage compositions
  name: string // always written in Latin letters, in both languages
  domain: string
  category: L
  summary: L
  highlights: LL // short list for the homepage
  notes?: L[] // small technical annotations beside the layered preview
  stack: string[]
  links: { live: string; github: string }
  media: Media[] // media[0] is the cover; on the homepage these are the previews
  extra?: Media[] // additional views shown only on the case-study page
  caseStudy: CaseSection[]
}

export const digits = (s: string, lang: Lang) => (lang === 'ar' ? s.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]) : s)

export const projects: Project[] = [
  {
    slug: 'talaq',
    number: '01',
    layout: 'layered',
    name: 'TALAQ',
    domain: 'talaq.vercel.app',
    category: { en: 'Arabic Support Ticket Management Platform', ar: 'منصة عربية لإدارة تذاكر الدعم' },
    summary: {
      en: 'TALAQ brings customers, support agents, and managers into one workspace to track support requests from the first message to resolution.',
      ar: 'يجمع TALAQ العملاء ووكلاء الدعم والمديرين في مساحة عمل واحدة لتتبّع طلبات الدعم من أول رسالة حتى الحل.',
    },
    highlights: {
      en: [
        'Separate interfaces and permissions for customers, agents, and managers',
        'Supabase Auth with PostgreSQL Row Level Security',
        'Manager dashboard with overdue ticket monitoring and work assignment',
        'AI-generated conversation summaries with Google Gemini',
      ],
      ar: [
        'واجهات وصلاحيات منفصلة للعملاء والوكلاء والمديرين',
        'Supabase Auth مع سياسات Row Level Security في PostgreSQL',
        'لوحة تحكم للمدير لمراقبة التذاكر المتأخرة وتوزيع العمل',
        'ملخصات محادثات بالذكاء الاصطناعي عبر Google Gemini',
      ],
    },
    notes: [
      { en: 'Arabic RTL', ar: 'واجهة عربية RTL' },
      { en: 'Role-based interfaces', ar: 'واجهات حسب الدور' },
      { en: 'Row Level Security', ar: 'Row Level Security' },
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Google Gemini API'],
    links: { live: 'https://talaq.vercel.app', github: 'https://github.com/yara5jaber-debug/talaq' },
    media: [
      { file: '/images/projects/talaq-ticket-management.png', ready: true, alt: { en: 'TALAQ ticket management screen', ar: 'شاشة إدارة التذاكر في TALAQ' }, caption: { en: 'Ticket management', ar: 'إدارة التذاكر' } },
      { file: '/images/projects/talaq-manager-dashboard.png', ready: true, alt: { en: 'TALAQ manager dashboard', ar: 'لوحة تحكم المدير في TALAQ' }, caption: { en: 'Manager dashboard', ar: 'لوحة تحكم المدير' } },
      { file: '/images/projects/talaq-customer.png', ready: true, alt: { en: 'TALAQ customer interface with a request form and a list of requests', ar: 'واجهة العميل في TALAQ مع نموذج طلب وقائمة طلباته' }, caption: { en: 'Customer interface', ar: 'واجهة العميل' } },
      { file: '/images/projects/talaq-user-profile.png', ready: true, alt: { en: 'TALAQ user profile screen', ar: 'شاشة الملف الشخصي للمستخدم في TALAQ' }, caption: { en: 'User profile', ar: 'الملف الشخصي للمستخدم' } },
      { file: '/images/projects/talaq-login-desktop.png', ready: true, alt: { en: 'TALAQ sign-in screen on desktop', ar: 'شاشة تسجيل الدخول في TALAQ على سطح المكتب' }, caption: { en: 'Sign-in (desktop)', ar: 'تسجيل الدخول (سطح المكتب)' } },
      { file: '/images/projects/talaq-login-mobile.png', ready: true, alt: { en: 'TALAQ sign-in screen on mobile', ar: 'شاشة تسجيل الدخول في TALAQ على الهاتف' }, caption: { en: 'Sign-in (mobile)', ar: 'تسجيل الدخول (الهاتف)' } },
    ],
    caseStudy: [
      {
        id: 'overview',
        title: { en: 'Project Overview', ar: 'نظرة عامة على المشروع' },
        body: {
          en: [
            'TALAQ is a platform that brings customers, support agents, and managers into one workspace to track support requests from the first message to resolution.',
            'It is built with Next.js 16, React 19, TypeScript, Tailwind CSS, Supabase, PostgreSQL, and the Google Gemini API, and it is deployed on Vercel.',
          ],
          ar: [
            'TALAQ منصة تجمع العملاء ووكلاء الدعم والمديرين في مساحة عمل واحدة لتتبّع طلبات الدعم من أول رسالة حتى الحل.',
            'بُنيت المنصة باستخدام Next.js 16 وReact 19 وTypeScript وTailwind CSS وSupabase وPostgreSQL وواجهة Google Gemini، ونُشرت على Vercel.',
          ],
        },
      },
      {
        id: 'goal',
        title: { en: 'Project Goal', ar: 'هدف المشروع' },
        body: {
          en: ['To track every support request from the first message to resolution, in one workspace shared by customers, support agents, and managers.'],
          ar: ['تتبّع كل طلب دعم من أول رسالة حتى الحل، في مساحة عمل واحدة يشترك فيها العملاء ووكلاء الدعم والمديرون.'],
        },
      },
      {
        id: 'roles',
        title: { en: 'User Roles', ar: 'أدوار المستخدمين' },
        body: { en: ['TALAQ has three roles, each with its own interface and permissions.'], ar: ['يضم TALAQ ثلاثة أدوار، ولكل دور واجهته وصلاحياته.'] },
        list: {
          en: [
            'Customers: a dedicated interface and permissions for working with support requests.',
            'Support agents: a dedicated interface and permissions for handling tickets.',
            'Managers: a dedicated interface and permissions, plus the manager dashboard, overdue ticket monitoring, and work assignment.',
          ],
          ar: [
            'العملاء: واجهة وصلاحيات مخصصة للتعامل مع طلبات الدعم.',
            'وكلاء الدعم: واجهة وصلاحيات مخصصة لمعالجة التذاكر.',
            'المديرون: واجهة وصلاحيات مخصصة، إضافة إلى لوحة تحكم المدير ومراقبة التذاكر المتأخرة وتوزيع العمل.',
          ],
        },
      },
      {
        id: 'features',
        title: { en: 'Key Features', ar: 'أبرز الميزات' },
        list: {
          en: [
            'Separate interfaces and permissions for customers, agents, and managers',
            'Supabase authentication',
            'PostgreSQL database with Row Level Security policies',
            'Support ticket tracking',
            'Manager dashboard',
            'Overdue ticket monitoring',
            'Work assignment',
            'AI-generated conversation summaries using Google Gemini',
            'Complete Arabic RTL interface',
            'Demo accounts for exploring the different roles without registration',
          ],
          ar: [
            'واجهات وصلاحيات منفصلة للعملاء والوكلاء والمديرين',
            'تسجيل الدخول عبر Supabase',
            'قاعدة بيانات PostgreSQL مع سياسات Row Level Security',
            'تتبّع تذاكر الدعم',
            'لوحة تحكم المدير',
            'مراقبة التذاكر المتأخرة',
            'توزيع العمل',
            'ملخصات محادثات بالذكاء الاصطناعي عبر Google Gemini',
            'واجهة عربية كاملة بتخطيط RTL',
            'حسابات تجريبية لاستكشاف الأدوار المختلفة دون تسجيل',
          ],
        },
      },
      {
        id: 'auth',
        title: { en: 'Authentication and Authorization', ar: 'المصادقة والصلاحيات' },
        body: {
          en: ['Users sign in through Supabase authentication, and each role gets its own interface and permissions.', 'Demo accounts let visitors try each role without registering.'],
          ar: ['يسجّل المستخدمون الدخول عبر مصادقة Supabase، ولكل دور واجهته وصلاحياته.', 'تتيح الحسابات التجريبية للزوار تجربة كل دور دون تسجيل.'],
        },
      },
      {
        id: 'database',
        title: { en: 'Database and Row Level Security', ar: 'قاعدة البيانات وRow Level Security' },
        body: {
          en: ['Data is stored in PostgreSQL and secured at the database level with Row Level Security policies, working together with Supabase Auth.'],
          ar: ['تُخزَّن البيانات في PostgreSQL وتُحمى على مستوى قاعدة البيانات بسياسات Row Level Security، بالتكامل مع Supabase Auth.'],
        },
      },
      {
        id: 'ai',
        title: { en: 'AI Integration', ar: 'التكامل مع الذكاء الاصطناعي' },
        body: {
          en: ['TALAQ uses the Google Gemini API to generate AI summaries of support conversations.'],
          ar: ['يستخدم TALAQ واجهة Google Gemini لإنشاء ملخصات بالذكاء الاصطناعي لمحادثات الدعم.'],
        },
      },
      {
        id: 'rtl',
        title: { en: 'Arabic RTL Experience', ar: 'التجربة العربية RTL' },
        body: {
          en: ['TALAQ is an Arabic support platform: its complete interface is in Arabic and laid out right-to-left.'],
          ar: ['TALAQ منصة دعم عربية: واجهتها كاملة بالعربية ومبنية بتخطيط من اليمين إلى اليسار.'],
        },
      },
      { id: 'tech', title: { en: 'Technologies Used', ar: 'التقنيات المستخدمة' }, kind: 'stack' },
      { id: 'links', title: { en: 'Live Demo and GitHub', ar: 'العرض المباشر وGitHub' }, kind: 'links' },
    ],
  },
  {
    slug: 'edutrack',
    number: '02',
    layout: 'stage',
    name: 'EduTrack',
    domain: 'edutrack-wine.vercel.app',
    category: { en: 'Learning Management Platform', ar: 'منصة إدارة التعلّم' },
    summary: {
      en: 'EduTrack is a learning management platform for course discovery, enrollment, lesson viewing, assignments, a calendar, and user profiles.',
      ar: 'EduTrack منصة لإدارة التعلّم تتيح اكتشاف الدورات والتسجيل فيها ومشاهدة الدروس والواجبات والتقويم والملفات الشخصية.',
    },
    highlights: {
      en: [
        'Course search, filtering, and enrollment',
        'Lessons, assignments, and a calendar',
        'Per-user lesson completion and video resume positions',
        'React Hook Form and Zod validation, in light and dark mode',
      ],
      ar: [
        'البحث في الدورات وتصفيتها والتسجيل فيها',
        'الدروس والواجبات والتقويم',
        'تتبّع إكمال الدروس لكل مستخدم ومواضع استئناف الفيديو',
        'تحقق من النماذج بـ React Hook Form وZod، بوضعين فاتح وداكن',
      ],
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'React Hook Form', 'Zod', 'JSON Server'],
    links: { live: 'https://edutrack-wine.vercel.app', github: 'https://github.com/yara5jaber-debug/edutrack' },
    media: [
      { file: '/images/projects/edutrack-dashboard.png', ready: true, alt: { en: 'EduTrack dashboard', ar: 'لوحة التحكم في EduTrack' }, caption: { en: 'Dashboard', ar: 'لوحة التحكم' } },
      { file: '/images/projects/edutrack-courses.png', ready: true, alt: { en: 'EduTrack courses page with search and filters', ar: 'صفحة الدورات في EduTrack مع البحث والتصفية' }, caption: { en: 'Course search and filtering', ar: 'البحث في الدورات وتصفيتها' } },
      { file: '/images/projects/edutrack-assignments.png', ready: true, alt: { en: 'EduTrack assignments list', ar: 'قائمة الواجبات في EduTrack' }, caption: { en: 'Assignments', ar: 'الواجبات' } },
      { file: '/images/projects/edutrack-calendar.png', ready: true, alt: { en: 'EduTrack calendar', ar: 'التقويم في EduTrack' }, caption: { en: 'Calendar', ar: 'التقويم' } },
      { file: '/images/projects/edutrack-profile.png', ready: true, alt: { en: 'EduTrack profile page', ar: 'صفحة الملف الشخصي في EduTrack' }, caption: { en: 'Profile', ar: 'الملف الشخصي' } },
    ],
    extra: [
      { file: '/images/projects/edutrack-progress.png', ready: true, alt: { en: 'EduTrack dashboard showing progress in enrolled courses', ar: 'لوحة EduTrack تعرض التقدّم في الدورات المسجَّل فيها' }, caption: { en: 'Progress across enrolled courses', ar: 'التقدّم في الدورات المسجَّل فيها' } },
      { file: '/images/projects/edutrack-appearance.png', ready: true, alt: { en: 'EduTrack appearance settings', ar: 'إعدادات المظهر في EduTrack' }, caption: { en: 'Appearance: light, dark, or system', ar: 'المظهر: فاتح أو داكن أو حسب النظام' } },
    ],
    caseStudy: [
      {
        id: 'overview',
        title: { en: 'Project Overview', ar: 'نظرة عامة على المشروع' },
        body: {
          en: ['EduTrack is a learning management platform that provides course discovery, enrollment, lesson viewing, assignments, a calendar, and user profiles.'],
          ar: ['EduTrack منصة لإدارة التعلّم توفّر اكتشاف الدورات والتسجيل فيها ومشاهدة الدروس والواجبات والتقويم والملفات الشخصية.'],
        },
      },
      {
        id: 'learning',
        title: { en: 'Learning Experience', ar: 'تجربة التعلّم' },
        body: {
          en: ['EduTrack gives learners one place for finding courses, enrolling, watching lessons, working on assignments, checking a calendar, and keeping a profile.'],
          ar: ['يمنح EduTrack المتعلّم مكاناً واحداً للبحث عن الدورات والتسجيل فيها ومشاهدة الدروس والعمل على الواجبات ومتابعة التقويم وإدارة ملفه الشخصي.'],
        },
      },
      {
        id: 'discovery',
        title: { en: 'Course Discovery and Enrollment', ar: 'اكتشاف الدورات والتسجيل' },
        body: {
          en: ['Courses can be searched and filtered, and learners can enroll in the ones they choose.'],
          ar: ['يمكن البحث في الدورات وتصفيتها، ويستطيع المتعلّم التسجيل في الدورات التي يختارها.'],
        },
      },
      {
        id: 'progress',
        title: { en: 'Lesson Progress Tracking', ar: 'تتبّع التقدّم في الدروس' },
        body: {
          en: ['Lesson completion is tracked per user and saved in enrollment records.'],
          ar: ['يُتتبَّع إكمال الدروس لكل مستخدم ويُحفظ ضمن سجلات التسجيل.'],
        },
      },
      {
        id: 'resume',
        title: { en: 'Video Resume Functionality', ar: 'استئناف مشاهدة الفيديو' },
        body: {
          en: ['Video resume positions are stored in the browser localStorage.'],
          ar: ['تُحفظ مواضع استئناف الفيديو في localStorage الخاص بالمتصفح.'],
        },
      },
      {
        id: 'validation',
        title: { en: 'Form Validation', ar: 'التحقق من النماذج' },
        body: {
          en: ['Forms are built with React Hook Form and validated with Zod.'],
          ar: ['تُبنى النماذج بـ React Hook Form ويُتحقق منها بـ Zod.'],
        },
      },
      {
        id: 'auth',
        title: { en: 'Demo Authentication', ar: 'المصادقة التجريبية' },
        body: {
          en: ['Authentication is a demo flow built on a mock API and a user-ID cookie. It is not a production authentication system.'],
          ar: ['المصادقة في EduTrack مسار تجريبي مبني على واجهة API وهمية وكوكي لمعرّف المستخدم، وليست نظام مصادقة للإنتاج.'],
        },
      },
      {
        id: 'implementation',
        title: { en: 'Technical Implementation', ar: 'التنفيذ التقني' },
        body: {
          en: [
            'EduTrack is built with Next.js, TypeScript, and Tailwind CSS. Data comes from a JSON Server mock REST API, and data fetching is managed with TanStack Query.',
            'The interface supports light and dark mode.',
          ],
          ar: [
            'بُني EduTrack باستخدام Next.js وTypeScript وTailwind CSS. تأتي البيانات من واجهة REST وهمية عبر JSON Server، وتُدار عمليات جلب البيانات بـ TanStack Query.',
            'تدعم الواجهة الوضعين الفاتح والداكن.',
          ],
        },
      },
      { id: 'tech', title: { en: 'Technologies Used', ar: 'التقنيات المستخدمة' }, kind: 'stack' },
      { id: 'links', title: { en: 'Live Demo and GitHub', ar: 'العرض المباشر وGitHub' }, kind: 'links' },
    ],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
export const otherProject = (slug: string) => projects.find((p) => p.slug !== slug)