import type { MetadataRoute } from 'next'
import { siteUrl } from '@/content'

export const dynamic = 'force-static'

// Open to every crawler, AI search included. The sitemap line appears once the live address is known.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: siteUrl ? `${siteUrl}/sitemap.xml` : undefined }
}
