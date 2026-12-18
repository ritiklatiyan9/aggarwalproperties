'use client'

import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Img } from '@/components/bits'
import { visionDrafts } from '@/content'
import styles from './animated-vision-statements.module.css'

// Portrait and statement transitions adapted from 21st.dev's Animated Testimonials.
// https://21st.dev/@manuarora700/components/animated-testimonials
export function AnimatedVisionStatements() {
  const reduced = useReducedMotion()
  const [selected, setSelected] = useState(0)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  const transition = { duration: reduced ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] as const }

  return (
    <section id="vision-statements" aria-labelledby="statements-heading" className={styles.section} data-ready={ready || undefined}>
      <div className={styles.wrap}>
        <div className={styles.heading}>
          <p>Draft vision statements for review</p>
          <h2 id="statements-heading">In their own words</h2>
        </div>

        {ready && (
          <div className={styles.people} role="group" aria-label="Choose a statement">
            {visionDrafts.map(({ id, person }, index) => (
              <button key={id} type="button" aria-pressed={selected === index} aria-controls={id} onClick={() => setSelected(index)}>{person.name}</button>
            ))}
          </div>
        )}

        <div className={styles.voices} aria-live={ready ? 'polite' : undefined}>
          {visionDrafts.map(({ id, person, portrait, statement }, index) => {
            const visible = !ready || selected === index
            return (
              <article key={id} id={id} className={styles.voice} aria-labelledby={`${id}-name`} aria-hidden={!visible || undefined}>
                <div className={styles.portrait}>
                  <motion.div initial={false} animate={{ opacity: visible ? 1 : 0, scale: visible || reduced ? 1 : 1.035 }} transition={transition}>
                    <Img {...portrait} alt="" />
                  </motion.div>
                </div>
                <motion.div className={styles.statement} initial={false} animate={{ opacity: visible ? 1 : 0, y: visible || reduced ? 0 : 12 }} transition={transition}>
                  <blockquote>{statement}</blockquote>
                  <div>
                    <h3 id={`${id}-name`}>{person.name}</h3>
                    <p>{person.role}</p>
                  </div>
                </motion.div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
