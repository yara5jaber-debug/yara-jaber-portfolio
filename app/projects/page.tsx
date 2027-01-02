import FeaturedProjects from '@/components/FeaturedProjects'
import Nav from '@/components/Nav'
import ProjectGallery from '@/components/ProjectGallery'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Projects',
  description:
    'Featured projects (TALAQ and EduTrack) and additional web applications built with React.js, Next.js, TypeScript, Tailwind CSS, and Supabase.',
  path: '/projects',
})

export default function ProjectsPage() {
  return (
    <>
      <Nav />
      <main className="inner-main">
        <FeaturedProjects />
        <ProjectGallery />
      </main>
    </>
  )
}
