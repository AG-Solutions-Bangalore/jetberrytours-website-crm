import { ROUTES } from '../../../constants/company'
import type {
  DestinationDoorItem,
  ExperienceCardItem,
  FaqItem,
  FinderOptions,
} from '../types/home.types'

export const HERO_MEDIA = {
  image: '/images_1.jpg',
  alt: 'Miniature floating island depicting the Hampi stone chariot, temple tower, palm trees, and waterfalls',
  orbitCurrent: '01',
  orbitTotal: '03',
  orbitPlace: 'HAMPI',
  orbitTo: ROUTES.walks,
} as const

export const FINDER_OPTIONS: FinderOptions = {
  experience: ['Walks & tours', 'Guided walks', 'Guided tours', 'Private trips'],
  where: ['All of Karnataka', 'Bengaluru', 'Hampi', 'Coorg', 'Mysuru'],
  when: ['This weekend', 'Next week', 'This month', 'Flexible dates'],
  guests: ['1 traveller', '2 travellers', '4 travellers', 'Private group (6+)'],
}

export const INITIAL_DEPARTURES: readonly ExperienceCardItem[] = [
  {
    id: 'flower-market-walk',
    city: 'Bengaluru',
    category: 'Walk',
    title: 'Flower market walk',
    meta: '2 hours　 ·　 Easy　 ·　 7 am',
    image: '/images_2.jpg',
    quadrant: 'tr',
    alt: 'Colorful baskets of marigolds, jasmine, and roses at Bengaluru flower market',
    to: ROUTES.walkDetail,
  },
  {
    id: 'temples-of-hampi',
    city: 'Hampi',
    category: 'Tour',
    title: 'Temples of Hampi',
    meta: '2 days　 ·　 From Bengaluru',
    image: '/images_2.jpg',
    quadrant: 'tl',
    alt: 'Stone chariot temple monument in Hampi under golden morning sky',
    to: ROUTES.tourDetail,
  },
  {
    id: 'coffee-estate-walk',
    city: 'Coorg',
    category: 'Walk',
    title: 'Coffee estate walk',
    meta: '2 hours　 ·　 Easy　 ·　 9 am',
    image: '/images_2.jpg',
    quadrant: 'bl',
    alt: 'Ripe red coffee cherries growing along misty estate hills in Coorg',
    to: ROUTES.walks,
  },
]

export const LOCAL_VOICE = {
  eyebrow: 'Local voices',
  titleLine: 'An early start',
  titleAccent: 'with Meera.',
  copy: 'At seven, the market is already alive. Follow Meera past baskets of marigolds to the women who thread fresh jasmine by hand.',
  ctaLabel: 'Meet our guides',
  ctaTo: ROUTES.guides,
  image: '/images_3.jpg',
  quadrant: 'tr' as const,
  alt: 'Local guide Meera smiling and pointing out flower baskets to travellers at the morning market',
}

export const MARQUEE_PLACES = ['Bengaluru', 'Hampi', 'Mysuru', 'Coorg'] as const

export const DESTINATION_DOORS: readonly DestinationDoorItem[] = [
  {
    id: 'hampi',
    index: '01',
    category: 'Heritage',
    name: 'Hampi',
    image: '/images_2.jpg',
    quadrant: 'tl',
    alt: 'Carved stone chariot and boulder hills of Hampi at sunrise',
    to: ROUTES.destinationHampi,
  },
  {
    id: 'coorg',
    index: '02',
    category: 'Highlands',
    name: 'Coorg',
    image: '/images_4.jpg',
    quadrant: 'tr',
    alt: 'Two hikers walking a misty green ridge in the highlands of Coorg',
    to: ROUTES.destinationCoorg,
  },
  {
    id: 'bengaluru',
    index: '03',
    category: 'City life',
    name: 'Bengaluru',
    image: '/images_2.jpg',
    quadrant: 'tr',
    alt: 'Morning flower stalls filled with marigolds and garlands in Bengaluru',
    to: ROUTES.destinationBengaluru,
  },
  {
    id: 'mysuru',
    index: '04',
    category: 'Royal history',
    name: 'Mysuru',
    image: '/images_4.jpg',
    quadrant: 'br',
    alt: 'Ornate painted emerald and gold arches inside Mysuru Palace hall',
    to: ROUTES.destinationMysuru,
  },
]

export const HOME_FAQS: readonly FaqItem[] = [
  {
    id: 'private-group',
    question: 'Can I book for a private group?',
    answer: 'Send a private trip request with your group size and preferred date.',
  },
  {
    id: 'meet-guide',
    question: 'Where will I meet my guide?',
    answer: 'Your confirmation includes the meeting point and arrival time.',
  },
  {
    id: 'change-date',
    question: 'Can I change my travel date?',
    answer: 'Open Manage booking and select a change request.',
  },
  {
    id: 'languages',
    question: 'Which languages are available?',
    answer: 'The sample departure offers English and Kannada.',
  },
]
