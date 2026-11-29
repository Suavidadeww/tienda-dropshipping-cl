import type { MetadataRoute } from 'next';

import { getPublicEnv } from '@/lib/env';

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = getPublicEnv();

  // Sem URL pública configurada, não emitimos um sitemap com hosts falsos.
  if (!siteUrl) return [];

  return [
    { url: siteUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/catalogo`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
  ];
}
