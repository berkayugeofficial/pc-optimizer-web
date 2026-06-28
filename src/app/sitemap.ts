import { MetadataRoute } from 'next'
import { blogPosts } from './blog/page' // Blog yazılarını çekmek için (eğer dışa aktarılmışsa, yoksa statik url'ler ekleriz)

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://pcoptimizerpro.tr';

  // Statik Sayfalar
  const routes = [
    '',
    '/hakkimizda',
    '/gizlilik-politikasi',
    '/kullanim-kosullari',
    '/iletisim',
    '/blog',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Blog Sayfaları
  const posts = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...routes, ...posts];
}
