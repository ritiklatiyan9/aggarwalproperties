import type { Metadata } from 'next'
import { ArrowDown, ArrowUp, ArrowUpRight, MessageCircle, Phone } from 'lucide-react'
import { Header } from '@/components/Header'
import { Mark } from '@/components/Mark'
import { Slider } from '@/components/Slider'
import { Img } from '@/components/bits'
import { company, contactUs, deepak, directorVision, harshit, hello, pretty, tel, wa } from '@/content'
import styles from './director-vision.module.css'

const title = `Director’s vision: ${deepak.name} | ${company.name}`
const description = `Meet ${deepak.name}, Director, and ${harshit.name}, Sales Manager, at ${company.name}. Explore the Chopanki and Jhiwana projects near Bhiwadi.`
const portrait = { url: '/media/deepak-office.webp', width: 1860, height: 846, alt: deepak.name }

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: directorVision.href },
  openGraph: { title, description, type: 'website', siteName: company.name, images: [portrait] },
  twitter: { card: 'summary_large_image', title, description, images: [portrait] },
}

const projects = [
  {
    name: 'Chopanki',
    href: '/#chopanki',
    description: 'The plan includes 31 residential plots from 84.80 to 189.64 sq yd, with 20 ft internal roads and 16 shops facing the main road.',
    image: { src: 'chopanki-panorama', w: 1672, h: 941, alt: 'Levelled ground and buildings under construction at Chopanki' },
    caption: 'Chopanki site, Rajasthan',
  },
  {
    name: 'Jhiwana',
    href: '/#jhiwana',
    description: 'Choose between 100 and 150 gaj residential plots. Plans for the site include landscaped parks, street lighting, water and electricity.',
    image: { src: 'jhiwana', w: 975, h: 1610, alt: 'The proposed entrance to Jhiwana with the Aggarwal Properties sign' },
    caption: 'Proposed entrance at Jhiwana',
  },
]

export default function DirectorVisionPage() {
  return (
    <div className={styles.page}>
      <Header page="director-vision" />
      <main id="vision-content" tabIndex={-1} className={styles.main}>
        <section aria-labelledby="director-heading" className={styles.hero}>
          <div className={styles.portraitFrame}>
            <Img src="deepak-office" w={portrait.width} h={portrait.height} alt={deepak.name} eager className={styles.portrait} />
          </div>
          <div className={styles.wrap}>
            <div className={styles.intro}>
              <p className={styles.label}>Director’s vision</p>
              <h1 id="director-heading">{deepak.name}</h1>
              <p className={styles.role}>{deepak.role}, {company.name}</p>
              <p className={styles.summary}>Before you choose a property in Bhiwadi, we want you to see how its size, access and surroundings fit your plans.</p>
              <a className={styles.read} href="#vision-statements">
                <span><ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" /></span>
                Read the vision
              </a>
            </div>
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.vision}`} id="vision-statements" aria-labelledby="deepak-vision">
          <div>
            <p className={styles.label}>Our approach</p>
            <h2 id="deepak-vision">Choosing a site in Bhiwadi</h2>
          </div>
          <div className={styles.message}>
            <p>A family planning a home and a business opening a shop can look at the same road and see different possibilities.</p>
            <p>For a home, the width of the plot can shape the whole floor plan. A shopkeeper may care most about visibility from the main road. A warehouse needs enough room for delivery vehicles to turn and unload.</p>
            <p>That’s why we start with your plans. Then we walk the site with you, compare it with the layout and point out what’s already in place and what’s planned.</p>
            <div className={styles.actions}>
              <a className={styles.link} href="#projects">Explore our projects <ArrowDown size={16} aria-hidden="true" /></a>
              <a className={styles.link} href="#harshit-vision">Meet {harshit.name} <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="projects" className={styles.projects} aria-labelledby="projects-heading">
          <div className={styles.wrap}>
            <h2 id="projects-heading">Our projects</h2>
            <Slider
              label="Chopanki and Jhiwana projects"
              controls={styles.controls}
              className={styles.strip}
              controlsFirst
              slides={projects.map(({ name, href, description, image, caption }) => (
                <article key={name} className={styles.project}>
                  <figure>
                    <div className={styles.photo}>
                      <Img src={image.src} w={image.w} h={image.h} alt={image.alt} />
                    </div>
                    <figcaption>{caption}</figcaption>
                  </figure>
                  <div className={styles.projectCopy}>
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <a className={styles.link} href={href}>Explore {name} <ArrowUpRight size={17} aria-hidden="true" /></a>
                  </div>
                </article>
              ))}
            />
            <div className={styles.services}>
              <p>We also help businesses buy or rent industrial plots, factories, warehouses and sheds.</p>
              <a className={styles.link} href="/#services">See our services <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="harshit-vision" className={`${styles.wrap} ${styles.sales}`} aria-labelledby="sales-heading">
          <div className={styles.photo}>
            <Img src="harshit-portrait" w={680} h={680} alt={harshit.name} />
          </div>
          <div className={styles.salesCopy}>
            <p className={styles.label}>Sales enquiries</p>
            <h2 id="sales-heading">{harshit.name}</h2>
            <p className={styles.role}>{harshit.role}, {company.name}</p>
            <p>Harshit can check current availability, walk you through the site plans and arrange a visit to Chopanki or Jhiwana.</p>
            <div className={styles.actions}>
              <a href={wa(hello)} className={styles.button} target="_blank" rel="noreferrer">
                <MessageCircle size={18} strokeWidth={1.6} aria-hidden="true" /> WhatsApp Harshit
              </a>
              <a href={tel(harshit.phone)} className={styles.link}>
                <Phone size={16} strokeWidth={1.6} aria-hidden="true" />
                <span className="sr-only">Call </span>+91 {pretty(harshit.phone)}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <div className={styles.contact}>
            <h2>Visit us in Bhiwadi</h2>
            <a href={contactUs.href} className={styles.button}>Plan a site visit <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
          <div className={styles.legal}>
            <a href="/#top" aria-label={`${company.name} home`}><Mark className={styles.mark} /></a>
            <p>© 2026 {company.name}, a part of {company.parentLegal}</p>
            <a href="#vision-content" className={styles.link}>Back to top <ArrowUp size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </div>
  )
}
