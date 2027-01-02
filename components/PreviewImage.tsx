'use client'

import Image, { type ImageProps } from 'next/image'
import { usePrefs } from './PrefsProvider'
import type { Lang } from '@/lib/i18n'

export default function PreviewImage({ alt, ...props }: Omit<ImageProps, 'alt'> & { alt: Record<Lang, string> }) {
  const { lang } = usePrefs()
  return <Image {...props} alt={alt[lang]} />
}
