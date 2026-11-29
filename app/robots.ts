import type { MetadataRoute } from 'next';

import { getPublicEnv } from '@/lib/env';

export default function robots(): MetadataRoute.Robots {
  const { siteUrl } = getPublicEnv();

  const rules = {
    userAgent: '*',
    allow: '/',
    disallow: ['/api/', '/design-system'],
  } as const;

  return siteUrl ? { rules, sitemap: `${siteUrl}/sitemap.xml` } : { rules };
}
