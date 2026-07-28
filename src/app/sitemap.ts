import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://web-docs-taibainstitute.vercel.app';
  return [
    { url: base, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/intro`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/html`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/css`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/wordpress`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
  ];
}
