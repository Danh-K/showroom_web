import type { MetadataRoute } from 'next';
import { getCars, getPosts } from '@/lib/mongodb';


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vinfasthocmon.com';
  const [cars, posts] = await Promise.all([getCars(), getPosts()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/mau-xe',
    '/so-sanh-xe',
    '/lai-thu',
    '/xuong-dich-vu',
    '/cam-nang',
    '/lien-he',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '' ? 1 : 0.8,
  }));

  const carRoutes: MetadataRoute.Sitemap = cars.map((car) => ({
    url: `${baseUrl}/mau-xe/${car.slug}`,
    lastModified: new Date(car.createdAt),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/cam-nang/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...carRoutes, ...postRoutes];
}
