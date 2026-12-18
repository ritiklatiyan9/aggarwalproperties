'use client'

import { ArrowRight, KeyRound } from 'lucide-react'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { company } from '@/content'
import { Img } from '@/components/bits'
import { Mark } from '@/components/Mark'
import { PlanSvg } from '@/components/PlanSvg'
import styles from './property-journey.module.css'

const chapters = [
  {
    id: 'token', label: 'Booking token', position: 0, start: 0,
    title: 'Confirm the booking terms',
    body: 'Once you’ve chosen a property, check which plot or unit the token reserves and confirm the amount and terms. Keep the receipt with your records.',
    caption: 'Sample booking slip shown with the Chopanki plot plan',
  },
  {
    id: 'keys', label: 'Handover', position: 0.5, start: 0.32,
    title: 'Collect the keys or take possession',
    body: 'Walk through a finished home before collecting the keys. For a plot, visit the site to check its boundaries and confirm the possession details.',
    caption: 'Handover for a finished home or a plot',
  },
  {
    id: 'home', label: 'Home', position: 1, start: 0.76,
    title: 'Move in or plan your build',
    body: 'If you’ve bought a home, plan your move. If you’ve chosen a plot, use its dimensions, road access and planned utilities to brief your architect or builder.',
    caption: 'Construction near the Chopanki site',
  },
] as const

const clamp = (value: number) => Math.max(0, Math.min(1, value))

function ease(start: number, end: number, progress: number) {
  const amount = clamp((progress - start) / (end - start))
  return amount * amount * (3 - 2 * amount)
}

function BookingToken() {
  return (
    <div className={styles.ticket}>
      <div className={styles.ticketMain}>
        <span className={styles.ticketBrand}><Mark /> {company.name}</span>
        <span className={styles.ticketTitle}>Booking token</span>
        <span className={styles.ticketLocation}>Chopanki, Rajasthan</span>
      </div>
      <div className={styles.ticketStub}>
        Sample
      </div>
    </div>
  )
}

export function PropertyJourney() {
  const rail = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const progress = useRef(-1)
  const currentChapter = useRef(0)
  const [active, setActive] = useState(0)
  const [ready, setReady] = useState(false)
  const [scrollEnabled, setScrollEnabled] = useState(false)

  // Scroll drives the artwork. React only updates when the chapter changes.
  const draw = useCallback((position: number) => {
    if (!stage.current || progress.current === position) return
    progress.current = position
    const style = stage.current.style
    style.setProperty('--ticket-fold', String(ease(0.06, 0.36, position)))
    style.setProperty('--ticket-opacity', String(1 - ease(0.13, 0.36, position)))
    style.setProperty('--key-opacity', String(ease(0.22, 0.46, position) * (1 - ease(0.66, 0.88, position))))
    style.setProperty('--key-turn', String(ease(0.55, 0.83, position)))
    style.setProperty('--home-reveal', String(ease(0.63, 0.97, position)))

    const chapter = position >= chapters[2].start ? 2 : position >= chapters[1].start ? 1 : 0
    if (currentChapter.current !== chapter) {
      currentChapter.current = chapter
      setActive(chapter)
    }
  }, [])

  useLayoutEffect(() => { setReady(true) }, [])

  useLayoutEffect(() => {
    const screen = stage.current
    if (!ready || !screen) return

    const motion = window.matchMedia('(min-width: 56rem) and (prefers-reduced-motion: no-preference)')
    // Keep the normal page layout if zoom or a short viewport makes the stage taller than the screen.
    const measure = () => {
      const available = Math.ceil(parseFloat(getComputedStyle(screen).minHeight))
      setScrollEnabled(motion.matches && screen.offsetHeight <= available)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(screen)
    motion.addEventListener('change', measure)
    window.addEventListener('resize', measure)
    measure()
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', measure)
      window.removeEventListener('resize', measure)
    }
  }, [ready])

  useLayoutEffect(() => {
    const track = rail.current
    const screen = stage.current
    if (!track || !screen) return
    if (!scrollEnabled) {
      draw(chapters[currentChapter.current].position)
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const top = parseFloat(getComputedStyle(screen).top)
      const distance = Math.max(1, track.offsetHeight - screen.offsetHeight)
      draw(clamp((top - track.getBoundingClientRect().top) / distance))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [draw, scrollEnabled])

  function goToChapter(position: number) {
    const track = rail.current
    const screen = stage.current
    if (!scrollEnabled || !track || !screen) {
      draw(position)
      return
    }

    const top = parseFloat(getComputedStyle(screen).top)
    const start = window.scrollY + track.getBoundingClientRect().top - top
    const distance = track.offsetHeight - screen.offsetHeight
    window.scrollTo({ top: start + distance * position, behavior: 'smooth' })
  }

  return (
    <section id="buying-process" ref={rail} className={styles.rail} aria-labelledby="journey-heading" data-ready={ready || undefined} data-scroll={scrollEnabled || undefined}>
      <div ref={stage} className={styles.stage}>
        <div className={styles.inner}>
          <h2 id="journey-heading" className={styles.heading}>From booking token to home</h2>

          <figure className={styles.art}>
            <div className={styles.scene} aria-hidden="true">
              <div className={styles.plan}><PlanSvg selected="" band={null} /></div>
              <BookingToken />
              <div className={styles.key}>
                <KeyRound strokeWidth={1.25} />
                <span>Property handover</span>
              </div>
              <Img
                src="chopanki-construction-enhanced"
                srcSet="/media/chopanki-construction-enhanced-800.webp 800w, /media/chopanki-construction-enhanced.webp 1448w"
                sizes="(min-width: 90rem) 46rem, (min-width: 56rem) 50vw, 91vw"
                w={1448}
                h={1086}
                alt=""
                className={styles.home}
              />
            </div>
            <figcaption>{chapters[active].caption}</figcaption>
          </figure>

          <div className={styles.reading}>
            {ready && (
              <ol className={styles.controls} aria-label="Steps in the buying journey">
                {chapters.map(({ id, label, position }, index) => (
                  <li key={id}>
                    <button type="button" aria-current={index === active ? 'step' : undefined} aria-controls={`journey-${id}`} onClick={() => goToChapter(position)}>
                      <span className={styles.number} aria-hidden="true">{index + 1}</span>
                      <span>{label}</span>
                      <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ol>
            )}

            <div className={styles.chapters}>
              {chapters.map(({ id, title, body }, index) => (
                <div id={`journey-${id}`} key={id} className={styles.chapter} data-active={index === active || undefined}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
