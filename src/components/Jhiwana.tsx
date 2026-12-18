'use client'
import Lenis from 'lenis'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { hello, jhiwana, wa } from '@/content'
import { cn } from '@/lib/utils'
import { Img, Label, Line } from './bits'
import { Mark } from './Mark'
import { Turn } from './ui/splitting-text'

/** casa-sol's clock: 5:00 PM to 8:30 PM going down the page, and back through dawn coming up it. */
function clock(t: number, morning: boolean) {
  const minutes = Math.round(210 * (morning ? 1 - t : t))
  const time = `${5 + Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')} ${morning ? 'AM' : 'PM'}`
  const phase = t < 0.22 ? (morning ? 'Morning' : 'Late afternoon')
    : t < 0.49 ? 'Golden hour'
    : t < 0.68 ? (morning ? 'Sunrise' : 'Sunset')
    : t < 0.91 ? 'Blue hour'
    : morning ? 'Before dawn' : 'Nightfall'
  return { time, phase }
}

/**
 * The story on the ribbon, one line per moment. Line i sits under the middle of the screen when the clock reads
 * clock(i / 6), so the evening runs 5:00 to 8:30 PM. The morning is written in time order and laid out the other
 * way round, because coming back up the page runs the clock from 5:00 to 8:30 AM.
 */
const story = {
  evening: [
    'Afternoon sun on the plot you chose',
    'Children cycle home on colony roads',
    'Golden light across your front yard',
    'Chai on the terrace at sunset',
    'Street lights come on in the colony',
    'Neighbours meet by the park',
    'Lights on at home, in Jhiwana',
  ],
  morning: [
    'Before dawn, the colony sleeps',
    'A first walk in the landscaped park',
    'The house wakes before the sun does',
    'Sunrise over the rooftops',
    'Golden light on the gated entrance',
    'The school run, schools close by',
    'Off to work, highway links nearby',
  ].reverse(),
}

/**
 * After 21st.dev casa-sol: a pinned scene where scrolling sets the sun over open land, without GSAP.
 * Effects writes --p (0 to 1 while pinned) and CSS moves the sun and the light; this only keeps the slider,
 * the clock and the button in step, and scrolls the page when they are used.
 */
