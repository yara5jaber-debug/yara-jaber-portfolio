import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CaseStudy from '@/components/CaseStudy'
import Nav from '@/components/Nav'
import { getProject, projects } from '@/lib/projects'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  const title = `${project.name} — Case Study`
  const description = project.summary.en
  const cover = project.media[0]?.ready ? project.media[0] : undefined
  const images = cover ? [{ url: cover.file, alt: cover.alt.en }] : undefined

  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: 'article',
      url: `/projects/${project.slug}`,
      title: `${title} | Yara Jaber`,
      description,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Yara Jaber`,
      description,
      images: cover ? [cover.file] : undefined,
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()
  return (
    <>
      <Nav />
      <main className="inner-main">
        <CaseStudy project={project} />
      </main>
    </>
  )
}