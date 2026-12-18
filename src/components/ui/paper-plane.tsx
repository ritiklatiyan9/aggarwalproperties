'use client'

import { ArrowUpRight, Send } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { harshit, wa } from '@/content'
import { Mark } from '@/components/Mark'
import { startPaperFlight } from './paper-plane-flight'
import styles from './paper-plane.module.css'

function letterTexture(rect: DOMRect, card: HTMLFormElement, name: string, message: string) {
  const canvas = document.createElement('canvas')
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
  canvas.width = Math.round(rect.width * ratio)
  canvas.height = Math.round(rect.height * ratio)
  const ink = canvas.getContext('2d')
  if (!ink) return

  const theme = getComputedStyle(card)
  const pad = Math.min(32, rect.width * 0.08)
  const width = rect.width - pad * 2
  ink.scale(ratio, ratio)
  ink.fillStyle = theme.backgroundColor
  ink.fillRect(0, 0, rect.width, rect.height)
  ink.fillStyle = theme.color
  ink.font = `600 24px ${theme.fontFamily}`
  ink.fillText(`To ${harshit.name}`, pad, pad + 27, width)
  ink.font = `16px ${theme.fontFamily}`
  ink.fillText(`From ${name}`, pad, pad + 64, width)

  let y = pad + 112
  const write = (line: string) => {
    if (y < rect.height - pad) ink.fillText(line, pad, y, width)
    y += 25
  }
  for (const paragraph of message.split('\n')) {
    let line = ''
    for (const word of paragraph.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word
      if (line && ink.measureText(next).width > width) {
        write(line)
        line = word
      } else {
        line = next
      }
    }
    write(line)
    if (y >= rect.height - pad) break
  }
  return canvas
}

export function PaperPlane() {
  const [interactive, setInteractive] = useState(false)
  const [draft, setDraft] = useState('')
  const [folding, setFolding] = useState(false)
  const stop = useRef<(() => void) | undefined>(undefined)
  const openDraft = useRef<HTMLAnchorElement>(null)
  const messageField = useRef<HTMLTextAreaElement>(null)
  const editing = useRef(false)

  useEffect(() => {
    setInteractive(true)
    return () => stop.current?.()
  }, [])

  useEffect(() => {
    if (draft && !folding) openDraft.current?.focus()
    if (!draft && editing.current) {
      editing.current = false
      messageField.current?.focus()
    }
  }, [draft, folding])

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (draft || !interactive) return

    const form = event.currentTarget
    const nameField = form.elements.namedItem('name') as HTMLInputElement
    const messageInput = messageField.current
    if (!messageInput) return
    const name = nameField.value.trim()
    const message = messageInput.value.trim()
    if (!name || !message) {
      const field = name ? messageInput : nameField
      field.setCustomValidity(name ? 'Please write a message.' : 'Please enter your name.')
      field.reportValidity()
      return
    }

    const url = wa(`Hello Harshit,\n\n${message}\n\n${name}`)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      try {
        const rect = form.getBoundingClientRect()
        const texture = letterTexture(rect, form, name, message)
        if (texture) {
          stop.current = startPaperFlight(rect, texture, () => {
            stop.current = undefined
            setFolding(false)
          })
          if (stop.current) setFolding(true)
        }
      } catch {
        // The WhatsApp draft works on devices without the folding effect.
      }
    }
    setDraft(url)
  }

  return (
    <section className={styles.slot} aria-labelledby="write-heading">
      <form className={styles.paper} method="post" data-prepared={Boolean(draft) || undefined} inert={Boolean(draft)} onSubmit={prepare}>
        <div className={styles.letterhead}>
          <div>
            <p>To {harshit.name}</p>
            <h2 id="write-heading">Write a message</h2>
          </div>
          <span className={styles.stamp} aria-hidden="true"><Mark /></span>
        </div>

        <label className={styles.field}>
          <span>Your name</span>
          <input name="name" autoComplete="name" required onInput={event => event.currentTarget.setCustomValidity('')} />
        </label>
        <label className={styles.field}>
          <span>Your message</span>
          <textarea ref={messageField} name="message" rows={4} required onInput={event => event.currentTarget.setCustomValidity('')} />
        </label>
        <div className={styles.actions}>
          <button className={styles.primary} type="submit" disabled={!interactive}>Prepare WhatsApp message <Send size={16} strokeWidth={1.5} aria-hidden="true" /></button>
          <p>You’ll review and send the draft in WhatsApp.</p>
        </div>
      </form>

      {folding && <p className="sr-only" role="status">Preparing your WhatsApp message</p>}
      {draft && !folding && (
        <div className={`${styles.paper} ${styles.draft}`}>
          <div>
            <h2>Your draft is ready</h2>
            <p>Open WhatsApp to review your message and send it to Harshit.</p>
            <div className={styles.draftActions}>
              <a ref={openDraft} href={draft} target="_blank" rel="noreferrer" className={styles.primary}>Open WhatsApp <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></a>
              <button type="button" onClick={() => { editing.current = true; setDraft('') }} className={styles.edit}>Edit message</button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
