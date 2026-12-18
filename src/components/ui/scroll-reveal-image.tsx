'use client'

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'

// The widening frame and zoom-out follow 21st.dev's Scroll Reveal Image.
// https://21st.dev/@unlumen/components/scroll-reveal-image
export function ScrollRevealImage({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start 0.65', 'start 0.12'] })
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 35, mass: 0.55 })
  const crop = useTransform(progress, [0, 1], ['inset(0% 4% 0% 4%)', 'inset(0% 0% 0% 0%)'])
  const scale = useTransform(progress, [0, 1], [1.1, 1])

  return (
    <div ref={frame} className="overflow-clip">
      <motion.div style={reduced ? undefined : { clipPath: crop }} className="overflow-clip">
        <motion.div style={reduced ? undefined : { scale }}>{children}</motion.div>
      </motion.div>
    </div>
  )
}
