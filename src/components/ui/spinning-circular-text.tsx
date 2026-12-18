/* From 21st.dev: @ncdai/spinning-circular-text. Changed here: sized by its box, and each letter gets the room its width needs. */
import { cn, em } from '@/lib/utils'

/** Words set around a slowly turning ring, with a still centre. Decorative: the parent carries the accessible name. */
export function SpinningCircularText({ text, className, children }: { text: string; className?: string; children?: React.ReactNode }) {
  const chars = [...text]
  return (
    <span aria-hidden="true" className={cn('relative grid place-items-center [container-type:inline-size]', className)}>
      <span className="absolute inset-0 animate-[spin_40s_linear_infinite] text-[13cqw] font-semibold leading-none">
        {chars.map((c, i) => (
          <span key={i} className="absolute left-1/2 top-1/2 whitespace-pre" style={{ transform: `translate(-50%,-50%) rotate(${((em(text.slice(0, i)) + em(c) / 2) / em(text)) * 360}deg) translateY(-44cqw)` }}>
            {c}
          </span>
        ))}
      </span>
      {children}
    </span>
  )
}
