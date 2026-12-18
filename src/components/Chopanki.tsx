import { sitePhotos } from '@/content'
import { ArcText, Emblem, Img, Label, Line, RING } from './bits'
import { Modal } from './Modal'
import { Slider } from './Slider'
import { Turn } from './ui/splitting-text'

const sitesTitle = 'Explore our sites near Bhiwadi'

/** The Chopanki site gallery and video. */
export function Chopanki() {
  return (
    // black and green after defencegarden.com/about: #050705 ground, #76c457 type, ivory reading text
    <section id="chopanki" data-tone="light" className="arc z-1 bg-[#050705] text-[#76c457]">
      <h2 data-p="">
        <span className="chopanki-lead-title block lg:hidden">{sitesTitle}</span>
        <span className="hidden lg:block"><ArcText id="arc-sites">{sitesTitle}</ArcText></span>
      </h2>
      <div className="mt-28 flex flex-col items-center px-20 text-center lg:mt-[-31vw]">
        <Emblem left="Chopanki" right="Jhiwana" />
        <Line className="mt-36 h-130 lg:mt-60 lg:h-188" />
        <Label className="mt-30 lg:mt-44">
          Residential plots
          <br />
          and main-road shops
        </Label>
        <h3 className="fs-78 lg:fs-136 mt-100 lg:mt-120">
          <Turn>Chopanki</Turn>
        </h3>
        <div className="mt-60 w-full max-w-350 lg:mt-74 lg:w-460 lg:max-w-none">
          <Slider
            label="Chopanki site gallery"
            slides={sitePhotos.map((p) => (
              <Img key={p.img} src={p.img} w={p.w} h={p.h} alt={p.alt} className="aspect-[3/2] w-full object-cover" />
            ))}
          />
        </div>
        <p data-in="" className="rise mt-70 max-w-[34rem] text-[#f4f1e9]/85 lg:mt-100">
          Near the Harvest Bread Factory, the shops face the main road and the residential plots sit along the quieter streets behind them.
        </p>
      </div>

      <div data-tone="light" className="relative isolate mt-36 flex min-h-[28rem] items-end overflow-clip sm:min-h-[34rem] lg:mt-44 lg:min-h-[min(55vw,55rem)]">
        <Img src="chopanki-panorama" w={1672} h={941} alt="Graded red soil and tyre tracks leading toward buildings under construction at Chopanki" className="absolute inset-0 -z-20 size-full object-cover object-[44%_50%] lg:object-center" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#050705,transparent_23%,transparent_46%,#09130ef2)]" />
        <div className="mx-auto flex w-full max-w-[90rem] flex-wrap items-end justify-between gap-20 px-[var(--site-gutter)] pb-[clamp(1.75rem,6vw,5rem)] text-white lg:pl-[max(var(--site-gutter),12vw)]">
          <div data-in="" className="rise max-w-[34rem]">
            <p className="label mb-14 text-[#e9d9b8]">Chopanki, Rajasthan</p>
            <p className="display say">The soil is levelled and stone is going down on the internal roads</p>
          </div>
          <Modal
            label="Video from the site"
            buttonClass="ring !w-104 wide:!w-132 lg:!w-188"
            className="m-auto w-[min(92vw,64rem)] max-w-none bg-ink text-white backdrop:bg-ink/85"
            trigger={
              <>
                {RING}
                <span className="label text-left">
                  Play the
                  <br />
                  site video
                </span>
              </>
            }
          >
            <video src="/media/site.mp4" poster="/media/site.webp" controls autoPlay loop muted playsInline className="max-h-[86svh] w-full object-contain" />
          </Modal>
        </div>
      </div>
    </section>
  )
}
