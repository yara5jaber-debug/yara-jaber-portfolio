import type { Metadata } from 'next'
import { site } from './site'

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}): Metadata {
  const shareTitle = `${title} | Yara Jaber`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      title: shareTitle,
      description,
      url: path,
      siteName: 'Yara Jaber',
      locale: 'en_US',
      alternateLocale: ['ar'],
      images: [
        {
          url: site.ogImage,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: 'Yara Jaber — Front-End Developer | React.js | Next.js | TypeScript',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description,
      images: [site.ogImage],
    },
  }
}
