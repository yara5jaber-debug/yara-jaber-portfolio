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
    num: '01', label: 'ABOUT ME', title: ['Front-end today.', 'Full-stack tomorrow.'] as [string, string],
    lead: "I'm an early-career Front-End Developer, currently studying Computer Systems Engineering at Al-Azhar University – Gaza.",
    p1: 'I have hands-on experience building responsive web applications with React.js, Next.js, TypeScript, Tailwind CSS, and Supabase.',
    p2: 'My practical work includes REST API integration, form validation, authentication flows, role-based access control, and database-level security.',
    close: "I'm motivated to keep growing toward full-stack development.",
    vertical: 'YARA JABER — PROFILE',
    rows: [
      { k: 'Education', v: "Bachelor's Degree in Computer Systems Engineering (currently studying), Al-Azhar University – Gaza" },
      { k: 'Focus', v: 'Front-End Development, growing toward Full-Stack Development' },
      { k: 'Stack', v: 'React.js · Next.js · TypeScript · Tailwind CSS · Supabase' },
      { k: 'Languages', v: 'Arabic (native) · English (intermediate)' },
      { k: 'Based in', v: 'Gaza, Palestine' },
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
    num: '٠١', label: 'نبذة عني', title: ['واجهات أمامية اليوم،', 'وتطوير متكامل غدًا.'],
    lead: 'أنا مطوّرة واجهات أمامية في بداية مسيرتي المهنية، أدرس هندسة النظم الحاسوبية في جامعة الأزهر – غزة.',
    p1: 'لديّ خبرة عملية في بناء تطبيقات ويب متجاوبة باستخدام React.js وNext.js وTypeScript وTailwind CSS وSupabase.',
    p2: 'تشمل خبرتي العملية التكامل مع واجهات REST API، والتحقق من صحة النماذج، وتدفقات تسجيل الدخول، والتحكم بالصلاحيات حسب الأدوار، وحماية البيانات على مستوى قاعدة البيانات.',
    close: 'وأنا متحمسة لمواصلة النمو نحو التطوير المتكامل (Full-Stack).',
    vertical: 'يارا جبر — نبذة',
    rows: [
      { k: 'التعليم', v: 'بكالوريوس هندسة النظم الحاسوبية (قيد الدراسة) — جامعة الأزهر، غزة' },
      { k: 'التوجّه', v: 'تطوير الواجهات الأمامية، نحو التطوير المتكامل (Full-Stack)' },
      { k: 'الأدوات', v: 'React.js · Next.js · TypeScript · Tailwind CSS · Supabase', ltr: true },
      { k: 'اللغات', v: 'العربية (لغة أم) · الإنجليزية (متوسط)' },
      { k: 'المكان', v: 'غزة، فلسطين' },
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
}
export const dict: Record<Lang, Dict> = { en, ar }