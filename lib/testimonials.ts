import type { Lang } from '@/lib/i18n'

export type Testimonial = {
  id: string
  approved: boolean // true only after the author and the owner both approve publishing
  quote: Record<Lang, string>
  author: string
  role: Record<Lang, string>
}

// Intentionally empty. Add only real, approved testimonials. While empty, the section renders nothing.
export const testimonials: Testimonial[] = []

export const approvedTestimonials = (): Testimonial[] =>
  testimonials.filter((x) => x.approved && x.author && x.quote.en && x.quote.ar && x.role.en && x.role.ar)