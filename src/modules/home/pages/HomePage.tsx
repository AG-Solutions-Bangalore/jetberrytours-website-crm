import { CompassDial } from '../components/CompassDial'
import { DeparturesDeck } from '../components/DeparturesDeck'
import { DestinationDoors } from '../components/DestinationDoors'
import { DestinationMarquee } from '../components/DestinationMarquee'
import { FaqSection } from '../components/FaqSection'
import { FinderBar } from '../components/FinderBar'
import { HeroSection } from '../components/HeroSection'
import { LocalVoicesSection } from '../components/LocalVoicesSection'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <FinderBar />
      <DeparturesDeck />
      <LocalVoicesSection />
      <DestinationMarquee />
      <CompassDial />
      <DestinationDoors />
      <FaqSection />
    </>
  )
}
