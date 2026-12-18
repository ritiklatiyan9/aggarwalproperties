import { ArrowUpRight } from 'lucide-react'
import { aboutUs, company, contactUs, harshit, hello, nav, pretty, tel, wa } from '@/content'
import { Mark } from './Mark'
import { Modal } from './Modal'

const skipLinks = { home: '#enquire', 'about-us': '#about-content', 'contact-us': '#contact-content', 'director-vision': '#vision-content' }

export function Header({ page }: { page: keyof typeof skipLinks }) {
  const onHome = page === 'home'
  const onContact = page === 'contact-us'
  const homePrefix = onHome ? '' : '/'
  const homeHref = `${homePrefix}#top`
  const links = nav.map(({ href, label }) => ({
    href: href.startsWith('#') ? `${homePrefix}${href}` : href,
    label,
    current: href === `/${page}/` ? ('page' as const) : undefined,
  }))
  const contact = { ...contactUs, current: onContact ? ('page' as const) : undefined }
  const menuLinks = [{ href: homeHref, label: 'Home', current: onHome ? ('page' as const) : undefined }, ...links, contact]

  return (
    <header className={onHome ? 'home-header' : undefined}>
      <a href={skipLinks[page]} className="label fixed left-4 top-4 z-60 -translate-y-100 bg-gold px-16 py-12 text-ink focus:translate-y-0">
        {onHome ? 'Skip to contact' : 'Skip to content'}
      </a>

      <div className="site-topbar" data-paper-header="" data-hero-visible={onHome ? '' : undefined}>
        <div className="site-header-inner">
          <a href={homeHref} aria-label={`${company.name} home`} className="site-brand">
            <Mark className="site-brand-mark" />
            <span>{company.name}</span>
          </a>

          <nav aria-label="Primary" className="site-navigation">
            {links.map(({ href, label, current }) => (
              <a key={href} href={href} aria-current={current} data-company-links={href === aboutUs.href ? '' : undefined}>
                {label}
              </a>
            ))}
          </nav>

          <div className="site-header-actions">
            <a href={contact.href} aria-current={contact.current} className="site-contact-link">
              {contact.label} <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <Modal
              trigger={<><span aria-hidden="true" className="site-menu-icon" />Menu</>}
              label="Site menu"
              buttonClass="site-menu-button"
              className="site-menu site-menu-paper"
            >
              <h2 className="site-menu-heading">Menu</h2>
              <nav aria-label="Site menu links" className="site-menu-links">
                {menuLinks.map(({ href, label, current }) => (
                  <a key={href} href={href} aria-current={current}>
                    {label} <span aria-hidden="true">→</span>
                  </a>
                ))}
              </nav>
              <div className="site-menu-contact">
                <a href={tel(harshit.phone)}>Call {pretty(harshit.phone)}</a>
                <a href={wa(hello)} target="_blank" rel="noreferrer">WhatsApp Harshit</a>
              </div>
            </Modal>
          </div>
        </div>
      </div>

      {onHome && (
        <div aria-hidden="true" className="site-scroll-rail pointer-events-none fixed left-104 top-0 z-40 hidden h-svh lg:block">
          <div data-rail="" data-head="" className="absolute top-[36%] h-[29%]">
            <span className="absolute left-0 top-0 h-full w-px origin-top bg-current" style={{ transform: 'scaleY(calc(var(--s, 0) * 0.9))' }} />
            <span className="absolute left-0 top-0 h-full w-px origin-bottom bg-current opacity-35" style={{ transform: 'scaleY(calc((1 - var(--s, 0)) * 0.9))' }} />
            <b className="label absolute left-0 -translate-x-1/2 -translate-y-1/2 tabular-nums" style={{ top: 'calc(5% + var(--s, 0) * 90%)' }}>
              00
            </b>
          </div>
          <div data-head="" className="absolute bottom-32 h-90">
            <span className="label absolute bottom-42 left-0 origin-bottom-left translate-x-[0.65em] -rotate-90 whitespace-nowrap">Scroll</span>
            <span className="absolute bottom-0 left-0 h-30 w-px bg-current after:absolute after:-left-2 after:bottom-0 after:size-5 after:rotate-45 after:border-b after:border-r after:border-current" />
          </div>
        </div>
      )}
    </header>
  )
}
