'use client'
/* From 21st.dev: @automateflows/casa-sol (two matching plates, one by day and one by night, blended by a slider).
   Changed here: no GSAP, and the slider hands one number to CSS as --n. */

/** Blends the surrounding .hero from day to night. */
export const DayNight = ({ className }: { className?: string }) => {
  const set = (el: Element, v: number) => {
    const root = el.closest<HTMLElement>('[data-daynight]')!
    root.querySelector('input')!.value = String(v)
    root.closest<HTMLElement>('.hero')!.style.setProperty('--n', String(v / 100))
  }
  const end = 'label min-h-44 px-8 transition-opacity hover:opacity-100'
  return (
    <div data-daynight="" className={className}>
      <button type="button" className={end} onClick={(e) => set(e.currentTarget, 0)}>
        By day
      </button>
      <input type="range" min={0} max={100} defaultValue={0} aria-label="Time of day, from day to night" onInput={(e) => set(e.currentTarget, +e.currentTarget.value)} className="daynight" />
      <button type="button" className={end} onClick={(e) => set(e.currentTarget, 100)}>
        By night
      </button>
    </div>
  )
}
