import { offices, towns } from '@/content'
import { Img, Label, RingLink } from './bits'
import { Mark } from './Mark'
import { HorizontalScrollGallery } from './ui/horizontal-scroll-gallery'
import { Turn } from './ui/splitting-text'

/** Ivory. Scrolls sideways on wide screens and straight down on phones. */
export function Company() {
  return (
    <section data-tone="dark" className="relative bg-ivory">
      <HorizontalScrollGallery width="332vw" className="relative overflow-clip">
        <Img src="branch" w={1200} h={1214} className="pointer-events-none absolute -left-50 -top-90 w-330 lg:left-200 lg:-top-300 lg:w-560" />

        <div className="relative flex flex-col items-center px-20 pt-320 text-center lg:absolute lg:inset-y-0 lg:left-0 lg:w-screen lg:pt-[39svh]">
          <Label>The company</Label>
          <h2 data-in="" className="rise fs-30 lg:fs-44 mt-20 max-w-350 !leading-[1.12] lg:max-w-860">
            Aggarwal Properties deals in plots, shops, homes and industrial property in and around Bhiwadi
          </h2>
          <p data-in="" className="rise mt-50 max-w-[19rem] lg:absolute lg:bottom-[12svh] lg:mt-0">
            The company is a part of Sada Shiv Homes (Pvt. Ltd.). Its main office is at RIICO Chowk, Bhiwadi.
          </p>
          <Mark className="mt-40 w-46 lg:absolute lg:bottom-[4.5svh] lg:mt-0" />
        </div>

        <Img src="raceme" w={820} h={1251} className="pointer-events-none absolute left-[105vw] top-0 hidden w-250 lg:block" />
        <div className="relative z-1 mt-120 px-20 lg:static lg:mt-0 lg:p-0">
          <p className="display fs-22 lg:fs-30 lg:absolute lg:left-[110vw] lg:top-[calc(22svh+var(--u)*224)]">Rajasthan</p>
          <h3 className="fs-64 lg:fs-118 mt-14 lg:z-1 lg:absolute lg:left-[120vw] lg:top-[22svh] lg:mt-0">
            <Turn className="!block pl-40 lg:pl-130">Bhiwadi</Turn>
            <Turn className="!block pl-72 lg:pl-66">Tapukara</Turn>
            <Turn className="!block lg:pl-0">Chopanki</Turn>
          </h3>
        </div>
        <div data-tone="light" className="relative ml-auto mt-30 w-270 lg:absolute lg:left-[158vw] lg:top-[5svh] lg:m-0 lg:h-[90svh] lg:w-[37vw]">
          <Img src="road-crew" w={1200} h={1554} alt="A road crew and roller laying an internal road at sunset" className="wipe-in h-340 w-full object-cover object-[62%_50%] lg:h-full" />
        </div>

        <div className="relative ml-100 mr-20 mt-36 lg:absolute lg:bottom-[5svh] lg:left-[197vw] lg:m-0 lg:w-[25vw]">
          <h3 className="fs-26 lg:fs-34">An office in each town</h3>
          <ul className="mt-18 space-y-8">
            {offices.map((o) => (
              <li key={o.town}>
                <address className="not-italic">{o.lines.join(', ')}</address>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mt-44 pl-100 lg:absolute lg:left-[211vw] lg:top-[33svh] lg:m-0 lg:p-0">
          <RingLink href="https://www.google.com/maps/search/?api=1&query=RIICO%20Chowk%20Bhiwadi">
            Directions to
            <br />
            RIICO Chowk
          </RingLink>
        </div>

        <Img src="bough" w={1100} h={546} className="pointer-events-none absolute -right-30 top-190 hidden w-420 -scale-x-100 lg:block" />
        <h3 className="fs-48 lg:fs-92 relative mt-120 text-center lg:absolute lg:left-[246vw] lg:top-[21svh] lg:m-0 lg:w-[66vw]">
          <Turn>We work across</Turn>
          <br />
          <Turn from={6}>eight areas</Turn>
        </h3>
        <Route />
      </HorizontalScrollGallery>
    </section>
  )
}

/** Towns from west to east. The line rises towards the north, so each dot sits where the map puts it, roughly. */
function Route() {
  const at = towns.map((t, i) => [56 + i * 130, 176 - t.north * 118] as const)
  // a smooth pen line through every dot
  const line = at.reduce((d, [x, y], i) => {
    if (!i) return `M${x - 46} ${y + 14}Q${x - 20} ${y + 8} ${x} ${y}`
    const [px, py] = at[i - 1]
    const before = at[i - 2] ?? at[0]
    const after = at[i + 1] ?? [x + 60, y]
    const k = 0.2
    return `${d}C${px + (x - before[0]) * k} ${py + (y - before[1]) * k} ${x - (after[0] - px) * k} ${y - (after[1] - py) * k} ${x} ${y}`
  }, '')
  return (
    <div data-p="" className="relative mt-60 overflow-x-clip pb-60 lg:absolute lg:bottom-[13svh] lg:left-[244vw] lg:m-0 lg:overflow-visible lg:p-0">
      <div data-in="" className="route relative w-920 lg:w-[70vw]">
        <svg viewBox="0 0 1040 200" aria-hidden="true" className="block w-full overflow-visible">
          <path className="draw" d={line} pathLength={1} stroke="currentColor" strokeWidth="2" />
        </svg>
        <ul>
          {towns.map((t, i) => (
            <li key={t.name} data-in="" className="rise absolute -translate-x-1/2 pb-[1.15rem] text-center leading-tight" style={{ left: `${at[i][0] / 10.4}%`, bottom: `${100 - at[i][1] / 2}%` }}>
              <span className="label block">{t.name}</span>
              {t.note && <span className="block whitespace-nowrap text-[0.875rem]">{t.note}</span>}
              <i className="absolute -bottom-4 left-1/2 size-8 -translate-x-1/2 rounded-full bg-ink" />
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-20 px-20 text-[0.875rem] lg:px-0">West to east, not to scale. Higher dots are further north.</p>
    </div>
  )
}
