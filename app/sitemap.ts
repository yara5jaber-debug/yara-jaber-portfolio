import type { MetadataRoute } from 'next'
import { listSummaries } from '@/lib/journal-source'
import { projects } from '@/lib/projects'
import { siteUrl } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: 'monthly', priority: 1 },
    ...projects.map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]

  const articles = await listSummaries()
  const journalRoutes: MetadataRoute.Sitemap = articles
    .filter((a) => a.status === 'published' && a.date)
    .map((a) => ({
      url: `${siteUrl}/journal/${a.slug}`,
      lastModified: new Date(a.date!),
      changeFrequency: 'monthly',
      priority: 0.7,
    }))

  return [...staticRoutes, ...journalRoutes]
}