function Sunset() {
  const ref = useRef<HTMLElement>(null)
  const range = useRef<HTMLInputElement>(null)
  const ribbon = useRef<HTMLParagraphElement>(null)
  const [now, setNow] = useState({ t: 0, morning: false })
  const lines = now.morning ? story.morning : story.evening
  const last = lines.length - 1
  const active = Math.round(now.t * last)

  /** Slides the ribbon so the point between the two lines either side of t sits in the middle of its band. */
  const place = (t: number) => {
    const track = ribbon.current
    if (!track) return
    const items = track.querySelectorAll<HTMLElement>('[data-line]')
    const x = t * (items.length - 1)
    const i = Math.min(items.length - 2, Math.floor(x))
    const mid = (k: number) => items[k].offsetLeft + items[k].offsetWidth / 2
    const at = mid(i) + (mid(i + 1) - mid(i)) * (x - i)
    track.style.translate = `${track.parentElement!.clientWidth / 2 - at}px 0`
  }
  // after every render, so a swap to the morning story is placed before it paints
  useLayoutEffect(() => place(now.t))

  const span = () => {
    const r = ref.current!.getBoundingClientRect()
    return { start: scrollY + r.top, run: r.height - innerHeight, p: Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))) || 0 }
  }
  const seek = (p: number, smooth = false) => {
    const { start, run } = span()
    const y = start + p * run
    const lenis = Lenis.get(document.documentElement)
    if (lenis) lenis.scrollTo(y, smooth ? { duration: 2.2 } : { immediate: true })
    else scrollTo({ top: y, behavior: smooth ? 'smooth' : 'instant' })
  }

  useEffect(() => {
    let frame = 0
    let previous = 0
    let morning = false
    const sync = () => {
      frame = 0
      const { p } = span()
      range.current!.value = String(Math.round(p * 1000))
      // only turn to the other half of the day when leaving an end, as casa-sol does
      if (previous === 1 && p < 1) morning = true
      if (previous === 0 && p > 0) morning = false
      previous = p
      setNow((n) => (n.t === p && n.morning === morning ? n : { t: p, morning }))
    }
    const queue = () => (frame ||= requestAnimationFrame(sync))
    // a resize moves the lines without changing the time, so the ribbon is placed again here
    const resize = () => {
      queue()
      place(span().p)
    }
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', resize)
    sync()
    return () => {
      removeEventListener('scroll', queue)
      removeEventListener('resize', resize)
      cancelAnimationFrame(frame)
    }
  }, [])

  const { time, phase } = clock(now.t, now.morning)
  return (
    <section ref={ref} id="jhiwana" data-p="pin" data-tone="light" aria-labelledby="jhiwana-overview-title" className="sunset">
      <div className="sunset-stage">
        <div className="sunset-plate">
          {/* the skyline traced from the photo, from the casa-sol original: the sun goes down behind the mountains */}
          <svg width="0" height="0" aria-hidden="true" className="absolute">
            <defs>
              <clipPath id="sunset-ridge" clipPathUnits="objectBoundingBox">
                <path transform="scale(.00059808612 .00106269926)" d="M0 0H1672V277L1296 325 1275 374H403V425L646 553V581H495L482 601 476 599 466 599 454 599 442 596 434 594 424 594 414 593 403 591 398 591 390 588 384 586 378 588 372 588 365 585 356 584 350 583 346 584 341 583 335 585 327 584 320 585 313 586 301 584 294 586 290 588 285 590 280 591 276 593 266 594 257 594 250 595 246 596 241 595 235 593 220 593 212 591 202 592 195 592 185 588 176 589 167 586 160 586 153 588 143 589 135 587 129 585 116 581 109 583 101 584 86 584 75 586 69 586 56 585 44 585 36 586 26 587 14 588 0 589Z" />
              </clipPath>
            </defs>
          </svg>
          <Img src="casa-day" w={1672} h={941} eager alt="Terracotta house with a round opening in its wall, beside a pool, facing the mountains" />
          <Img src="casa-night" w={1672} h={941} alt="" className="sunset-night" />
          <div className="sunset-gold" aria-hidden="true" />
          <div className="sunset-horizon" aria-hidden="true">
            <div className="sunset-sun" />
          </div>
        </div>
        <div className="sunset-shade" aria-hidden="true" />

        {/* the slider's value text reads the current line, so the moving ribbon itself stays out of the way */}
        <div className="sunset-ribbon-glow" aria-hidden="true" />
        <div className="sunset-ribbon" aria-hidden="true">
          <p ref={ribbon}>
            <span className="sunset-ribbon-cap">{now.morning ? 'Morning at Jhiwana' : 'Evening at Jhiwana'}</span>
            {lines.map((line, i) => (
              <span key={line} data-line="" className={cn(i === active && 'is-now')}>
                <b>{clock(i / last, now.morning).time}</b>
                {line}
              </span>
            ))}
            <span className="sunset-ribbon-cap">Residential plots in Jhiwana</span>
          </p>
        </div>

        <div className="sunset-head">
          <p className="sunset-place">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1116 0Z" /><circle cx="12" cy="10" r="2.7" /></svg>
            Jhiwana, Rajasthan
          </p>
          <h2 id="jhiwana-overview-title" className="sunset-title">
            Evenings, <span>at home</span>
          </h2>
          <a href={wa(`${hello} I would like to visit the Jhiwana site.`)} target="_blank" rel="noreferrer" className="sunset-visit">
            Plan a site visit
            <svg viewBox="0 0 20 20" width="16" aria-hidden="true"><path d="M3 10h14m-6-6 6 6-6 6" /></svg>
          </a>
        </div>

        <div className="sunset-footer">
          <p className="sunset-readout">
            <strong>{time}</strong>
            <span>{phase}</span>
          </p>
          <div className="sunset-rail">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="w-22"><circle cx="12" cy="12" r="5" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></svg>
            <label htmlFor="sunset-range">Scroll or drag through the evening</label>
            <div className="sunset-track">
              <input ref={range} id="sunset-range" type="range" min={0} max={1000} defaultValue={0} aria-valuetext={`${time}, ${phase}. ${lines[active]}`} onInput={(e) => seek(e.currentTarget.valueAsNumber / 1000)} />
            </div>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="w-22"><path d="M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12Z" /></svg>
          </div>
          <button type="button" className="sunset-switch" onClick={() => seek(now.t < 0.52 ? 1 : 0, !matchMedia('(prefers-reduced-motion: reduce)').matches)}>
            {now.t < 0.52 ? 'View sunset' : 'View sunrise'}
            <svg viewBox="0 0 20 20" width="17" aria-hidden="true"><path d="M3 10h14m-6-6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </section>
  )
}

