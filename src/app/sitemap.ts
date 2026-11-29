import type { MetadataRoute } from 'next'
import { getPosts } from '@/lib/blog'
import { siteConfig } from '@/constants/seo'
import { siteRoutes } from '@/constants/routes'
import { projects } from '@/constants/projects'
import { getProjectCaseStudies } from '@/lib/projectCaseStudies'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts()
  const pages: MetadataRoute.Sitemap = siteRoutes.map(route => ({
    url: route.href === '/' ? siteConfig.url : `${siteConfig.url}${route.href}`
  }))

  const articles: MetadataRoute.Sitemap = posts.map(post => ({
    url: `${siteConfig.url}/blog/${post.slug}`
  }))

  const caseStudySlugs = new Set(getProjectCaseStudies().map(caseStudy => caseStudy.slug))
  const caseStudies: MetadataRoute.Sitemap = projects
    .filter(project => project.caseStudy && caseStudySlugs.has(project.slug))
    .map(project => ({
      url: `${siteConfig.url}/projects/${project.slug}`
    }))

  return [...pages, ...caseStudies, ...articles]
}
