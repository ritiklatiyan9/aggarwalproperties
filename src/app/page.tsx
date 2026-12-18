import type { Metadata } from 'next'
import { Albert_Sans, Instrument_Serif } from 'next/font/google'
import { Build } from '@/components/Build'
import { Chopanki } from '@/components/Chopanki'
import { Company } from '@/components/Company'
import { Contact } from '@/components/Contact'
import { Effects } from '@/components/Effects'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Jhiwana } from '@/components/Jhiwana'
import { Person } from '@/components/Person'
import { Planned } from '@/components/Planned'
import { Services } from '@/components/Services'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const albert = Albert_Sans({ subsets: ['latin'], variable: '--font-albert-sans' })
const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
})

export default function Page() {
  return (
    <div className={`home-page ${albert.variable} ${instrument.variable}`}>
      <Header page="home" />
      <main>
        <div className="bg-ink">
          <Hero />
          <Chopanki />
        </div>
        <Company />
        <Jhiwana />
        <Planned />
        <Build />
        <Services />
        <Person />
      </main>
      <Contact />
      <Effects />
    </div>
  )
}
