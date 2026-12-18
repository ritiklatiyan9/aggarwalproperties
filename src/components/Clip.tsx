'use client'
import { useEffect, useRef, useState } from 'react'

/** A silent clip that plays while it is on screen. A click stops it, and it waits for that click when motion is turned off. */
export function Clip({ src, label, className }: { src: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => setOn(!matchMedia('(prefers-reduced-motion: reduce)').matches), [])
  useEffect(() => {
    const v = ref.current
    if (!v || !on) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()))
    io.observe(v)
    return () => {
      io.disconnect()
      v.pause()
    }
  }, [on])
  return (
    <button type="button" aria-label={`${label}. ${on ? 'Pause' : 'Play'}`} onClick={() => setOn(!on)} className="block size-full">
      <video ref={ref} src={`/media/${src}.mp4`} poster={`/media/${src}.webp`} muted loop playsInline preload="none" className={className} />
    </button>
  )
}
