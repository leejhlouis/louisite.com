export type SiteRoute = {
  href: '/' | '/about' | '/blog' | '/projects'
  name: string
}

export const siteRoutes: SiteRoute[] = [
  { href: '/', name: 'Home' },
  { href: '/blog', name: 'Blog' },
  { href: '/projects', name: 'Projects' },
  { href: '/about', name: 'About' }
]
