import type { Metadata, Viewport } from 'next'
import { Hind, Inter } from 'next/font/google'
import { company, deepak, harshit, offices, siteOrigin, siteUrl, socialShareImage, towns } from '@/content'
import './globals.css'

const sans = Inter({ subsets: ['latin'], axes: ['opsz'], variable: '--font-inter' })
const hindi = Hind({ weight: '600', subsets: ['devanagari'], variable: '--font-hind', preload: false })

const title = 'Chopanki & Jhiwana plots near Bhiwadi | Aggarwal Properties'
const description = 'Residential plots in Chopanki, 100 and 150 gaj plots in Jhiwana, and main-road shops near Bhiwadi, Rajasthan. Plan a site visit with Aggarwal Properties.'

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  robots: siteUrl ? undefined : { index: false },
  title,
  description,
  openGraph: { title, description, type: 'website', locale: 'en_IN', siteName: company.name, images: [socialShareImage] },
  twitter: { card: 'summary_large_image', images: [socialShareImage] },
}
export const viewport: Viewport = { themeColor: '#133a7e', width: 'device-width', initialScale: 1, viewportFit: 'cover' }

// The business card search engines read for the whole site. Only facts printed on the site go in.
const business = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${siteOrigin}/#website`, url: `${siteOrigin}/`, name: company.name, inLanguage: 'en-IN', publisher: { '@id': `${siteOrigin}/#business` } },
    {
      '@type': 'RealEstateAgent',
      '@id': `${siteOrigin}/#business`,
      url: `${siteOrigin}/`,
      name: company.name,
      slogan: company.tagline,
      logo: `${siteOrigin}/icon.svg`,
      image: `${siteOrigin}/media/chopanki-site-photo.webp`,
      telephone: `+91${harshit.phone}`,
      email: company.email,
      parentOrganization: { '@type': 'Organization', name: company.parent, legalName: company.parentLegal },
      address: { '@type': 'PostalAddress', streetAddress: offices[0].lines.join(', '), addressLocality: 'Bhiwadi', addressRegion: 'Rajasthan', postalCode: '301019', addressCountry: 'IN' },
      areaServed: towns.map(t => t.name),
      employee: [deepak, harshit].map(p => ({ '@type': 'Person', name: p.name, jobTitle: p.role })),
    },
  ],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${hindi.variable}`} suppressHydrationWarning>
      <head>
        {/* Entrances start hidden only when scripts run. If the page's own script never arrives, everything shows. */}
        <script dangerouslySetInnerHTML={{ __html: `(function(c){c.add('js');setTimeout(function(){c.contains('ready')||c.remove('js')},6000)})(document.documentElement.classList)` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
