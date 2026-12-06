import About from '@/components/About'
import Hero from '@/components/Hero'
import Nav from '@/components/Nav'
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
        <NextSections />
      </main>
    </>
  )
}