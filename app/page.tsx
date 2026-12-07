import About from '@/components/About'
import FeaturedProjects from '@/components/FeaturedProjects'
import Hero from '@/components/Hero'
import Nav from '@/components/Nav'
import ProjectGallery from '@/components/ProjectGallery'
import Skills from '@/components/Skills'
import NextSections from '@/components/NextSections'
import SignatureIntro from '@/components/SignatureIntro'

export default function Page() {
  return (
    <>
      <SignatureIntro />
      <Nav />
      <main>
        <Hero />
        <About />
        <FeaturedProjects />
        <ProjectGallery />
        <Skills />
        <NextSections />
      </main>
    </>
  )
}