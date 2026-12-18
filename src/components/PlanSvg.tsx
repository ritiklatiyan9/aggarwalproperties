import { bandOf } from '@/bands'
import plan from '@/data/plan.json'
import { cn } from '@/lib/utils'

const pts = (p: number[][]) => p.map((q) => q.join()).join(' ')
const mid = (p: number[][], i: number) => (Math.min(...p.map((q) => q[i])) + Math.max(...p.map((q) => q[i]))) / 2

/** The site plan in thin lines. Pointing at a plot picks it; the select box beside it does the same for the keyboard. */
export const PlanSvg = ({ selected, band, onPick }: { selected: string; band: number | null; onPick?: (id: string) => void }) => (
  <svg viewBox="-142 -134 276 240" role="img" aria-label="Site plan of the Chopanki scheme: 31 plots on internal roads, with 16 shops along the main road" className="w-full overflow-visible">
    <polygon points={pts(plan.boundary)} fill="none" stroke="currentColor" strokeWidth={1.1} />
    {[...plan.plots, ...plan.shops].map((q) => {
      const yd = 'yd' in q ? (q.yd as number) : 0
      const on = selected === q.id
      const dim = band !== null && (!yd || bandOf(yd) !== band) && !on
      return (
        <g key={q.id} onClick={onPick && (() => onPick(q.id))} className={cn('plan-plot', on && 'on', dim && 'dim', band !== null && !dim && 'lit')}>
          <polygon points={pts(q.p)} />
          <text x={mid(q.p, 0)} y={mid(q.p, 1) + (yd ? 4.1 : 2.6)} fontSize={yd ? 11.5 : 7.4}>
            {q.id.replace('S-', '')}
          </text>
        </g>
      )
    })}
  </svg>
)
