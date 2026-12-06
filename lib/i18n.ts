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
}
export const dict: Record<Lang, Dict> = { en, ar }