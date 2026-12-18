'use client'
import { useRef, useState } from 'react'

/** A button that opens a native dialog. Links inside it, and a click beside it, close it again. */
export function Modal({ trigger, label, buttonClass, className, children }: { trigger: React.ReactNode; label: string; buttonClass?: string; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={buttonClass}
        onClick={() => {
          setOpen(true)
          ref.current!.showModal()
        }}
      >
        {trigger}
      </button>
      <dialog
        ref={ref}
        aria-label={label}
        onClose={() => setOpen(false)}
        onClick={(e) => (e.target === e.currentTarget || (e.target as Element).closest('a')) && ref.current!.close()}
        className={className}
      >
        <button type="button" onClick={() => ref.current!.close()} className="label absolute right-12 top-12 z-10 min-h-44 px-8 lg:right-36 lg:top-36">
          Close
        </button>
        {open && children}
      </dialog>
    </>
  )
}
