import Nav from '@/components/Nav'
import Skills from '@/components/Skills'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Skills',
  description:
    'Technical skills across Frontend, Backend, Databases, Tools, Development Practices, and AI-Assisted Development mapped to real projects.',
  path: '/skills',
})

export default function SkillsPage() {
  return (
    <>
      <Nav />
      <main className="inner-main">
        <Skills />
      </main>
    </>
  )
}
