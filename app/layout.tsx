import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import '@fontsource/playfair-display/500-italic.css'
import '@fontsource/playfair-display/600.css'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/amiri/400.css'
import '@fontsource/amiri/700.css'
import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/500.css'
import './globals.css'
import Footer from '@/components/Footer'
import AskYaraTrigger from '@/components/AskYaraTrigger'
import PrefsProvider from '@/components/PrefsProvider'
import { profile } from '@/lib/profile'
import { site, siteUrl } from '@/lib/site'

const siteTitle = `Yara Jaber — ${profile.title.en}`
const siteDescription =
  `${profile.title.en}. ${profile.tagline.en} Building responsive web applications with React.js, Next.js, TypeScript, Tailwind CSS, and Supabase.`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | Yara Jaber',
  },
  description: siteDescription,
  keywords: [
    'Yara Jaber',
    'يارا جبر',
    'Front-End Developer',
    'React.js',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Supabase',
  ],
  authors: [{ name: 'Yara Jaber', url: site.github }],
  creator: 'Yara Jaber',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ar'],
    url: '/',
    siteName: 'Yara Jaber',
    title: siteTitle,
    description: siteDescription,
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
    title: siteTitle,
    description: siteDescription,
    images: [site.ogImage],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3E6D5' },
    { media: '(prefers-color-scheme: dark)', color: '#1F1311' },
  ],
}

// Runs before first paint: marks JS active and restores language/theme without flash.
const boot = `(function(){try{var d=document.documentElement,s=localStorage;d.dataset.js='1';
function legacyGallery(){if(location.pathname==='/'&&location.hash==='#gallery')location.replace('/projects'+location.search+'#gallery')}
legacyGallery();addEventListener('hashchange',legacyGallery);

if(s.getItem('yj-lang')==='ar'){d.lang='ar';d.dir='rtl';d.dataset.langSync='pending';setTimeout(function(){delete d.dataset.langSync},1500)}
if(s.getItem('yj-theme')==='dark')d.dataset.theme='dark';}catch(e){}})();`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body><PrefsProvider>{children}<Footer /><AskYaraTrigger /></PrefsProvider></body>
    </html>
  )
}
