import About from '@/components/About'
import AskYara from '@/components/AskYara'
import Contact from '@/components/Contact'
import ExperienceCredentials from '@/components/ExperienceCredentials'
import FeaturedProjects from '@/components/FeaturedProjects'
import Hero from '@/components/Hero'
import Journal from '@/components/Journal'
import Lab from '@/components/Lab'
import Nav from '@/components/Nav'
import ProjectGallery from '@/components/ProjectGallery'
import Services from '@/components/Services'
import SignatureIntro from '@/components/SignatureIntro'
import Skills from '@/components/Skills'
import Testimonials from '@/components/Testimonials'
import { getVerifiedCredentials } from '@/lib/credentials-source'
import { listSummaries } from '@/lib/journal-source'
import { listExperiments } from '@/lib/lab-source'
import { approvedTestimonials } from '@/lib/testimonials'
import { site, siteUrl } from '@/lib/site'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yara Jaber',
  alternateName: 'يارا جبر',
  jobTitle: 'Full-Stack Developer & Computer Systems Engineer',
  url: siteUrl,
  image: `${siteUrl}${site.portrait.src}`,
  email: `mailto:${site.email}`,
  sameAs: [site.linkedin, site.github],
}

// Numbering: Experience & Credentials 05 · Journal 06 · Services 07 · Lab 08 · Testimonials 09 (only with approved entries) · Contact 09 or 10.
export default async function Page() {
  const [articles, experiments] = await Promise.all([listSummaries(), listExperiments()])
  const credentials = getVerifiedCredentials()
  const hasTestimonials = approvedTestimonials().length > 0
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />
      <SignatureIntro />
      <Nav />
      <main>
        <Hero />
        <About />
        <FeaturedProjects />
        <ProjectGallery />
        <Skills />
        <ExperienceCredentials items={credentials} />
        <Journal articles={articles} />
        <Services n={7} />
        <Lab n={8} experiments={experiments} />
        <Testimonials n={9} />
        <Contact n={hasTestimonials ? 10 : 9} />
      </main>
      <AskYara />
    </>
  )
}