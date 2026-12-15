import type { Lang } from '@/lib/i18n'

export const ASK_MAX_QUESTION_LENGTH = 500
export const ASK_MAX_BODY_BYTES = 2500

export type AskValidationError = 'required' | 'too_long'

export const isAskLang = (v: unknown): v is Lang => v === 'en' || v === 'ar'

// Strip C0/C1 control characters and normalize excessive whitespace before prompt construction.
export function normalizeQuestion(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function validateQuestion(
  raw: string,
): { ok: true; question: string } | { ok: false; error: AskValidationError } {
  const question = normalizeQuestion(raw)
  if (!question) return { ok: false, error: 'required' }
  if (question.length > ASK_MAX_QUESTION_LENGTH) return { ok: false, error: 'too_long' }
  return { ok: true, question }
}
