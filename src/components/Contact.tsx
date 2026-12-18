'use client'
import { useEffect, useState } from 'react'
import { beforeYouBuy, company, deepak, harshit, hello, offices, pretty, rera, tel, wa } from '@/content'
import { Img } from './bits'
import { Mark } from './Mark'
import { Turn } from './ui/splitting-text'

const FIELDS: { name: string; options?: string[]; hint?: string; required?: boolean }[] = [
  { name: 'Property type', options: ['Plot or land', 'Residential', 'Commercial', 'Industrial', 'Shop at Chopanki'], required: true },
  { name: 'Preferred location', options: ['Chopanki', 'Jhiwana', 'Bhiwadi', 'Khushkhera', 'Tapukara', 'Kehrani', 'Salarpur', 'Ghiloth', 'Open to suggestions'] },
  { name: 'Intended use', options: ['Build a home', 'Investment', 'Run a business', 'Factory or warehouse', 'Rent'] },
  { name: 'Area needed', hint: 'Preferred plot size' },
  { name: 'Budget', hint: 'Your price range' },
]

/** Dark green: the number, the form, the offices and the small print. */
export function Contact() {
  const [type, setType] = useState('')
  useEffect(() => {
    const on = (e: Event) => setType((e as CustomEvent<string>).detail)
    addEventListener('enquire', on)
    return () => removeEventListener('enquire', on)
  }, [])
  const send = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const lines = [...new FormData(e.currentTarget)].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${String(v).trim()}`)
    const url = wa([hello, ...lines].join('\n'))
    const tab = window.open(url, '_blank')
    if (tab) tab.opener = null
    else location.href = url
  }

  return (
    <footer id="enquire" data-tone="light" className="relative z-1 bg-ink px-20 pb-30 pt-90 text-ivory lg:px-0 lg:pt-130">
      <div className="text-center">
        <Mark className="mx-auto w-54 text-gold lg:w-64" />
        <h2 className="sr-only">Enquire</h2>
        <a href={tel(harshit.phone)} className="display fs-56 lg:fs-116 mt-34 inline-block whitespace-nowrap transition-colors hover:text-gold" aria-label={`Call ${harshit.name} on ${pretty(harshit.phone)}`}>
          <Turn>{pretty(harshit.phone)}</Turn>
        </a>
        <p className="mt-16">
          {harshit.name}, {harshit.role}
        </p>
        <p className="mt-26 flex flex-wrap justify-center gap-10">
          <a className="pill label bg-gold text-ink hover:bg-ivory" target="_blank" rel="noreferrer" href={wa(hello)}>
            WhatsApp Harshit
          </a>
          <a className="pill label hover:bg-ivory hover:text-ink" href="/harshit-goyal.vcf" download>
            Save contact
          </a>
        </p>
        <a className="mt-16 inline-block py-10 underline decoration-1 underline-offset-4 hover:text-gold" href={`mailto:${harshit.email}`}>
          {harshit.email}
        </a>
      </div>

      <form onSubmit={send} className="mt-90 lg:mx-320 lg:mt-130">
        <h3 className="fs-46 lg:fs-72 text-center">
          <Turn>Tell us what</Turn> <Turn from={6}>you need</Turn>
        </h3>
        <div className="mt-44 grid gap-x-34 gap-y-24 sm:grid-cols-2 lg:mt-60 lg:gap-y-30">
          <label className="field">
            <span>Your name</span>
            <input name="Name" autoComplete="name" required />
          </label>
          {FIELDS.map((f) => (
            <label key={f.name} className="field">
              <span>{f.name}</span>
              {f.options ? (
                <select name={f.name} required={f.required} {...(f.required ? { value: type, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => setType(e.target.value) } : { defaultValue: '' })}>
                  <option value="">Choose one</option>
                  {f.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <input name={f.name} placeholder={f.hint} />
              )}
            </label>
          ))}
          <label className="field sm:col-span-2">
            <span>Anything else</span>
            <textarea name="Note" rows={2} />
          </label>
        </div>
        <div className="mt-34 flex flex-col items-center gap-18 text-center">
          <button className="pill label bg-gold !px-34 text-ink hover:bg-ivory">Send on WhatsApp</button>
          <p className="max-w-[30rem] text-[0.9375rem]">WhatsApp opens with these details typed out for you to send. This website stores nothing.</p>
        </div>
      </form>

      <div className="mt-90 grid gap-50 lg:mx-104 lg:mt-150 lg:grid-cols-[auto_1fr] lg:gap-90 lg:pl-76">
        <div className="flex gap-20">
          <Img src="deepak" w={560} h={561} alt="Deepak Goyal" className="size-110 shrink-0 bg-sky object-cover lg:size-130" />
          <div>
            <h3 className="fs-26 lg:fs-30">{deepak.name}</h3>
            <p className="mt-6">{deepak.role}</p>
            <p className="mt-6 flex flex-wrap gap-x-18">
              <a className="py-6 hover:text-gold" href={tel(deepak.phone)}>
                {pretty(deepak.phone)}
              </a>
              <a className="py-6 underline decoration-1 underline-offset-4 hover:text-gold" target="_blank" rel="noreferrer" href={wa('Hello Deepak, I found you through the Aggarwal Properties website.', deepak.phone)}>
                WhatsApp
              </a>
            </p>
          </div>
        </div>
        <ul className="grid gap-22 sm:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr]">
          {offices.map((o) => (
            <li key={o.town}>
              <h3 className="label !tracking-normal">{o.town} office</h3>
              <address className="mt-6 text-[1rem] not-italic">
                {o.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-70 flex flex-col gap-22 text-[0.9375rem] lg:mx-104 lg:mt-110 lg:flex-row lg:items-end lg:justify-between lg:pl-76">
        <div className="max-w-[44rem] space-y-8 text-pretty">
          <p>
            <b>Before you buy.</b> {beforeYouBuy}
          </p>
          <p>Plot and shop outlines follow the site plan.</p>
          {rera.number && (
            <p>
              RERA registration {rera.number},{' '}
              <a className="underline" href={rera.authority} target="_blank" rel="noreferrer">
                {rera.authority.replace('https://', '')}
              </a>
            </p>
          )}
          <p>
            © 2026 {company.name}, a part of {company.parentLegal}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-8 text-[1rem] lg:items-end">
          <a className="py-6 underline decoration-1 underline-offset-4 hover:text-gold" href={`mailto:${company.email}`}>
            {company.email}
          </a>
          <a href="#top" className="label py-10 hover:text-gold">
            To the top
          </a>
        </div>
      </div>
    </footer>
  )
}
