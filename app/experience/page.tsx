import ExperienceCredentials from '@/components/ExperienceCredentials'
import Nav from '@/components/Nav'
import { getVerifiedCredentials } from '@/lib/credentials-source'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Experience & Credentials',
  description:
    'Verified practical training at Approved Technologies W.L.L. and official front-end certificates from Code Tech and AfaaqWare.',
  path: '/experience',
})

export default function ExperiencePage() {
  const credentials = getVerifiedCredentials()
  return (
    <>
      <Nav />
      <main className="inner-main">
        <ExperienceCredentials items={credentials} />
      </main>
    </>
  )
}
