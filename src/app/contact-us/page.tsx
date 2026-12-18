import type { Metadata } from 'next'
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react'
import { Header } from '@/components/Header'
import { Img } from '@/components/bits'
import { PaperPlane } from '@/components/ui/paper-plane'
import { company, contactUs, harshit, hello, offices, pretty, socialShareImage, tel, wa } from '@/content'
import styles from './contact-us.module.css'

const title = `Contact ${company.name} | Site visits near Bhiwadi`
const description = 'Speak with Aggarwal Properties about plots, shops and homes, or arrange a visit to Chopanki or Jhiwana with our Bhiwadi sales team.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: contactUs.href },
  openGraph: { title, description, type: 'website', siteName: company.name, images: [socialShareImage] },
}

export default function ContactUsPage() {
  return (
    <>
      <Header page="contact-us" />
      <main id="contact-content" tabIndex={-1} className={styles.page}>
        <div className={styles.wrap}>
          <section className={styles.hero} aria-labelledby="contact-heading">
            <div className={styles.intro}>
              <p className={styles.label}>Contact us</p>
              <h1 id="contact-heading">Talk to our Bhiwadi team</h1>
              <p className={styles.description}>Ask about plots and shops at Chopanki, plot sizes at Jhiwana, or arrange a site visit.</p>

              <div className={styles.person}>
                <Img src="harshit-portrait" w={680} h={680} alt="" />
                <div>
                  <strong>{harshit.name}</strong>
                  <span>{harshit.role}</span>
                </div>
              </div>

              <ul className={styles.contactLinks} aria-label="Contact options">
                <li><a href={tel(harshit.phone)}><Phone size={17} strokeWidth={1.5} aria-hidden="true" /> +91 {pretty(harshit.phone)}</a></li>
                <li><a href={wa(hello)} target="_blank" rel="noreferrer"><MessageCircle size={17} strokeWidth={1.5} aria-hidden="true" /> WhatsApp Harshit</a></li>
                <li><a href={`mailto:${company.email}`}><Mail size={17} strokeWidth={1.5} aria-hidden="true" /> {company.email}</a></li>
              </ul>
            </div>

            <PaperPlane />
          </section>

          <section className={styles.offices} aria-labelledby="offices-heading">
            <h2 id="offices-heading">Visit our offices</h2>
            <ul>
              {offices.map(({ town, lines }) => (
                <li key={town}>
                  <h3>{town}</h3>
                  <address>{lines.map(line => <span key={line}>{line}</span>)}</address>
                  {town === 'Bhiwadi' && (
                    <a href="https://www.google.com/maps/search/?api=1&query=RIICO%20Chowk%20Bhiwadi" target="_blank" rel="noreferrer">
                      Directions to RIICO Chowk <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <footer className={styles.footer}>
        <div className={styles.wrap}>© 2026 {company.name}, a part of {company.parentLegal}</div>
      </footer>
    </>
  )
}
