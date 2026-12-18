import { harshit, hello, wa } from '@/content'
import { Img, Label, RingLink } from './bits'
import { Turn } from './ui/splitting-text'

/** Harshit's own photo, full screen, with the name between the skyline and the portrait. It narrows into the footer. */
export function Person() {
  return (
    <section className="relative bg-ink text-white">
      <div data-p="pin" className="h-[170svh]">
        <div data-tone="light" className="shrink sticky top-0 h-lvh min-h-560 overflow-clip">
          <Img src="evening" w={1600} h={797} className="absolute inset-0 size-full object-cover object-[0%_40%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#5b3a2a]/45 via-transparent to-transparent" />
          {/* upright screens hang the name just above the hair, wide ones set it beside the face */}
          <div className="absolute inset-x-0 bottom-[calc(max(62svh,100vw)*0.92+var(--u)*10)] text-center wide:static">
            <Label className="mx-auto mb-20 max-w-[27rem] px-20 wide:absolute wide:inset-x-0 wide:left-[38vw] wide:top-60 lg:left-0">Tell Harshit the purpose, the size, the budget and the timing. That is enough to start.</Label>
            <h2 className="fs-90 !leading-[0.96] sm:fs-68 wide:fs-130 wide:absolute wide:left-[38vw] wide:right-0 wide:top-124 lg:fs-192 lg:top-[17svh]">
              <Turn>Harshit</Turn> <br className="sm:hidden wide:inline" />
              <Turn from={4}>Goyal</Turn>
            </h2>
          </div>
          <Img src="harshit" w={1254} h={1250} alt="Harshit Goyal" className="absolute bottom-0 left-1/2 h-[max(62svh,100vw)] w-auto -translate-x-[47%] wide:left-0 wide:h-[96%] wide:translate-x-0" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/85 to-transparent" />
          <p className="display fs-22 lg:fs-30 absolute inset-x-0 bottom-34 text-center wide:bottom-auto wide:left-[38vw] wide:top-400 lg:top-[calc(17svh+var(--u)*440)]">{harshit.role}</p>
          <RingLink href={wa(hello)} className="!absolute bottom-60 right-104 !hidden lg:!inline-grid">
            Message
            <br />
            Harshit
          </RingLink>
        </div>
      </div>
    </section>
  )
}
