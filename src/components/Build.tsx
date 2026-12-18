import { stages } from '@/content'
import { Img, RingLink } from './bits'
import { Clip } from './Clip'
import { Slider } from './Slider'

/** Open plot to finished home, then two halves of one street closing up. */
export function Build() {
  return (
    <section data-tone="dark" className="relative overflow-x-clip bg-ivory">
      <div className="lg:relative lg:h-880">
        <div data-tone="light" className="relative mr-20 h-490 bg-ink lg:absolute lg:left-0 lg:top-90 lg:mr-0 lg:h-740 lg:w-575">
          <div data-p="" className="absolute left-76 top-100 lg:left-122 lg:top-160">
            <div data-in="" className="wipe h-290 w-218 overflow-hidden lg:h-440 lg:w-330">
              <Clip src="digger" label="Video of a digger spreading stone at the site" className="size-full object-cover" />
            </div>
          </div>
          <Img src="bough" w={1100} h={546} className="pointer-events-none absolute -left-30 -top-40 w-280 lg:-left-60 lg:-top-70 lg:w-520" />
        </div>
        <div className="mt-70 lg:absolute lg:right-0 lg:top-0 lg:mt-0 lg:w-712">
          <div data-in="" data-tone="light" className="wipe relative ml-112 lg:ml-136">
            <Img src="b-house-v2" w={1774} h={887} alt="Finished two-storey house with a gate" className="h-210 w-full object-cover lg:h-432" />
            <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-l from-black/60 to-transparent lg:block" />
          </div>
          <p data-in="" className="display say rise mt-26 pl-112 pr-20 lg:mt-34 lg:pl-136 lg:pr-104">See how an open plot becomes a home, from the foundations to the finishing touches.</p>
          <div className="mt-34 flex pl-112 lg:mt-40 lg:justify-end lg:pl-136 lg:pr-104">
            <RingLink href="#enquire">
              Ask about
              <br />a plot
            </RingLink>
          </div>
        </div>
      </div>

      <div className="mt-90 pl-20 lg:mt-60 lg:pl-320">
        <Slider
          label="Six stages of building a home"
          controls="!justify-start pl-0 lg:-ml-16"
          slides={stages.map((s, i) => (
            <figure key={s.img} data-tone="light" className="relative">
              <Img src={s.img} w={1774} h={887} alt="" className="h-300 w-full object-cover lg:h-600" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-18 pb-16 pt-70 text-white lg:px-34 lg:pb-26">
                <span lang="hi" className="fs-21 lg:fs-30 block">
                  {s.hi}
                </span>
                <span className="label">
                  {i + 1}. {s.en}
                </span>
              </figcaption>
            </figure>
          ))}
        />
      </div>

      <Street />
    </section>
  )
}

function Street() {
  return (
    <div data-p="pin" className="relative mt-60 h-[360svh] lg:mt-0">
      <div className="sticky top-0 h-lvh overflow-clip">
        <Img src="bough" w={1100} h={546} className="street-flower pointer-events-none absolute -left-60 bottom-[4svh] w-330 lg:-left-70 lg:w-560" />
        <div className="halves absolute inset-0" role="img" aria-label="Street lined with two-storey houses">
          {['inset(0 49.9% 0 0)', 'inset(0 0 0 50%)'].map((clipPath) => (
            <div key={clipPath} data-tone="light" className="absolute inset-0" style={{ clipPath }}>
              <Img src="street-v2" w={1903} h={826} className="size-full object-cover object-[38%_50%]" />
            </div>
          ))}
        </div>
        <div className="street-shade absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-[#1d3f78]/35" />
        <h2 className="street-word absolute inset-x-0 top-[17svh] text-center text-white lg:top-[18svh]">
          {[...'Neighbourhood'].map((c, i) => (
            <i key={i} aria-hidden="true" style={{ '--i': i } as React.CSSProperties}>
              {c}
            </i>
          ))}
          <span className="sr-only">Neighbourhood</span>
        </h2>
        <div className="street-say absolute inset-x-20 bottom-60 text-white lg:bottom-70 lg:left-180 lg:right-auto">
          <p lang="hi" className="fs-29 lg:fs-44">
            बेहतर लोकेशन, बेहतर जीवन
          </p>
        </div>
      </div>
    </div>
  )
}
