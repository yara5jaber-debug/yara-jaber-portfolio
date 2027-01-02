import Lab from '@/components/Lab'
import Nav from '@/components/Nav'
import { listExperiments } from '@/lib/lab-source'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Yara Lab',
  description:
    'Interactive engineering workbenches for RTL & Logical CSS, WCAG Brand Contrast & Fluid Clamp Typography, and Role-Based Access simulation.',
  path: '/lab',
})

export default async function LabPage() {
  const experiments = await listExperiments()
  return (
    <>
      <Nav />
      <main className="inner-main">
        <Lab n={7} experiments={experiments} />
      </main>
    </>
  )
}
