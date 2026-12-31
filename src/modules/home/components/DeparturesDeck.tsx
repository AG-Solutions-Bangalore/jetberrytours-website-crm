import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRightIcon } from '../../../components/ui/Icons'
import { SpriteImage } from '../../../components/ui/SpriteImage'
import { INITIAL_DEPARTURES } from '../api/homeData'
import { useCardTilt, useDeckScrollTilt, useScrollReveal } from '../hook/useCardTilt'

export function DeparturesDeck() {
  const [items, setItems] = useState([...INITIAL_DEPARTURES])
  const headingRef = useScrollReveal<HTMLHeadingElement>()
  const deckRef = useDeckScrollTilt<HTMLDivElement>()
  const tilt = useCardTilt()

  const rotatePrev = () => {
    setItems((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)])
  }

  const rotateNext = () => {
    setItems((prev) => [...prev.slice(1), prev[0]])
  }

  return (
    <section className="atlas-deck pt-[108px] pb-[125px]" aria-labelledby="departures-heading">
      <div className="atlas-container">
        <div className="atlas-cap">Next departures</div>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
          <h2
            id="departures-heading"
            ref={headingRef}
            className="atlas-reveal m-0 text-[clamp(2.4rem,4.5vw,65px)] leading-[0.98] tracking-[-2px] text-body-ink"
          >
            This weekend <i className="text-terracotta">in Karnataka</i>
          </h2>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={rotatePrev}
              aria-label="Previous departure"
              className="atlas-round rotate-180"
            >
              <ArrowRightIcon />
            </button>
            <button
              type="button"
              onClick={rotateNext}
              aria-label="Next departure"
              className="atlas-round"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div
          ref={deckRef}
          className="atlas-deck-grid mt-[55px] grid grid-cols-1 gap-7 md:grid-cols-3 lg:mx-[25px] lg:gap-0"
        >
          {items.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              onPointerMove={tilt.onPointerMove}
              onPointerLeave={tilt.onPointerLeave}
              className="atlas-card atlas-deck-card block text-white no-underline"
            >
              <div className="atlas-art h-full w-full rounded-none">
                <SpriteImage src={item.image} quadrant={item.quadrant} label={item.alt} />
              </div>
              <div className="atlas-deck-overlay flex items-end justify-between gap-4">
                <div>
                  <div className="atlas-cap text-[#edce96]">
                    {item.city}　/　{item.category}
                  </div>
                  <h3 className="my-3 text-[33px] leading-[1.05] tracking-[-1px] text-white">
                    {item.title}
                  </h3>
                  <div className="text-[15px] text-[#edce96]">{item.meta}</div>
                </div>
                <span className="atlas-round" aria-hidden="true">
                  <ArrowRightIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
