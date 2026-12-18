import { services } from '@/content'
import { EnquireLink } from './EnquireLink'
import { Img, Label, Line } from './bits'
import { Turn } from './ui/splitting-text'

export function Services() {
  return (
    <section id="services" data-tone="dark" className="relative overflow-clip bg-ivory px-20 pb-130 pt-80 text-center lg:pb-190 lg:pt-80">
      <Img src="bough" w={1100} h={546} className="pointer-events-none absolute -right-100 top-76 w-230 -scale-x-100 lg:-right-60 lg:top-180 lg:w-500" />
      <div className="relative flex flex-col items-center">
        <Label>What we deal in</Label>
        <Line className="mt-30 h-120 lg:mt-44 lg:h-188" />
        <h2 className="sr-only">Services</h2>
        <div className="mt-44 w-full max-w-[38rem] lg:mt-60">
          {services.map((s) => (
            <details key={s.id} name="services" className="service">
              <summary className="flex cursor-pointer list-none justify-center py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="fs-46 lg:fs-70 relative">
                  <Turn>{s.title}</Turn>
                  <span aria-hidden="true" className="plus absolute -right-22 top-0 lg:-right-30 lg:top-4" />
                </h3>
              </summary>
              <div className="flex flex-col items-center gap-18 pb-34 pt-14">
                <p className="max-w-[24rem]">{s.body}</p>
                <EnquireLink type={s.id}>Enquire about {s.title.toLowerCase()}</EnquireLink>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
