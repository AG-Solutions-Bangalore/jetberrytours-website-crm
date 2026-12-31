import type { SpriteQuadrant } from '../../../components/ui/SpriteImage'

export interface ExperienceCardItem {
  id: string
  category: string
  city: string
  title: string
  meta: string
  image: string
  quadrant: SpriteQuadrant
  alt: string
  to: string
}

export interface DestinationDoorItem {
  id: string
  index: string
  category: string
  name: string
  image: string
  quadrant: SpriteQuadrant
  alt: string
  to: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FinderOptions {
  experience: readonly string[]
  where: readonly string[]
  when: readonly string[]
  guests: readonly string[]
}
