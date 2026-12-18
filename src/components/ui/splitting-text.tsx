/* From 21st.dev: @cnippet-dev/splitting-text. Changed here: the stagger runs in CSS (.turn in globals.css), so it
   needs no animation library and no client JavaScript, and each letter turns on its left edge. */
import { Fragment } from 'react'
import { cn } from '@/lib/utils'

/** A heading whose letters swing in one after another. When the text changes, only the letters that differ swing again.
    Screen readers get the plain text. */
export function Turn({ children, from = 0, className, style }: { children: string; from?: number; className?: string; style?: React.CSSProperties }) {
  let n = from
  return (
    <span data-in="" className={cn('turn', className)} style={style}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(' ').map((word, k) => (
          <Fragment key={k}>
            {k > 0 && ' '}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((c) => (
                <i key={n + c} style={{ '--i': n++ } as React.CSSProperties}>
                  {c}
                </i>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  )
}
