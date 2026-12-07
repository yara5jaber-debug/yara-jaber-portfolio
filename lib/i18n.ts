export type Lang = 'en' | 'ar'
type Row = { k: string; v: string; ltr?: boolean }
const en = {
  nav: { home: 'Home', about: 'About', projects: 'Projects', experience: 'Experience', journal: 'The Journal', contact: 'Contact' },
  getInTouch: 'Get in Touch', menu: 'Menu', theme: 'Toggle light/dark mode', langLabel: 'Switch language to Arabic', langShort: 'العربية',
  skip: 'Skip intro', kicker: 'CREATIVE FRONT-END DEVELOPER', name: ['YARA', 'JABER'] as [string, string],
  intro: 'I design and build web experiences that are beautiful, performant, and meaningful.',
  explore: 'Explore My Work', about: 'About Me', cv: 'Download CV', location: 'GAZA, PALESTINE',
  portraitAlt: 'Portrait of Yara Jaber', homeAria: 'Yara Jaber — home',
  aboutSection: {
    num: '01', label: 'ABOUT ME', title: ['Full-Stack Developer', '& Computer Systems Engineer.'] as [string, string],
    lead: "I'm a Full-Stack Developer and Computer Systems Engineer who builds responsive web applications from the interface to the database.",
    p1: 'I work with React.js, Next.js, TypeScript, Tailwind CSS, and Supabase, and I integrate REST APIs, validate forms, and build authentication flows.',
    p2: 'My work also covers role-based access control and database-level security with PostgreSQL and Row Level Security.',
    close: 'I build complete products, from the first screen to the data behind it.',
    vertical: 'YARA JABER — PROFILE',
    rows: [
      { k: 'Focus', v: 'Full-Stack Web Development' },
      { k: 'Stack', v: 'React.js · Next.js · TypeScript · Tailwind CSS · Supabase' },
      { k: 'Practice', v: 'REST API integration · Form validation · Authentication flows · Role-based access control · Database-level security' },
      { k: 'Languages', v: 'Arabic (native) · English (intermediate)' },
    ] as Row[],
  },
  projectsSection: {
    num: '02', label: 'SELECTED WORK', title: ['Selected', 'Work.'] as [string, string],
    statement: 'Thoughtfully built digital experiences, where design meets engineering.',
    view: 'Read the case study', live: 'Live demo', code: 'Source code',
    highlights: 'Highlights', stack: 'Stack', previews: 'Previews',
    needShot: 'Screenshot needed', addFile: 'Add this file',
    caseLabel: 'CASE STUDY', back: 'All work', next: 'Next project', contents: 'Contents', glance: 'At a glance', gallery: 'More views', category: 'Category',
    controls: 'Screenshot navigation', prev: 'Previous screenshot', nextShot: 'Next screenshot', showShot: 'Show screenshot', of: 'of',
  },
  gallerySection: {
    num: '03', label: 'MORE WORK', title: ['More', 'Projects.'] as [string, string],
    statement: 'More projects, built along the way.',
    index: 'Projects', live: 'Live demo', code: 'Source code', details: 'Project details',
    noLive: 'No public demo link yet', next: 'Next section', features: 'Features', views: 'Views',
  },
  skillsSection: {
    num: '04', label: 'SKILLS', name: 'Skills', title: ['Skills &', 'Practices.'] as [string, string],
    statement: 'What I work with, and where each one shows up in my projects.',
    groups: 'Categories', list: 'Skills', usedIn: 'Used in', noProjects: 'Listed skill, no linked project yet',
    together: 'Appears in the same projects as', skillsWord: 'skills', next: 'Next section',
  },
}
export type Dict = typeof en
const ar: Dict = {
  nav: { home: 'الرئيسية', about: 'نبذة عني', projects: 'المشاريع', experience: 'الخبرة', journal: 'المجلّة', contact: 'تواصل' },
  getInTouch: 'تواصل معي', menu: 'القائمة', theme: 'تبديل الوضع الفاتح/الداكن', langLabel: 'التبديل إلى الإنجليزية', langShort: 'EN',
  skip: 'تخطي المقدمة', kicker: 'مطوّرة واجهات أمامية إبداعية', name: ['يارا', 'جبر'],
  intro: 'أصمّم وأبني تجارب ويب جميلة وسريعة وذات معنى.',
  explore: 'استكشف أعمالي', about: 'نبذة عني', cv: 'تحميل السيرة الذاتية (بالإنجليزية)', location: 'غزة، فلسطين',
  portraitAlt: 'صورة يارا جبر', homeAria: 'يارا جبر — الرئيسية',
  aboutSection: {
    num: '٠١', label: 'نبذة عني', title: ['مطوّرة Full-Stack', 'ومهندسة أنظمة حاسوب.'],
    lead: 'أنا مطوّرة Full-Stack ومهندسة أنظمة حاسوب، أبني تطبيقات ويب متجاوبة من الواجهة حتى قاعدة البيانات.',
    p1: 'أعمل بـ React.js وNext.js وTypeScript وTailwind CSS وSupabase، وأتولى التكامل مع واجهات REST API والتحقق من النماذج وبناء تدفقات تسجيل الدخول.',
    p2: 'يشمل عملي أيضاً التحكم بالصلاحيات حسب الأدوار وحماية البيانات على مستوى قاعدة البيانات عبر PostgreSQL وRow Level Security.',
    close: 'أبني منتجات متكاملة، من أول شاشة حتى البيانات التي تقف خلفها.',
    vertical: 'يارا جبر — نبذة',
    rows: [
      { k: 'التوجّه', v: 'تطوير ويب متكامل (Full-Stack)' },
      { k: 'الأدوات', v: 'React.js · Next.js · TypeScript · Tailwind CSS · Supabase', ltr: true },
      { k: 'الممارسات', v: 'التكامل مع REST API · التحقق من النماذج · تدفقات تسجيل الدخول · التحكم بالصلاحيات حسب الأدوار · حماية البيانات على مستوى قاعدة البيانات' },
      { k: 'اللغات', v: 'العربية (لغة أم) · الإنجليزية (متوسط)' },
    ] as Row[],
  },
  projectsSection: {
    num: '٠٢', label: 'أعمال مختارة', title: ['أعمال', 'مختارة.'],
    statement: 'مشاريع رقمية تجمع بين التصميم المدروس والهندسة البرمجية.',
    view: 'اقرأ دراسة الحالة', live: 'العرض المباشر', code: 'الكود المصدري',
    highlights: 'أبرز النقاط', stack: 'التقنيات', previews: 'المعاينات',
    needShot: 'لقطة شاشة مطلوبة', addFile: 'أضيفي هذا الملف',
    caseLabel: 'دراسة حالة', back: 'كل الأعمال', next: 'المشروع التالي', contents: 'المحتويات', glance: 'نظرة سريعة', gallery: 'لقطات إضافية', category: 'التصنيف',
    controls: 'التنقل بين اللقطات', prev: 'اللقطة السابقة', nextShot: 'اللقطة التالية', showShot: 'عرض اللقطة', of: 'من',
  },
  gallerySection: {
    num: '٠٣', label: 'المزيد من الأعمال', title: ['مشاريع', 'أخرى.'],
    statement: 'مشاريع أخرى أنجزتُها خلال رحلتي في التطوير.',
    index: 'المشاريع', live: 'العرض المباشر', code: 'الكود المصدري', details: 'تفاصيل المشروع',
    noLive: 'لا يوجد رابط عرض عام بعد', next: 'القسم التالي', features: 'الميزات', views: 'العروض',
  },
  skillsSection: {
    num: '٠٤', label: 'المهارات', name: 'المهارات', title: ['مهارات', 'وممارسات.'],
    statement: 'ما أعمل به، وأين يظهر كل منه في مشاريعي.',
    groups: 'الفئات', list: 'المهارات', usedIn: 'يظهر في', noProjects: 'مهارة مدرجة، بلا مشروع مرتبط بعد',
    together: 'يظهر في المشاريع نفسها مع', skillsWord: 'مهارة', next: 'القسم التالي',
  },
}
export const dict: Record<Lang, Dict> = { en, ar }