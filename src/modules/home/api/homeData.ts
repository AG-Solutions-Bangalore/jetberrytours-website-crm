import { ROUTES } from '../../../constants/company'
import type { SpriteQuadrant } from '../../../components/ui/SpriteImage'

export interface HomePhoto {
  src: string
  quadrant: SpriteQuadrant
  alt: string
}

export const HERO_SLIDES = [
  {
    id: 'hampi',
    eyebrow: 'Karnataka　 /　 The living atlas',
    titleLine: 'Karnataka,',
    titleAccent: 'in miniature.',
    description:
      'From the temples of Hampi to the markets of Bengaluru. Choose a local walk or a guided tour.',
    image: '/images_1.jpg',
    alt: 'Miniature floating island depicting the Hampi stone chariot, temple tower, palm trees, and waterfalls',
    place: 'HAMPI',
    index: '01',
  },
  {
    id: 'bengaluru',
    eyebrow: 'The walking collection',
    titleLine: 'Stories',
    titleAccent: 'on foot.',
    description: 'Walk through Bengaluru’s morning markets with the people who know every stall.',
    image: '/hero_walks.png',
    alt: 'Pop-up book illustration of Bengaluru morning flower market filled with marigold and jasmine stalls',
    place: 'BENGALURU',
    index: '02',
  },
  {
    id: 'coorg',
    eyebrow: 'The tour collection',
    titleLine: 'Into the',
    titleAccent: 'highlands.',
    description:
      'Wind through coffee estates and misty mountain roads on a guided escape from Bengaluru.',
    image: '/hero_tours.png',
    alt: 'Off-road jeep winding along green coffee plantation terraces and waterfalls in Coorg',
    place: 'COORG',
    index: '03',
  },
] as const

export const FINDER_OPTIONS = {
  experience: ['Walks & tours', 'Guided walks', 'Guided tours', 'Private trips'],
  where: ['All of Karnataka', 'Bengaluru', 'Hampi', 'Coorg', 'Mysuru'],
  when: ['This weekend', 'Next week', 'This month', 'Flexible dates'],
  guests: ['1 traveller', '2 travellers', '4 travellers', 'Private group (6+)'],
} as const

export const DEPARTURES = [
  {
    id: 'flower-market-walk',
    city: 'Bengaluru',
    category: 'Walk',
    title: 'Flower market walk',
    shortMeta: '2 hours　 ·　 Easy　 ·　 7 am',
    to: ROUTES.walkDetail,
    photo: {
      src: '/images_2.jpg',
      quadrant: 'tr' as const,
      alt: 'Colorful baskets of marigolds, jasmine, and roses at Bengaluru flower market',
    },
  },
  {
    id: 'temples-of-hampi',
    city: 'Hampi',
    category: 'Tour',
    title: 'Temples of Hampi',
    shortMeta: '2 days　 ·　 From Bengaluru',
    to: ROUTES.tourDetail,
    photo: {
      src: '/images_2.jpg',
      quadrant: 'tl' as const,
      alt: 'Stone chariot temple monument in Hampi under golden morning sky',
    },
  },
  {
    id: 'coffee-estate-walk',
    city: 'Coorg',
    category: 'Walk',
    title: 'Coffee estate walk',
    shortMeta: '2 hours　 ·　 Easy　 ·　 9 am',
    to: ROUTES.walks,
    photo: {
      src: '/images_2.jpg',
      quadrant: 'bl' as const,
      alt: 'Ripe red coffee cherries growing along misty estate hills in Coorg',
    },
  },
] as const

export const LOCAL_VOICE = {
  eyebrow: 'Local voices',
  titleLine: 'An early start',
  titleAccent: 'with Meera.',
  copy: 'At seven, the market is already alive. Follow Meera past baskets of marigolds to the women who thread fresh jasmine by hand.',
  ctaLabel: 'Meet our guides',
  ctaTo: ROUTES.guides,
  photo: {
    src: '/images_3.jpg',
    quadrant: 'tr' as const,
    alt: 'Local guide Meera smiling and pointing out flower baskets to travellers at the morning market',
  },
} as const

export const MARQUEE_PLACES = ['Bengaluru', 'Hampi', 'Mysuru', 'Coorg'] as const

export const DESTINATION_DOORS = [
  {
    id: 'hampi',
    index: '01',
    category: 'Heritage',
    name: 'Hampi',
    to: ROUTES.destinationHampi,
    photo: {
      src: '/images_2.jpg',
      quadrant: 'tl' as const,
      alt: 'Carved stone chariot and boulder hills of Hampi at sunrise',
    },
  },
  {
    id: 'coorg',
    index: '02',
    category: 'Highlands',
    name: 'Coorg',
    to: ROUTES.destinationCoorg,
    photo: {
      src: '/images_4.jpg',
      quadrant: 'tr' as const,
      alt: 'Two hikers walking a misty green ridge in the highlands of Coorg',
    },
  },
  {
    id: 'bengaluru',
    index: '03',
    category: 'City life',
    name: 'Bengaluru',
    to: ROUTES.destinationBengaluru,
    photo: {
      src: '/images_2.jpg',
      quadrant: 'tr' as const,
      alt: 'Morning flower stalls filled with marigolds and garlands in Bengaluru',
    },
  },
  {
    id: 'mysuru',
    index: '04',
    category: 'Royal history',
    name: 'Mysuru',
    to: ROUTES.destinationMysuru,
    photo: {
      src: '/images_4.jpg',
      quadrant: 'br' as const,
      alt: 'Ornate painted emerald and gold arches inside Mysuru Palace hall',
    },
  },
] as const

export const HOME_FAQS = [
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
    id: 'change-cancel',
    question: 'Can I change my travel date?',
    answer: 'Open Manage booking and select a change request.',
  },
  {
    id: 'languages',
    question: 'Which languages are available?',
    answer: 'The sample departure offers English and Kannada.',
  },
] as const
