import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Recruiter from '@/components/Recruiter'
import { site } from '@/lib/site'

const title = 'Recruiter view'
const description = 'A concise view of Yara Jaber’s work, skills and contact details for hiring managers.'
const path = '/recruiter'
const shareTitle = `${title} | Yara Jaber`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  robots: { index: false, follow: true },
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

export default function RecruiterPage() {
  return (
    <>
      <Nav />
      <main className="inner-main recruiter-main"><Recruiter /></main>
    </>
  )
}
