export const ROUTES = {
  home: '/',
  walks: '/walks/',
  tours: '/tours/',
  walkDetail: '/walks/flower-market-walk/',
  tourDetail: '/tours/temples-of-hampi/',
  destinations: '/destinations/',
  destinationHampi: '/destinations/hampi/',
  destinationCoorg: '/destinations/coorg/',
  destinationBengaluru: '/destinations/bengaluru/',
  destinationMysuru: '/destinations/mysuru/',
  ourStory: '/our-story/',
  guides: '/guides/',
  guestStories: '/guest-stories/',
  journal: '/journal/',
  privateTrip: '/private-trip/',
  contact: '/contact/',
  help: '/help/',
  booking: '/booking/',
  manageBooking: '/manage-booking/',
  search: '/search/',
  privacy: '/privacy/',
  terms: '/terms/',
  cancellations: '/cancellations/',
} as const

export interface NavItem {
  label: string
  to: string
  children?: readonly { label: string; to: string; subtitle?: string }[]
}

export const COMPANY = {
  /** Single source of truth: update brandName, tagline, and contact info here. */
  brandName: 'Karnataka',
  legalName: 'Jetberry Tours',
  tagline: 'WALKS & TOURS',
  heroEyebrow: 'Karnataka　 /　 The living atlas',
  description:
    'From the temples of Hampi to the markets of Bengaluru. Choose a local walk or a guided tour.',
  contact: {
    email: 'hello@jetberrytours.com',
    phone: '+91 80 0000 0000',
    whatsappUrl: 'https://wa.me/918000000000',
    city: 'Bengaluru, Karnataka, India',
  },
  nav: [
    { label: 'Walks', to: ROUTES.walks },
    { label: 'Tours', to: ROUTES.tours },
    {
      label: 'Destinations',
      to: ROUTES.destinations,
      children: [
        { label: 'Hampi', to: ROUTES.destinationHampi, subtitle: 'Heritage' },
        { label: 'Coorg', to: ROUTES.destinationCoorg, subtitle: 'Highlands' },
        { label: 'Bengaluru', to: ROUTES.destinationBengaluru, subtitle: 'City life' },
        { label: 'Mysuru', to: ROUTES.destinationMysuru, subtitle: 'Royal history' },
        { label: 'All destinations', to: ROUTES.destinations, subtitle: 'Overview' },
      ],
    },
    { label: 'Our story', to: ROUTES.ourStory },
    { label: 'Journal', to: ROUTES.journal },
    { label: 'Contact', to: ROUTES.contact },
  ] satisfies readonly NavItem[],
  footerLinks: [
    { label: 'Meet our guides', to: ROUTES.guides },
    { label: 'Reviews', to: ROUTES.guestStories },
    { label: 'FAQs', to: ROUTES.help },
    { label: 'Manage booking', to: ROUTES.manageBooking },
  ] as const,
  legalLinks: [
    { label: 'Privacy', to: ROUTES.privacy },
    { label: 'Terms', to: ROUTES.terms },
    { label: 'Cancellations', to: ROUTES.cancellations },
  ] as const,
} as const
