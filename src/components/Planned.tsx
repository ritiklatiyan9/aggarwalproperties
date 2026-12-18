import { hello, planned, wa } from '@/content'
import { Img } from './bits'

/**
 * Parallax header in the manner of Osmo's layered scroll: sky, title and gate drift down at 70%, 40% and 10%
 * as the section leaves the screen, so the title sinks behind the gate. Effects writes --p on [data-p="exit"];
 * the rest is CSS (see "7. planned amenities").
 */
export function Planned() {
  return (
    <section id="planned-amenities" data-tone="light" aria-labelledby="amenities-heading" className="amenities relative bg-ink text-ivory">
      <div className="amenities-header">
        <div className="amenities-visuals">
          <div data-p="exit" className="amenities-layers">
            <div data-layer="sky">
              <Img src="amenities-sky" w={1672} h={941} className="amenities-sky" />
            </div>
            <div data-layer="title" className="amenities-title-layer">
              <h2 id="amenities-heading" className="amenities-title">
                Planned for <span>our sites</span>
              </h2>
            </div>
            <div data-layer="front">
              <Img src="amenities-gate-front" w={1672} h={941} alt="Planned Sada Shiv Homes entrance gate illuminated at dusk" className="amenities-front" />
            </div>
          </div>
          <div aria-hidden="true" className="amenities-fade" />
        </div>
      </div>

      <div className="amenities-content">
        <p data-in="" className="rise amenities-lead">What the site plans for Chopanki and Jhiwana include</p>
        <ul className="amenities-grid">
          {planned.map(({ name, body }, i) => (
            <li key={name} data-in="" className="rise amenities-item" style={{ transitionDelay: `${i * 60}ms` }}>
              <span className="amenities-num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="amenities-name">{name}</h3>
              <p className="amenities-body">{body}</p>
            </li>
          ))}
          <li data-in="" className="rise" style={{ transitionDelay: `${planned.length * 60}ms` }}>
            <a href={wa(`${hello} Please tell me more about the Chopanki and Jhiwana sites.`)} target="_blank" rel="noreferrer" className="amenities-ask">
              <span>Ask about both sites</span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
