import type { MetadataRoute } from 'next'
import { aboutUs, contactUs, directorVision, siteOrigin } from '@/content'

export const dynamic = 'force-static'

// ponytail: hand-listed pages; add a new page here when one is added to src/app.
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', aboutUs.href, contactUs.href, directorVision.href].map(path => ({ url: `${siteOrigin}${path}` }))
}
