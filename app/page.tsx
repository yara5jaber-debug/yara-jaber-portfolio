import About from '@/components/About'
import AskYara from '@/components/AskYara'
import Contact from '@/components/Contact'
import ExperienceCredentials from '@/components/ExperienceCredentials'
import FeaturedProjects from '@/components/FeaturedProjects'
import Hero from '@/components/Hero'
import Lab from '@/components/Lab'
import Nav from '@/components/Nav'
import ProjectGallery from '@/components/ProjectGallery'
import Services from '@/components/Services'
import SignatureIntro from '@/components/SignatureIntro'
import Skills from '@/components/Skills'
import Testimonials from '@/components/Testimonials'
import { getVerifiedCredentials } from '@/lib/credentials-source'
import { listExperiments } from '@/lib/lab-source'
import { approvedTestimonials } from '@/lib/testimonials'
import { profile } from '@/lib/profile'
import { site, siteUrl } from '@/lib/site'
import './home.css'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yara Jaber',
  alternateName: 'يارا جبر',
  jobTitle: profile.title.en,
  url: siteUrl,
  image: `${siteUrl}${site.portrait.src}`,
  email: `mailto:${site.email}`,
  sameAs: [site.linkedin, site.github],
}

// Numbering: Experience & Credentials 05 · Services 06 · Lab 07 · Testimonials 08 (only with approved entries) · Contact 08 or 09.
export default async function Page() {
  const experiments = await listExperiments()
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
      <main className="home-main">
        <Hero />
        <About />
        <FeaturedProjects />
        <ProjectGallery />
        <Skills />
        <ExperienceCredentials items={credentials} />
        <Services n={6} />
        <Lab n={7} experiments={experiments} />
        <Testimonials n={8} />
        <Contact n={hasTestimonials ? 9 : 8} />
      </main>
      <AskYara />
    </>
  )
}
