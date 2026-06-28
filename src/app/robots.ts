import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/'], // Eski admin sayfası kalıntısı varsa botlar girmesin
    },
    sitemap: 'https://pcoptimizerpro.tr/sitemap.xml',
  }
}
