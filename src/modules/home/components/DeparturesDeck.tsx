import { useState } from 'react'
import { Link } from 'react-router'
import { Eyebrow } from '../../../components/ui/Eyebrow'
import { ArrowRightIcon } from '../../../components/ui/Icons'
import { SpriteImage } from '../../../components/ui/SpriteImage'
import { DEPARTURES } from '../api/homeData'
import { useCardTilt, useDeckScrollTilt, useScrollReveal } from '../hook/useCardTilt'

export function DeparturesDeck() {
  const [items, setItems] = useState([...DEPARTURES])
  const headingRef = useScrollReveal<HTMLHeadingElement>()
  const deckRef = useDeckScrollTilt<HTMLDivElement>()
  const tilt = useCardTilt()

  const rotatePrev = () => setItems((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)])
  const rotateNext = () => setItems((prev) => [...prev.slice(1), prev[0]])

  return (
    <section
      aria-labelledby="departures-heading"
      className="relative overflow-hidden pt-[108px] pb-[125px]"
    >
      {/* Animate the existing warm ambient glow behind the 3D card deck */}
      <div
        aria-hidden="true"
        className="animate-atlas-glow-breathe pointer-events-none absolute inset-0 origin-[50%_80%] bg-[radial-gradient(ellipse_at_50%_80%,#c3a37666,transparent_61%)]"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[clamp(1.25rem,6vw,5.4rem)]">
        <Eyebrow>Next departures</Eyebrow>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
          <h2
            id="departures-heading"
            ref={headingRef}
            className="m-0 font-serif text-[clamp(2.4rem,4.5vw,65px)] leading-[0.98] tracking-[-2px] text-body-ink"
          >
            This weekend <i className="text-terracotta">in Karnataka</i>
          </h2>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={rotatePrev}
              aria-label="Previous departure"
              className="inline-flex h-[51px] w-[51px] shrink-0 rotate-180 cursor-pointer items-center justify-center rounded-full border border-[#85978a] bg-transparent text-body-ink transition-colors hover:border-[#dce991] hover:bg-[#dce991] hover:text-[#153831]"
            >
              <ArrowRightIcon />
            </button>
            <button
              type="button"
              onClick={rotateNext}
              aria-label="Next departure"
              className="inline-flex h-[51px] w-[51px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#85978a] bg-transparent text-body-ink transition-colors hover:border-[#dce991] hover:bg-[#dce991] hover:text-[#153831]"
            >
              <ArrowRightIcon />
            </button>
          </div>
        </div>

        <div
          ref={deckRef}
          className="mt-[55px] grid grid-cols-1 gap-7 [perspective:1400px] [transform-style:preserve-3d] md:grid-cols-3 lg:mx-[25px] lg:gap-0"
        >
          {items.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              onPointerMove={tilt.onPointerMove}
              onPointerLeave={tilt.onPointerLeave}
              className="group relative block h-[440px] overflow-hidden rounded-[20px] border-4 border-cream-border bg-[#082620] text-white no-underline shadow-[0_35px_38px_-12px_#29140580] transition-all duration-500 [transform-style:preserve-3d] lg:h-[488px] lg:first:[transform:rotateY(23deg)_rotateZ(-5deg)_translateX(17px)] lg:nth-2:z-[2] lg:nth-2:[transform:translateZ(74px)] lg:last:[transform:rotateY(-23deg)_rotateZ(5deg)_translateX(-17px)] lg:hover:z-10 lg:hover:[transform:translateZ(120px)_rotateX(4deg)]"
            >
              <div className="atlas-sprite-box absolute inset-0 overflow-hidden rounded-[16px] [clip-path:inset(0_round_16px)] [transform:translateZ(0)]">
                <SpriteImage
                  src={item.photo.src}
                  quadrant={item.photo.quadrant}
                  label={item.photo.alt}
                />
              </div>
              <div className="relative z-10 flex h-full flex-col justify-end">
                <div className="flex items-end justify-between gap-4 bg-[linear-gradient(transparent,#021b19f7)] px-[23px] pt-[115px] pb-[31px] text-white rounded-b-[16px]">
                  <div>
                    <Eyebrow className="text-[#edce96]">
                      {item.city}　/　{item.category}
                    </Eyebrow>
                    <h3 className="my-3 font-serif text-[33px] leading-[1.05] tracking-[-1px] text-white">
                      {item.title}
                    </h3>
                    <div className="text-[15px] text-[#edce96]">{item.shortMeta}</div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-[51px] w-[51px] shrink-0 -rotate-[40deg] items-center justify-center rounded-full border border-[#d1b182] text-white transition-colors duration-300 group-hover:border-[#dce991] group-hover:bg-[#dce991] group-hover:text-[#153831]"
                  >
                    <ArrowRightIcon />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
