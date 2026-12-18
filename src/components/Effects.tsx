'use client'
import Lenis from 'lenis'
import { useEffect } from 'react'

/** 0 to 1. A part exactly one screen tall has nothing to scroll through, so its 0 / 0 counts as 0. */
const clamp = (v: number) => Math.min(1, Math.max(0, v)) || 0

/**
 * The page's one scroll loop. CSS uses the progress this writes:
 *  [data-in]    gets the class .in once, when it comes on screen
 *  [data-p]     gets --p, 0 to 1, across its trip through the screen
 *  [data-p="pin"] measures the time pinned and [data-p="exit"] measures the first screen of upward travel
 *  [data-head]  turns the scroll rail dark against pale sections
 */
export function Effects() {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('ready')
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    let lenis: Lenis | null = null
    const updateScrollMotion = () => {
      if (motion.matches) {
        lenis ??= new Lenis({ lerp: 0.085, anchors: { duration: 1.8 }, prevent: () => !!document.querySelector('dialog[open]') })
      } else {
        lenis?.destroy()
        lenis = null
      }
    }
    updateScrollMotion()
    motion.addEventListener('change', updateScrollMotion)

    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px -4% -11% 0px' })
    document.querySelectorAll('[data-in]').forEach((el) => io.observe(el))

    const all = (q: string) => [...document.querySelectorAll<HTMLElement>(q)]
    const parts = all('[data-p]').map((el) => ({ el, mode: el.dataset.p, was: '' }))
    const tones = all('[data-tone]')
    const heads = all('[data-head]')
    const rail = document.querySelector<HTMLElement>('[data-rail]')
    const header = document.querySelector('[data-paper-header]')
    const landing = document.getElementById('top')
    let seen = ''

    const draw = () => {
      const vh = innerHeight
      const landingBottom = landing?.getBoundingClientRect().bottom ?? 0
      header?.toggleAttribute('data-hero-visible', landingBottom > vh * 0.33)
      // The film has its own timeline. Skip measuring the offscreen chapters
      // and hidden progress rail while it covers the viewport.
      if (landingBottom >= vh) return
      for (const s of parts) {
        const r = s.el.getBoundingClientRect()
        const progress = s.mode === 'pin' ? -r.top / (r.height - vh)
          : s.mode === 'exit' ? -r.top / Math.min(r.height, vh)
          : (vh - r.top) / (vh + r.height)
        const p = clamp(progress).toFixed(4)
        if (p !== s.was) s.el.style.setProperty('--p', (s.was = p))
      }
      for (const h of heads) {
        const b = h.getBoundingClientRect()
        const [x, y] = [b.left + b.width / 2, b.top + b.height / 2]
        let dark = false
        for (const t of tones) {
          const r = t.getBoundingClientRect()
          const R = r.width / 2
          // half-circle sections cover the corners of the screen later than its middle
          const top = r.top + (t.classList.contains('arc') ? R - Math.sqrt(Math.max(0, R * R - (x - R) ** 2)) : 0)
          if (top <= y && r.bottom > y && r.left <= x && r.right > x) dark = t.dataset.tone === 'dark'
        }
        h.classList.toggle('dark', dark)
      }
      if (rail) {
        const s = clamp(scrollY / (root.scrollHeight - vh))
        rail.style.setProperty('--s', s.toFixed(4))
        rail.querySelector('b')!.textContent = String(Math.round(s * 100)).padStart(2, '0')
      }
    }
    // tabbing to a link further along the sideways chapter scrolls the page down to where it shows
    const jump = (y: number) => (lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y))
    const reveal = (e: FocusEvent) => {
      const el = e.target as HTMLElement
      const track = el.closest<HTMLElement>('.track')
      const run = track ? track.parentElement!.offsetHeight - innerHeight : 0
      if (!track || track.offsetWidth <= innerWidth || !el.matches(':focus-visible')) return
      const x = el.getBoundingClientRect().left - track.getBoundingClientRect().left - innerWidth / 2
      const y = track.parentElement!.getBoundingClientRect().top + scrollY + clamp(x / (track.offsetWidth - innerWidth)) * run
      jump(y)
    }
    addEventListener('focusin', reveal)
    // Handle deep links and native anchor jumps even when frames are throttled.
    draw()
    addEventListener('scrollend', draw)

    let raf = requestAnimationFrame(function tick(t) {
      lenis?.raf(t)
      const now = `${scrollY} ${innerWidth} ${innerHeight} ${root.scrollHeight}`
      if (now !== seen) {
        seen = now
        draw()
      }
      raf = requestAnimationFrame(tick)
    })
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      removeEventListener('focusin', reveal)
      removeEventListener('scrollend', draw)
      motion.removeEventListener('change', updateScrollMotion)
      lenis?.destroy()
    }
  }, [])
  return null
}
