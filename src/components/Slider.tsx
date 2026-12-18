'use client'
import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/** A swipeable strip with previous and next controls and a slide count. */
export function Slider({
  label,
  slides,
  className,
  controls,
  controlsFirst = false,
}: {
  label: string
  slides: React.ReactNode[]
  className?: string
  controls?: string
  controlsFirst?: boolean
}) {
  const strip = useRef<HTMLUListElement>(null)
  const [i, setI] = useState(0)
  const n = slides.length
  const go = (d: number) => {
    const s = strip.current!
    s.scrollTo({ left: ((i + d + n) % n) * s.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const navigation = (
    <div className={cn('label mt-8 flex items-center justify-center gap-6 tabular-nums', controls)}>
      <button type="button" aria-label="Previous" onClick={() => go(-1)} className="grid size-44 place-items-center">
        <Chevron />
      </button>
      <span>{i + 1}</span>
      <span className="relative mx-14 h-px w-110 bg-current/25 lg:w-140">
        <span className="absolute inset-0 origin-left bg-current transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `scaleX(${(i + 1) / n})` }} />
      </span>
      <span>{n}</span>
      <button type="button" aria-label="Next" onClick={() => go(1)} className="grid size-44 place-items-center">
        <Chevron className="-scale-x-100" />
      </button>
    </div>
  )

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      {controlsFirst && navigation}
      <ul
        ref={strip}
        tabIndex={0}
        onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className={cn('flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]', className)}
      >
        {slides.map((s, k) => (
          <li key={k} aria-label={`${k + 1} of ${n}`} className="w-full shrink-0 snap-start">
            {s}
          </li>
        ))}
      </ul>
      {!controlsFirst && navigation}
    </div>
  )
}

const Chevron = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 8 12" width="8" height="12" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M6.5 1 1.5 6l5 5" />
  </svg>
)
