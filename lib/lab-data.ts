import type { Experiment } from '@/lib/lab'

// Verified interactive experiments built inline for Yara Lab.
export const labExperiments: Experiment[] = [
  {
    id: 'rtl-logical-inspector',
    slug: 'rtl-logical-inspector',
    status: 'published',
    kind: 'interface',
    stage: 'shipped',
    order: 1,
    interactive: 'rtl',
    title: {
      en: 'RTL & Logical CSS Inspector',
      ar: 'فاحص RTL وخصائص CSS المنطقية',
    },
    summary: {
      en: 'Toggle LTR/RTL direction and compare physical left/right rules against CSS logical properties across mixed Arabic and Latin UI copy.',
      ar: 'بدّل اتجاه العرض بين LTR وRTL وقارن تصريحات CSS المكانية بالخصائص المنطقية مع نصوص عربية ولاتينية مختلطة.',
    },
    stack: ['CSS Logical Properties', 'RTL Layout', 'BiDi Typography', 'TypeScript'],
  },
  {
    id: 'brand-contrast-lab',
    slug: 'brand-contrast-lab',
    status: 'published',
    kind: 'creative',
    stage: 'shipped',
    order: 2,
    interactive: 'contrast',
    title: {
      en: 'Brand & Contrast Lab',
      ar: 'مختبر الهوية والتباين اللوني',
    },
    summary: {
      en: 'Test foreground and surface color pairs against WCAG 2.1 AA/AAA thresholds and explore fluid clamp() typography scales across screen widths.',
      ar: 'اختبر أزواج ألوان النص والخلفية وفق معايير التباين WCAG 2.1 (AA/AAA) واستكشف قياس الخط المرن clamp() عبر عرض الشاشة.',
    },
    stack: ['WCAG 2.1 Contrast', 'CSS clamp()', 'Design Tokens', 'TypeScript'],
  },
  {
    id: 'access-control-simulator',
    slug: 'access-control-simulator',
    status: 'published',
    kind: 'technical',
    stage: 'shipped',
    order: 3,
    interactive: 'rbac',
    title: {
      en: 'Access Control Simulator',
      ar: 'محاكي صلاحيات الوصول (RBAC)',
    },
    summary: {
      en: 'Inspect Customer, Agent, and Manager ticket permissions with live ALLOW/DENY decisions and policy predicates. Client-side educational simulation only.',
      ar: 'استعرض صلاحيات العميل والوكيل والمدير مع نتائج ALLOW/DENY وشرح شروط القواعد. محاكاة تعليمية على جانب العميل فقط.',
    },
    stack: ['RBAC Policy Matrix', 'TypeScript', 'Client-Side Simulation'],
  },
]