/** Switch between the illustrated entrance and internal roads. */
export function Jhiwana() {
  const [k, setK] = useState(0)
  return (
    <div className="jhiwana-chapter">
      <Sunset />

      <section id="jhiwana-plots" data-tone="dark" aria-labelledby="jhiwana-h" className="chamfer relative z-1 overflow-clip bg-sky pb-150 pt-100 lg:pb-170 lg:pt-200">
        <p id="jhiwana-h" className="label rise text-center lg:absolute lg:inset-x-0 lg:top-100" data-in="">
          New launch at Jhiwana
        </p>
        <div className="flex flex-col items-center px-20 lg:grid lg:grid-cols-[1fr_calc(var(--u)*395)_1fr] lg:items-start lg:px-0">
          <dl className="order-3 mt-34 grid grid-cols-2 gap-x-40 text-center lg:order-none lg:mt-120 lg:block lg:justify-self-end lg:pr-70 lg:text-left">
            <div className="lg:w-140">
              <dt className="text-[0.9375rem]">Property</dt>
              <dd className="display fs-28 mt-8">Residential plots</dd>
            </div>
            <div className="lg:mt-30">
              <dt className="text-[0.9375rem]">Planned</dt>
              <dd className="display fs-28 mt-8">{jhiwana[k].feature}</dd>
            </div>
          </dl>
          <div data-in="" className="wipe relative mt-40 aspect-[395/515] w-250 bg-ink/10 lg:mt-0 lg:w-full">
            {jhiwana.map((j, i) => (
              <Img key={j.img} src={j.img} w={j.w} h={j.h} alt={j.alt} className={cn('absolute inset-0 size-full object-cover object-[46%_70%] transition-[clip-path] duration-1000 ease-[cubic-bezier(.3,.7,.2,1)]', i > 0 && (k ? '[clip-path:inset(0)]' : '[clip-path:inset(0_0_0_100%)]'))} />
            ))}
          </div>
          <div className="order-4 mt-30 flex max-w-[20rem] flex-col items-center gap-20 text-center lg:order-none lg:mt-120 lg:max-w-[17rem] lg:items-start lg:pl-84 lg:text-left">
            <p>Check which plot sizes are currently available.</p>
            <a className="pill label whitespace-nowrap hover:bg-ink hover:text-ivory" target="_blank" rel="noreferrer" href={wa(`${hello} Please share plot sizes and availability at Jhiwana.`)}>
              Ask about plots
            </a>
          </div>
        </div>

        <h2 className="fs-80 lg:fs-140 mt-60 text-center lg:mt-14">
          <Turn>Jhiwana</Turn>
        </h2>
        <div role="group" aria-label="Planned site features" className="label mt-20 flex items-center justify-center gap-10">
          {jhiwana.map((j, i) => (
            <button key={j.img} type="button" aria-pressed={k === i} onClick={() => setK(i)} className={cn('min-h-44 px-12 transition-opacity', k !== i && 'opacity-80 hover:opacity-100', i > 0 && 'order-3')}>
              {j.label}
            </button>
          ))}
          <span className="relative order-2 h-px w-110 bg-current/25 lg:w-140">
            <span className="absolute inset-y-0 left-0 w-1/2 bg-current transition-transform duration-700" style={{ transform: `translateX(${k * 100}%)` }} />
          </span>
        </div>

        <div className="relative flex flex-col items-center px-20 text-center">
          <Line className="mt-70 h-120 lg:mt-100 lg:h-188" />
          <Label className="mt-30 lg:mt-44">Near the site</Label>
          <p data-in="" className="display rise fs-28 lg:fs-44 mt-50 max-w-340 !leading-[1.12] lg:mt-120 lg:max-w-800">
            Highway connections, industrial hubs, schools, colleges and markets
          </p>
          <Mark className="mt-70 w-46 lg:mt-120" />
        </div>
        <Img src="bough" w={1100} h={546} className="pointer-events-none absolute -bottom-30 -left-70 w-300 rotate-[-14deg] lg:-left-60 lg:bottom-30 lg:w-470" />
      </section>
    </div>
  )
}
