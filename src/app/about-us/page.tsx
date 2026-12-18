import type { Metadata } from 'next'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Header } from '@/components/Header'
import { Img } from '@/components/bits'
import { PropertyJourney } from '@/components/ui/property-journey'
import { ScrollRevealImage } from '@/components/ui/scroll-reveal-image'
import { aboutUs, company, contactUs, directorVision, offices } from '@/content'
import styles from './about-us.module.css'

const title = `About ${company.name} | Property dealer in Bhiwadi`
const description = 'Get to know Aggarwal Properties in Bhiwadi and see what happens between booking a property, taking possession and making it your home.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: aboutUs.href },
  openGraph: {
    title,
    description,
    type: 'website',
    siteName: company.name,
    images: [{ url: '/media/chopanki-site-enhanced.webp', width: 1448, height: 1086, alt: 'Groundwork at the Chopanki site' }],
  },
}

export default function AboutUsPage() {
  return (
    <>
      <Header page="about-us" />
      <main id="about-content" tabIndex={-1} className={styles.page}>
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="about-heading">
          <div className={styles.intro}>
            <div>
              <p className={styles.pageLabel}>About Aggarwal Properties</p>
              <h1 id="about-heading">Property in and around Bhiwadi</h1>
            </div>
            <div className={styles.summary}>
              <p>We help you compare plots, homes, shops and industrial spaces, and see the properties you’re considering in person.</p>
              <div className={styles.actions}>
                <a href="#buying-process" className={styles.primary}>How buying works <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" /></a>
                <a href={contactUs.href} className={styles.textLink}>Arrange a visit <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <figure className={styles.sitePhoto}>
            <ScrollRevealImage>
              <Img
                src="chopanki-site-enhanced"
                srcSet="/media/chopanki-site-enhanced-800.webp 800w, /media/chopanki-site-enhanced.webp 1448w"
                sizes="(min-width: 90rem) 82rem, 91vw"
                w={1448}
                h={1086}
                alt="Tyre tracks in freshly levelled ground with buildings under construction in the distance at Chopanki"
                eager
              />
            </ScrollRevealImage>
            <figcaption>Groundwork at Chopanki, Rajasthan</figcaption>
          </figure>
        </section>

        <PropertyJourney />

        <section aria-labelledby="company-heading" className={`${styles.wrap} ${styles.company}`}>
          <h2 id="company-heading">Based in Bhiwadi</h2>
          <div>
            <p>{company.name} is part of {company.parentLegal}. We work with families looking for a home or a place to build and businesses looking for shops, factories or warehouses.</p>
            <p>If you’re looking for land, we can talk you through the Chopanki site plan or show you the 100 and 150 gaj options at Jhiwana.</p>
            <a href={directorVision.href} className={styles.textLink}>{directorVision.label} <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
        </section>

        <section aria-labelledby="offices-heading" className={`${styles.wrap} ${styles.offices}`}>
          <h2 id="offices-heading">Our offices</h2>
          <ul>
            {offices.map(({ town, lines }) => (
              <li key={town}>
                <h3>{town}</h3>
                <address>{lines.map(line => <span key={line}>{line}</span>)}</address>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div className={styles.visit}>
            <div>
              <h2>Come and see the site</h2>
              <p>Tell us what you’re looking for and we’ll arrange a visit.</p>
            </div>
            <a href={contactUs.href} className={styles.primary}>Enquire about a visit <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
          <p className={styles.legal}>© 2026 {company.name}, a part of {company.parentLegal}</p>
        </div>
      </footer>
    </>
  )
}
