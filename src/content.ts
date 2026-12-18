/* Every word, number and contact detail on the site that a person might want to change. */

export const company = {
  name: 'Aggarwal Properties',
  parent: 'Sada Shiv Homes',
  parentLegal: 'Sada Shiv Homes Pvt. Ltd.',
  tagline: 'Your property, our priority',
  email: 'aggprop.21@gmail.com',
  /** Public site address for builds outside Vercel. */
  url: '',
}

export const socialShareImage = {
  url: '/media/og.jpg',
  width: 1200,
  height: 630,
  alt: 'Modern villa with a lawn, featured by Aggarwal Properties in Bhiwadi, Rajasthan',
}

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
/** The live address: `company.url`, else Vercel's production domain. While it is empty every page carries noindex, so a build without it can't put localhost links into search results. */
export const siteUrl = (company.url || (vercelHost ? `https://${vercelHost}` : '')).replace(/\/$/, '')
export const siteOrigin = siteUrl || 'http://localhost:3000'

/** RERA details for the plotted schemes. They appear under the gate and in the footer as soon as `number` is filled in. */
export const rera = {
  number: '',
  authority: 'https://rera.rajasthan.gov.in',
}

export const harshit = { name: 'Harshit Goyal', role: 'Sales Manager', phone: '7410900600', email: 'harshitgoyaltpk@gmail.com' }
export const deepak = { name: 'Deepak Goyal', role: 'Director', phone: '9610088888' }

export const tel = (n: string) => `tel:+91${n}`
export const pretty = (n: string) => `${n.slice(0, 5)} ${n.slice(5)}`
export const wa = (text: string, n = harshit.phone) => `https://wa.me/91${n}?text=${encodeURIComponent(text)}`
export const hello = 'Hello Harshit, I found you through the Aggarwal Properties website.'

export const offices = [
  { town: 'Bhiwadi', lines: ['F-3, First Floor, near SBI Bank', 'RIICO Chowk, Bhiwadi 301019'] },
  { town: 'Chopanki', lines: ['Chopanki Industrial Area'] },
  { town: 'Tapukara', lines: ['Gopali Chowk, Tapukara'] },
]

export const aboutUs = { href: '/about-us/', label: 'About Us' }
export const contactUs = { href: '/contact-us/', label: 'Contact Us' }
export const directorVision = { href: '/director-vision/', label: 'Director Vision' }

export const visionDrafts = [
  {
    id: 'deepak-vision',
    person: deepak,
    portrait: { src: 'deepak', w: 560, h: 561 },
    statement: 'A family choosing where to build and a business choosing where to operate will look at the same area differently. I want Aggarwal Properties to bring that understanding to property searches in and around Bhiwadi, from residential plots to shops and industrial premises. Our role is to listen first and help clients weigh the location, access and property details before they decide.',
  },
  {
    id: 'harshit-vision',
    person: harshit,
    portrait: { src: 'harshit-portrait', w: 1254, h: 1254 },
    statement: 'I want a site visit to start with the right questions. Tell me how you’ll use the property, how much space you need and what you’d like to spend. We can review the residential plots and main-road shops on the Chopanki plan, or compare the 100 and 150 gaj plot sizes at Jhiwana. From there, we can discuss current availability and arrange a visit.',
  },
]

export const nav = [
  { href: '#chopanki', label: 'Chopanki' },
  { href: '#jhiwana', label: 'Jhiwana' },
  { href: '#services', label: 'Services' },
  aboutUs,
  directorVision,
]

/** Chopanki site gallery, in slider order. */
export const sitePhotos = [
  { img: 's-tracks', w: 1100, h: 722, alt: 'Tyre tracks across freshly levelled red soil, running towards houses under construction' },
  { img: 's-road', w: 1100, h: 619, alt: 'An internal road laid in white stone, running to the horizon' },
  { img: 's-diggers', w: 1100, h: 807, alt: 'Two backhoe loaders working at the far end of the site' },
  { img: 's-hut', w: 1100, h: 722, alt: 'The green site hut beside the new stone road, under a blue sky' },
  { img: 's-field', w: 1100, h: 722, alt: 'Levelled soil edge to edge, with trees along the boundary wall' },
]

/** Towns on the route line, west to east. `north` is how far up the map each one sits, 0 to 1. */
export const towns = [
  { name: 'Ghiloth', north: 0 },
  { name: 'Khushkhera', north: 0.27 },
  { name: 'Salarpur', north: 0.51 },
  { name: 'Tapukara', north: 0.2, note: 'Office' },
  { name: 'Bhiwadi', north: 1, note: 'Main office' },
  { name: 'Jhiwana', north: 0.51, note: 'New launch' },
  { name: 'Kehrani', north: 0.77 },
  { name: 'Chopanki', north: 0.41, note: 'Office and site' },
]

/** Planned features in the Jhiwana overview. */
export const jhiwana = [
  { label: 'Entrance', feature: 'Gated entry', gaj: 100, ft: '900', img: 'jhiwana', w: 1100, h: 1816, alt: 'Proposed Jhiwana entrance with the Aggarwal Properties name on the wall' },
  { label: 'Roads', feature: 'Street lighting', gaj: 150, ft: '1,350', img: 'road-crew', w: 1200, h: 1554, alt: 'A road crew and roller laying an internal road at sunset' },
]

/** What the two schemes promise, with the sentence shown for each. */
export const planned = [
  { name: 'Gated community', body: 'Chopanki and Jhiwana are both planned as gated communities' },
  { name: 'Internal roads', body: 'The Chopanki plan shows roads connecting the residential plots to the main road' },
  { name: 'Street lighting', body: 'Street lights are planned at both sites' },
  { name: 'Parks', body: 'Chopanki has parks and green areas in its plan, and Jhiwana has landscaped parks' },
  { name: 'Water supply', body: 'A water supply is planned at both sites' },
  { name: 'Drainage', body: 'The Chopanki plan includes proper drainage' },
  { name: 'Electricity', body: 'The Jhiwana plan includes an electricity supply' },
]

export const stages = [
  { img: 'b-dig-v2', hi: 'साइट की तैयारी और खुदाई', en: 'Site preparation and digging' },
  { img: 'b-found-v2', hi: 'मजबूत नींव', en: 'Foundation' },
  { img: 'b-walls-v2', hi: 'दीवारों का निर्माण', en: 'Walls' },
  { img: 'b-slab-v2', hi: 'छत की ढलाई', en: 'Roof slab' },
  { img: 'b-plaster-v2', hi: 'प्लास्टर और फिनिशिंग का काम', en: 'Plaster and finishing' },
  { img: 'b-house-v2', hi: 'आपके सपनों का घर तैयार', en: 'Your home is ready' },
]

export const services = [
  { id: 'Industrial', title: 'Industrial', body: 'Plots, factories, warehouses and sheds, for sale or on rent.' },
  { id: 'Commercial', title: 'Commercial', body: 'Shops and business premises, matched to your location and the way you operate.' },
  { id: 'Residential', title: 'Residential', body: 'Flats and houses to buy, sell or rent.' },
  { id: 'Plot or land', title: 'Plots & land', body: 'Residential plots and plotting projects, for building a home or as an investment.' },
]

export const beforeYouBuy = 'Verify the title, approvals, plot dimensions, price and availability before you make a purchase decision.'
