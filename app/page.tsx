import Hero from '@/components/Hero'
import HomePreviews from '@/components/HomePreviews'
import Nav from '@/components/Nav'
import { publishedCredentials } from '@/lib/credentials'
import { listExperiments } from '@/lib/lab-source'
import { profile } from '@/lib/profile'
import { site, siteUrl } from '@/lib/site'
import './home.css'

const profileJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: siteUrl,
  mainEntity: {
    '@type': 'Person',
    name: 'Yara Jaber',
    alternateName: 'يارا جبر',
    jobTitle: profile.title.en,
    description: profile.tagline.en,
    url: siteUrl,
    image: `${siteUrl}${site.portrait.src}`,
    email: `mailto:${site.email}`,
    sameAs: [site.linkedin, site.github],
    knowsAbout: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Front-End Architecture', 'RTL & Accessibility'],
  },
}

export default async function Page() {
  const experiments = await listExperiments()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd).replace(/</g, '\\u003c') }}
      />
      <Nav />
      <main className="home-main">
        <Hero />
        <HomePreviews credentials={publishedCredentials} experiments={experiments} />
      </main>
    </>
  )
}
