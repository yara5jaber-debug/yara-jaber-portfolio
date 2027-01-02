import Nav from '@/components/Nav'
import Services from '@/components/Services'
import Testimonials from '@/components/Testimonials'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Services',
  description:
    'Front-end interfaces, REST API integration, authentication flows, and database-level security backed by real project work.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main className="inner-main">
        <Services n={6} />
        <Testimonials n={8} />
      </main>
    </>
  )
}
