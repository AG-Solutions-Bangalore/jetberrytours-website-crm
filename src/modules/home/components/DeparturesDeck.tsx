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
      className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-[108px] lg:pb-[125px]"
    >
      {/* Animate the existing warm ambient glow behind the 3D card deck */}
      <div
        aria-hidden="true"
        className="animate-atlas-glow-breathe pointer-events-none absolute inset-0 origin-[50%_80%] bg-[radial-gradient(ellipse_at_50%_80%,#c3a37666,transparent_61%)]"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-[clamp(1rem,5vw,5.4rem)]">
        <Eyebrow>Next departures</Eyebrow>

        <div className="mt-3 flex flex-nowrap items-center justify-between gap-2.5 sm:mt-4 sm:items-end sm:gap-5">
          <h2
            id="departures-heading"
            ref={headingRef}
            className="m-0 min-w-0 truncate font-serif text-[clamp(1.42rem,5.6vw,65px)] leading-[1.02] tracking-[-0.6px] text-body-ink sm:leading-[0.98] sm:tracking-[-2px]"
          >
            This weekend <i className="text-terracotta">in Karnataka</i>
          </h2>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-4">
            <button
              type="button"
              onClick={rotatePrev}
              aria-label="Previous departure"
              className="inline-flex h-9 w-9 shrink-0 rotate-180 cursor-pointer items-center justify-center rounded-full border border-[#85978a] bg-transparent text-body-ink transition-colors hover:border-[#dce991] hover:bg-[#dce991] hover:text-[#153831] sm:h-[51px] sm:w-[51px]"
            >
              <ArrowRightIcon size={16} className="sm:h-[21px] sm:w-[21px]" />
            </button>
            <button
              type="button"
              onClick={rotateNext}
              aria-label="Next departure"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#85978a] bg-transparent text-body-ink transition-colors hover:border-[#dce991] hover:bg-[#dce991] hover:text-[#153831] sm:h-[51px] sm:w-[51px]"
            >
              <ArrowRightIcon size={16} className="sm:h-[21px] sm:w-[21px]" />
            </button>
          </div>
        </div>

        <div
          ref={deckRef}
          className="mt-8 grid grid-cols-1 gap-5 [perspective:1400px] [transform-style:preserve-3d] sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 xl:mx-[25px] xl:mt-[55px] xl:gap-0"
        >
          {items.map((item, idx) => (
            <Link
              key={item.id}
              to={item.to}
              onPointerMove={tilt.onPointerMove}
              onPointerLeave={tilt.onPointerLeave}
              className={`group relative h-[300px] overflow-hidden rounded-[20px] border-4 border-cream-border bg-[#082620] text-white no-underline shadow-[0_35px_38px_-12px_#29140580] transition-all duration-500 [transform-style:preserve-3d] sm:h-[400px] lg:h-[460px] xl:h-[488px] xl:first:[transform:rotateY(23deg)_rotateZ(-5deg)_translateX(17px)] xl:nth-2:z-[2] xl:nth-2:[transform:translateZ(74px)] xl:last:[transform:rotateY(-23deg)_rotateZ(5deg)_translateX(-17px)] xl:hover:z-10 xl:hover:[transform:translateZ(120px)_rotateX(4deg)] ${
                idx === 2 ? 'hidden md:block' : 'block'
              }`}
            >
              <div className="atlas-sprite-box absolute inset-0 overflow-hidden rounded-[16px] [clip-path:inset(0_round_16px)] [transform:translateZ(0)]">
                <SpriteImage
                  src={item.photo.src}
                  quadrant={item.photo.quadrant}
                  label={item.photo.alt}
                />
              </div>
              <div className="relative z-10 flex h-full flex-col justify-end">
                <div className="flex items-end justify-between gap-3 rounded-b-[16px] bg-[linear-gradient(transparent,#021b19f7)] px-4 pt-20 pb-5 text-white sm:gap-4 sm:px-[23px] sm:pt-[115px] sm:pb-[31px]">
                  <div className="min-w-0">
                    <Eyebrow className="text-[11px] text-[#edce96] sm:text-[12px]">
                      {item.city}　/　{item.category}
                    </Eyebrow>
                    <h3 className="my-2 font-serif text-[26px] leading-[1.05] tracking-[-0.6px] text-white sm:my-3 sm:text-[33px] sm:tracking-[-1px]">
                      {item.title}
                    </h3>
                    <div className="hidden text-[15px] text-[#edce96] sm:block">{item.shortMeta}</div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 -rotate-[40deg] items-center justify-center rounded-full border border-[#d1b182] text-white transition-colors duration-300 group-hover:border-[#dce991] group-hover:bg-[#dce991] group-hover:text-[#153831] sm:h-[51px] sm:w-[51px]"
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
