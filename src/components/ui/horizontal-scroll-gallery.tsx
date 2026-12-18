/* From 21st.dev: @pulkitxm/horizontal-scroll-gallery. Changed here: the sideways travel is CSS (.sideways in globals.css)
   fed by the page's one scroll loop, the width is set in CSS, and phones get a normal stacked layout. */
import { cn } from '@/lib/utils'

/** Pins its track and moves it sideways while the page scrolls. `width` is the full length of the track. */
export const HorizontalScrollGallery = ({ width, className, children }: { width: string; className?: string; children: React.ReactNode }) => (
  <div data-p="pin" className="sideways" style={{ '--w': width } as React.CSSProperties}>
    <div className={cn('track', className)}>{children}</div>
  </div>
)
