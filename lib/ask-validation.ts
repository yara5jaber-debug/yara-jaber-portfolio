import type { Lang } from '@/lib/i18n'

export const ASK_MAX_QUESTION_LENGTH = 500
export const ASK_MAX_BODY_BYTES = 2500
export const ASK_MAX_ANSWER_WORDS = 70

export type AskValidationError = 'required' | 'too_long'

export const isAskLang = (v: unknown): v is Lang => v === 'en' || v === 'ar'

export function askAnswerLanguage(question: string, fallback: Lang): Lang {
  const words = question.match(/\p{Letter}[\p{Letter}\p{Mark}\d.-]*/gu) ?? []
  const arabicWords = words.filter((word) => /^\p{Script=Arabic}/u.test(word)).length
  const englishWords = words.filter((word) => /^\p{Script=Latin}/u.test(word)).length
  if (arabicWords !== englishWords) return arabicWords > englishWords ? 'ar' : 'en'
  const first = words.find((word) => /^(?:\p{Script=Arabic}|\p{Script=Latin})/u.test(word))
  if (!first) return fallback
  return /^\p{Script=Arabic}/u.test(first) ? 'ar' : 'en'
}

export function formatAskAnswer(raw: string): string {
  const text = raw
    .replace(/\r\n?/g, '\n')
    .replace(/^[ \t]*```[^\n]*$/gm, '')
    .replace(/^[ \t]*(?:[-*_][ \t]*){3,}$/gm, '')
    .replace(/^[ \t]*(?:#{1,6}|>+)[ \t]+/gm, '')
    .replace(/^[ \t]*[-*+][ \t]+/gm, '• ')
    .replace(/!?\[([^\]\n]+)\]\([^\n)]*\)/g, '$1')
    .replace(/(\*{1,3}|_{1,3}|~{2}|`{1,2})(?=\S)([^\n]+?)\1/g, '$2')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  const words = Array.from(text.matchAll(/\S*[\p{Letter}\p{Number}]\S*/gu))
  if (words.length <= ASK_MAX_ANSWER_WORDS) return text
  const lastWord = words[ASK_MAX_ANSWER_WORDS - 1]
  return `${text.slice(0, lastWord.index + lastWord[0].length).replace(/[.,:;،؛]+$/u, '')}…`
}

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
