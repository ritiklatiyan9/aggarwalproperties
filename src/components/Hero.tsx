import { company, jhiwana, rera } from '@/content'
import { ArrivalPalaceScroll } from './ui/arrival-palace-scroll'

const properties = [
  {
    title: 'Chopanki',
    category: 'Plots & shops',
    href: '#chopanki',
    image: '/media/rajasthan-colony-entrance.webp',
    alt: 'Proposed entrance at Chopanki',
    text: 'Residential plots and main-road shops near the Harvest Bread Factory.',
  },
  {
    title: 'Jhiwana',
    category: 'Residential plots',
    href: '#jhiwana',
    image: `/media/${jhiwana[0].img}.webp`,
    alt: jhiwana[0].alt,
    text: 'Land for your home near schools, markets and highway connections.',
  },
  {
    title: 'Property services',
    category: 'Buy, sell or rent',
    href: '#services',
    image: '/media/street-v2.webp',
    alt: 'Residential street lined with two-storey homes',
    text: 'Find homes, shops, warehouses and industrial land around Bhiwadi.',
  },
]

export function Hero() {
  return (
    <ArrivalPalaceScroll
      companyName={company.name}
      registration={rera.number}
      properties={properties}
    />
  )
}
