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
import PrefsProvider from '@/components/PrefsProvider'

export const metadata: Metadata = {
  title: 'Yara Jaber — Creative Front-End Developer',
  description: 'I design and build web experiences that are beautiful, performant, and meaningful.',
}
export const viewport: Viewport = { themeColor: '#F3E6D5' }

// Runs before first paint: restores language/theme and decides whether the intro plays this session.
const boot = `(function(){try{var d=document.documentElement,s=localStorage;
if(s.getItem('yj-lang')==='ar'){d.lang='ar';d.dir='rtl'}
if(s.getItem('yj-theme')==='dark')d.dataset.theme='dark';
var skip=matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('yj-intro');
d.dataset.intro=skip?'skip':'play';
if(!skip)setTimeout(function(){if(d.dataset.intro==='play')d.dataset.intro='done'},3500)}catch(e){}})();`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: boot }} /></head>
      <body><PrefsProvider>{children}</PrefsProvider></body>
    </html>
  )
}
