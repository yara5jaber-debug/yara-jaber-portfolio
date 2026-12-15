import type { Lang } from '@/lib/i18n'

export type Localized = Record<Lang, string>
export const labKinds = ['creative', 'technical', 'interface'] as const
export type LabKind = (typeof labKinds)[number]
export const labStages = ['exploring', 'building', 'shipped'] as const
export type LabStage = (typeof labStages)[number]
export const labInteractiveIds = ['rtl', 'contrast', 'rbac'] as const
export type LabInteractiveId = (typeof labInteractiveIds)[number]

export type Experiment = {
  id: string
  slug: string
  status: 'draft' | 'published'
  kind: LabKind
  stage: LabStage
  order: number
  interactive?: LabInteractiveId
  title: Localized
  summary: Localized
  stack: string[] // Latin-script names
  demoUrl?: string
  repoUrl?: string
}

const hasText = (v?: string) => Boolean(v && v.trim().length > 0)

// Drafts show in development only; production never renders them.
export const isVisible = (e: Experiment) =>
  e.status === 'draft'
    ? process.env.NODE_ENV !== 'production'
    : hasText(e.slug) &&
      hasText(e.title.en) &&
      hasText(e.title.ar) &&
      hasText(e.summary.en) &&
      hasText(e.summary.ar)

export const sortExperiments = (list: Experiment[]) => [...list].sort((a, b) => a.order - b.order)
export const safeUrl = (u?: string) => {
  const trimmed = u?.trim()
  return trimmed && /^https?:\/\//i.test(trimmed) ? trimmed : undefined
}