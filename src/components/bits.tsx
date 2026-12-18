/* Small pieces every section is built from. */
import { cn, em } from '@/lib/utils'
import { Mark } from './Mark'

type Div = { className?: string; children?: React.ReactNode }

type ImageProps = {
  src: string
  w: number
  h: number
  alt?: string
  className?: string
  eager?: boolean
  srcSet?: string
  sizes?: string
}

export const Img = ({ src, w, h, alt = '', className, eager, srcSet, sizes }: ImageProps) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src={`/media/${src}.webp`}
    srcSet={srcSet}
    sizes={sizes}
    width={w}
    height={h}
    alt={alt}
    loading={eager ? 'eager' : 'lazy'}
    fetchPriority={eager ? 'high' : undefined}
    decoding="async"
    className={className}
  />
)

export const Label = ({ className, children }: Div) => (
  <p data-in="" className={cn('label rise text-balance', className)}>
    {children}
  </p>
)

export const Line = ({ className }: Div) => <span data-in="" aria-hidden="true" className={cn('vline block', className)} />

/** The AP mark between two place names. */
export const Emblem = ({ left, right, className }: Div & { left: string; right: string }) => (
  <div data-in="" className={cn('rise label grid grid-cols-[1fr_auto_1fr] items-center gap-18 lg:gap-26', className)}>
    <span className="text-right">{left}</span>
    <Mark className="w-44 lg:w-50" />
    <span>{right}</span>
  </div>
)

/** A round, thin-line link. The two arcs close into a full ring on hover. */
export const RING = (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="49.5" />
    <circle cx="50" cy="50" r="49.5" pathLength={100} />
  </svg>
)
export const RingLink = ({ href, className, children }: Div & { href: string }) => (
  <a href={href} className={cn('ring', className)} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
    {RING}
    <span className="label">{children}</span>
  </a>
)

/** Words on a half circle, which spread apart as the circle rises (--p). */
export function ArcText({ children, id }: { children: string; id: string }) {
  // --a: the word's middle if there were no gaps, in em from the centre. --k: how many gaps it stands from the centre.
  const all = children.split(' ')
  const words = all.map((w, k) => ({ w, k: k - (all.length - 1) / 2, at: em(all.slice(0, k).join('')) + em(w) / 2 - em(all.join('')) / 2 }))
  return (
    <>
      <span className="sr-only">{children}</span>
      <svg viewBox="0 0 1440 720" aria-hidden="true" className="arc-text block w-full overflow-visible">
        <path id={id} d="M100 720A620 620 0 0 1 1340 720" fill="none" />
        {words.map(({ w, k, at }) => (
          <text key={k} style={{ '--a': at.toFixed(3), '--k': k } as React.CSSProperties}>
            <textPath href={`#${id}`} startOffset="50%">
              {w}
            </textPath>
          </text>
        ))}
      </svg>
    </>
  )
}
