'use client'

import { ArrowDown, ArrowDownRight, ArrowRight, Volume2, VolumeX } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { DayNight } from './day-night'
import styles from './property-gateway.module.css'

const MOBILE = '(max-width: 42rem)'
const FRAME_RATE = 24
const FILM_END = 0.94
const clamp = (value: number) => Math.min(1, Math.max(0, value))

// Scroll positions and seconds at the gateway, the street cut, and the last scene.
const cues = [
  [0, 0], [0.17, 1.45], [0.31, 4.55], [0.45, 5.75],
  [0.58, 7.15], [0.72, 9.45], [FILM_END, 13.68],
] as const
const speeds = cues.slice(1).map(([position, time], i) => (
  (time - cues[i][1]) / (position - cues[i][0])
))
const tangents = cues.map((_, i) => {
  if (i === 0) return speeds[0]
  if (i === speeds.length) return 0
  return (2 * speeds[i - 1] * speeds[i]) / (speeds[i - 1] + speeds[i])
})

// A monotone curve changes speed smoothly between the film's cuts.
function filmTime(progress: number) {
  if (progress >= FILM_END) return cues[cues.length - 1][1]
  const end = cues.findIndex(([position]) => position > progress)
  const [x0, y0] = cues[end - 1]
  const [x1, y1] = cues[end]
  const width = x1 - x0
  const t = (progress - x0) / width
  return y0 + t * t * (3 - 2 * t) * (y1 - y0)
    + width * t * (1 - t) * ((1 - t) * tangents[end - 1] - t * tangents[end])
}

function ease(from: number, to: number, progress: number) {
  const t = clamp((progress - from) / (to - from))
  return t * t * (3 - 2 * t)
}

function show(scene: HTMLElement, opacity: number, y: number) {
  scene.style.setProperty('--scene-opacity', opacity.toFixed(3))
  scene.style.setProperty('--scene-y', `${y.toFixed(2)}px`)
  scene.toggleAttribute('data-visible', opacity > 0.01)
}

