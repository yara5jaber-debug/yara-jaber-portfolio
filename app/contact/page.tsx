import Contact from '@/components/Contact'
import Nav from '@/components/Nav'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Contact',
  description:
    'Get in touch with Yara Jaber via the contact form, direct email, LinkedIn, GitHub, or WhatsApp.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="inner-main">
        <Contact n={8} />
      </main>
    </>
  )
}
