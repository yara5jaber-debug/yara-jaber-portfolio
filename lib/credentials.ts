import type { Lang } from './i18n'

type L = Record<Lang, string>
type LL = Record<Lang, string[]>

export type CredentialDocument = {
  path: string
  label: L
  note?: L
  available?: boolean
}

export type TrainingCredential = {
  id: 'approved-technologies'
  kind: 'training'
  status: 'published'
  badge: L
  organization: string
  role: L
  period: L
  responsibilities: LL
  document: CredentialDocument
}

export type CertificateCredential = {
  id: 'code-tech-frontend' | 'afaaqware-frontend' | 'khibra-web-ai'
  kind: 'certificate'
  status: 'published'
  badge: L
  issuer: L
  title: L
  hours: L
  period: L
  certificateId?: string
  document: CredentialDocument
}

export type ReservedCredential = {
  id: 'reserved-credential-1' | 'reserved-credential-2'
  kind: 'reserved'
  status: 'reserved'
}

export type CredentialRecord = TrainingCredential | CertificateCredential | ReservedCredential
export type PublishedCredential = TrainingCredential | CertificateCredential

export const credentialItems: CredentialRecord[] = [
  {
    id: 'approved-technologies',
    kind: 'training',
    status: 'published',
    badge: {
      en: 'Practical Training Experience',
      ar: 'خبرة تدريب عملي',
    },
    organization: 'Approved Technologies W.L.L.',
    role: {
      en: 'Software Development Trainee',
      ar: 'متدرّبة تطوير برمجيات',
    },
    period: {
      en: 'July 2026 – September 2026',
      ar: 'يوليو ٢٠٢٦ – سبتمبر ٢٠٢٦',
    },
    responsibilities: {
      en: [
        'Requirements analysis.',
        'Frontend interface development.',
        'Database design.',
        'Software development and module integration.',
        'Team collaboration and delivery responsibility.',
      ],
      ar: [
        'تحليل المتطلبات.',
        'تطوير واجهات المستخدم الأمامية.',
        'تصميم قواعد البيانات.',
        'تطوير البرمجيات ودمج الوحدات البرمجية.',
        'التعاون ضمن الفريق والالتزام بتسليم المهام.',
      ],
    },
    document: {
      path: '/files/credentials/approved-technologies-training.pdf',
      label: {
        en: 'Original Training Statement (Arabic PDF)',
        ar: 'إفادة التدريب الأصلية (PDF بالعربية)',
      },
      note: {
        en: 'Published with explicit authorization from Approved Technologies W.L.L.',
        ar: 'منشورة بموافقة صريحة من شركة Approved Technologies W.L.L.',
      },
    },
  },
  {
    id: 'code-tech-frontend',
    kind: 'certificate',
    status: 'published',
    badge: {
      en: 'Verified Course Certificate',
      ar: 'شهادة دورة تدريبية موثّقة',
    },
    issuer: { en: 'Code Tech', ar: 'Code Tech' },
    title: { en: 'FrontEnd Web Development', ar: 'FrontEnd Web Development' },
    hours: {
      en: '120 training hours',
      ar: '١٢٠ ساعة تدريبية',
    },
    period: {
      en: 'July 24, 2025 – September 25, 2025',
      ar: '٢٤ يوليو ٢٠٢٥ – ٢٥ سبتمبر ٢٠٢٥',
    },
    document: {
      path: '/files/credentials/frontend-web-development.pdf',
      label: {
        en: 'Original Certificate (PDF)',
        ar: 'الشهادة الأصلية (PDF)',
      },
    },
  },
  {
    id: 'afaaqware-frontend',
    kind: 'certificate',
    status: 'published',
    badge: {
      en: 'Verified Course Certificate',
      ar: 'شهادة دورة تدريبية موثّقة',
    },
    issuer: {
      en: 'AfaaqWare — Egypt',
      ar: 'AfaaqWare — مصر',
    },
    title: {
      en: 'Front-End Training Program',
      ar: 'البرنامج التدريبي لتطوير الواجهات الأمامية',
    },
    hours: {
      en: '60 Training Hours',
      ar: '٦٠ ساعة تدريبية',
    },
    period: {
      en: 'November 2026',
      ar: 'نوفمبر ٢٠٢٦',
    },
    certificateId: 'AFW-FE-R08-0001',
    document: {
      path: '/files/credentials/afaaqware-frontend-certificate.pdf',
      label: {
        en: 'Original Certificate (PDF)',
        ar: 'الشهادة الأصلية (PDF)',
      },
    },
  },
  {
    id: 'khibra-web-ai',
    kind: 'certificate',
    status: 'published',
    badge: {
      en: 'Certificate of Attendance',
      ar: 'شهادة حضور',
    },
    issuer: {
      en: 'Khibra for Training & Digital Knowledge Development',
      ar: 'خبرة للتدريب وتطوير المعرفة الرقمية',
    },
    title: {
      en: 'Web Developer in the Era of AI',
      ar: 'مطوّر الويب في عصر الذكاء الاصطناعي',
    },
    hours: {
      en: '10 Training Hours',
      ar: '١٠ ساعات تدريبية',
    },
    period: {
      en: 'January 2, 2027',
      ar: '٢ يناير ٢٠٢٧',
    },
    certificateId: 'KH-CERT-2027-EJ5U',
    document: {
      path: '/files/credentials/khibra-web-ai-certificate.pdf',
      label: {
        en: 'Original Certificate (PDF)',
        ar: 'الشهادة الأصلية (PDF)',
      },
    },
  },
  // Internally reserved credential slots for future verified certificates (never displayed while status === 'reserved').
  { id: 'reserved-credential-1', kind: 'reserved', status: 'reserved' },
  { id: 'reserved-credential-2', kind: 'reserved', status: 'reserved' },
]

export const isPublishedCredential = (item: CredentialRecord): item is PublishedCredential =>
  item.status === 'published'

export const publishedCredentials: PublishedCredential[] =
  credentialItems.filter(isPublishedCredential)
