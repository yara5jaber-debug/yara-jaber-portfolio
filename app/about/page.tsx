import About from '@/components/About'
import Nav from '@/components/Nav'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'About',
  description:
    'About Yara Jaber — Front-End Developer building responsive web applications with React.js, Next.js, TypeScript, Tailwind CSS, and Supabase.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="inner-main">
        <About />
      </main>
    </>
  )
}
