import type { MetadataRoute } from 'next'
import { projects } from '@/lib/projects'
import { siteUrl } from '@/lib/site'

const pageRoutes = ['/about', '/projects', '/skills', '/experience', '/services', '/lab', '/contact']

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: 'monthly', priority: 1 },
    ...pageRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    ...projects.map((p) => ({
      url: `${siteUrl}/projects/${p.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