export function PropertyGateway({ disclosure }: { disclosure: string }) {
  const track = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const audio = useRef<HTMLAudioElement>(null)
  const wantsSound = useRef(false)
  const canHear = useRef(false)
  const [sound, setSound] = useState(false)

  function toggleSound() {
    const player = audio.current
    if (!player || !canHear.current) return
    if (wantsSound.current) {
      wantsSound.current = false
      player.pause()
      setSound(false)
      return
    }
    if (!player.hasAttribute('src')) player.src = '/media/arrival-ambience.mp3'
    wantsSound.current = true
    setSound(true)
    void player.play().catch((error: DOMException) => {
      if (error.name === 'AbortError' || !canHear.current || !wantsSound.current) return
      wantsSound.current = false
      setSound(false)
    })
  }

  useLayoutEffect(() => {
    const rail = track.current!
    const frame = stage.current!
    const video = film.current!
    const ambience = audio.current!
    const [opening, street, closing] = frame.querySelectorAll<HTMLElement>('[data-arrival-scene]')
    const still = matchMedia('(prefers-reduced-motion: reduce), (max-height: 34rem)')
    const portrait = matchMedia(MOBILE)
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    let enabled = false
    let inView = false
    let failed = false
    let waking = false
    let source = ''
    let stickyTop = 0
    let raf = 0
    let previousTick = 0
    let progress: number | undefined
    let painted = -1
    let lastSeek = -1

    video.defaultMuted = true
    ambience.volume = 0.65

    const paint = (p: number, zoomEnd: number) => {
      if (p === painted) return
      painted = p
      const openingExit = ease(0.15, 0.27, p)
      const streetIn = ease(0.4, 0.48, p)
      const streetOut = ease(0.57, 0.66, p)
      const closeIn = ease(0.76, 0.86, p)
      show(opening, 1 - openingExit, -18 * openingExit)
      show(street, streetIn * (1 - streetOut), 22 * (1 - streetIn) - 14 * streetOut)
      show(closing, closeIn, 26 * (1 - closeIn))
      frame.style.setProperty('--arrival-progress', clamp(p).toFixed(4))
      frame.style.setProperty('--arrival-handoff', ease(0.82, 1, p).toFixed(3))
      frame.style.setProperty('--arrival-scale', (1 + 0.045 * ease(FILM_END, zoomEnd, p)).toFixed(4))
      frame.style.setProperty('--arrival-hint', (1 - openingExit).toFixed(3))
    }

    const update = (now: number) => {
      raf = 0
      if (!enabled || !inView || document.hidden) return

      const height = frame.offsetHeight
      const distance = Math.max(1, rail.offsetHeight - height)
      // The last frame keeps moving closer as the stage leaves the viewport.
      const zoomEnd = 1 + height * 0.55 / distance
      const target = Math.min(zoomEnd, Math.max(0, (stickyTop - rail.getBoundingClientRect().top) / distance))
      const elapsed = previousTick ? Math.min(64, now - previousTick) : 16.7
      previousTick = now
      progress ??= target
      progress += (target - progress) * (1 - Math.exp(-elapsed / 95))
      if (Math.abs(progress - target) < 0.00035) progress = target
      paint(progress, zoomEnd)

      // Only request a new frame once the previous seek has landed.
      if (!waking && !video.seeking && video.readyState >= 1 && Number.isFinite(video.duration)) {
        const time = Math.min(filmTime(progress), video.duration - 1 / FRAME_RATE)
        const at = Math.max(0, Math.floor(time * FRAME_RATE))
        if (at !== lastSeek) {
          lastSeek = at
          video.currentTime = (at + 0.5) / FRAME_RATE
        }
      }
      if (progress !== target) schedule()
    }

    function schedule() {
      if (!raf && enabled && inView && !document.hidden) raf = requestAnimationFrame(update)
    }

    function wakeVideo() {
      // iOS can defer the first frame of a paused video until an inline play request.
      if (!enabled || !inView || !source || video.readyState >= 2 || waking || document.hidden) return
      waking = true
      void video.play().catch(() => {}).finally(() => {
        video.pause()
        waking = false
        lastSeek = -1
        schedule()
      })
    }

    const syncSound = () => {
      canHear.current = enabled && inView && !document.hidden
      if (canHear.current && wantsSound.current && ambience.paused) {
        void ambience.play().catch(() => {})
      } else if (!canHear.current) {
        ambience.pause()
      }
    }

    const sync = () => {
      enabled = !still.matches && !saveData && !failed
      painted = -1
      rail.toggleAttribute('data-scroll', enabled)
      stickyTop = parseFloat(getComputedStyle(frame).top) || 0
      if (enabled && inView && !document.hidden) {
        const wanted = `/media/arrival-gateway${portrait.matches ? '-mobile' : ''}.mp4`
        if (wanted !== source) {
          source = wanted
          lastSeek = -1
          frame.removeAttribute('data-film-ready')
          video.src = wanted
          wakeVideo()
        }
        schedule()
      } else {
        cancelAnimationFrame(raf)
        raf = previousTick = 0
        progress = undefined
        video.pause()
      }
      syncSound()
    }

    const ready = () => {
      frame.setAttribute('data-film-ready', '')
      schedule()
    }
    const fallback = () => {
      failed = true
      sync()
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.12
      sync()
    }, { threshold: 0.12 })

    observer.observe(frame)
    video.addEventListener('loadedmetadata', schedule)
    video.addEventListener('loadeddata', ready)
    video.addEventListener('seeked', schedule)
    video.addEventListener('error', fallback)
    still.addEventListener('change', sync)
    portrait.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('pointerup', wakeVideo, { passive: true })
    window.addEventListener('touchend', wakeVideo, { passive: true })
    window.addEventListener('resize', sync)
    window.addEventListener('scroll', schedule, { passive: true })
    sync()

    return () => {
      observer.disconnect()
      video.removeEventListener('loadedmetadata', schedule)
      video.removeEventListener('loadeddata', ready)
      video.removeEventListener('seeked', schedule)
      video.removeEventListener('error', fallback)
      still.removeEventListener('change', sync)
      portrait.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pointerup', wakeVideo)
      window.removeEventListener('touchend', wakeVideo)
      window.removeEventListener('resize', sync)
      window.removeEventListener('scroll', schedule)
      enabled = false
      canHear.current = false
      video.pause()
      ambience.pause()
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={track} className={styles.track}>
      <div ref={stage} className={styles.stage}>
        <div className={styles.picture} aria-hidden="true">
          <picture>
            <source media={MOBILE} srcSet="/media/arrival-gateway-mobile.webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/media/arrival-gateway.webp" width={1440} height={810} fetchPriority="high" alt="" />
          </picture>
          <video ref={film} muted playsInline preload="auto" disablePictureInPicture />
        </div>
        <div className={styles.shade} aria-hidden="true" />

        <div className={styles.content}>
          <div className={`${styles.scene} ${styles.opening}`} data-arrival-scene="" data-visible="">
            <div className={styles.openingCopy}>
              <p className={styles.location}>Bhiwadi, Rajasthan</p>
              <h2 id="landing-title" className={styles.title}>Find your place <span>to build.</span></h2>
              <p className={styles.description}>Residential plots in Chopanki and Jhiwana, with shops on the main road at Chopanki.</p>
              <div className={styles.actions}>
                <a className={styles.primary} href="#chopanki">See the sites <ArrowDownRight aria-hidden="true" /></a>
                <a className={styles.secondary} href="#enquire">Plan a site visit <ArrowRight aria-hidden="true" /></a>
              </div>
            </div>
          </div>

          <div className={`${styles.scene} ${styles.street}`} data-arrival-scene="">
            <h2 className={styles.title}>Chopanki</h2>
            <p className={styles.description}>Residential plots and shops facing the main road.</p>
            <div className={styles.actions}>
              <a className={styles.secondary} href="#chopanki">Explore Chopanki <ArrowRight aria-hidden="true" /></a>
            </div>
          </div>

          <div className={`${styles.scene} ${styles.closing}`} data-arrival-scene="">
            <h2 className={styles.title}>Walk the site.</h2>
            <p className={styles.description}>Visit Chopanki or Jhiwana to find a plot that fits.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#enquire">Plan a site visit <ArrowRight aria-hidden="true" /></a>
              <a className={styles.secondary} href="#landing-projects">Explore the projects <ArrowDown aria-hidden="true" /></a>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <p className={styles.disclosure}>{disclosure}</p>
          <p className={styles.hint}><ArrowDown aria-hidden="true" /> Scroll to explore</p>
          <div className={styles.controls}>
            <DayNight className={styles.mode} />
            <button type="button" className={styles.sound} aria-label="Ambient sound" aria-pressed={sound} onClick={toggleSound}>
              {sound ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
              <span>Sound</span>
            </button>
          </div>
        </div>
        <div className={styles.progress} aria-hidden="true" />
        <audio ref={audio} loop preload="none" />
      </div>
    </div>
  )
}
