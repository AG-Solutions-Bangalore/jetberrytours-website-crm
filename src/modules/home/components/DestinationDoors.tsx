import { Link } from 'react-router'
import { ArrowRightIcon } from '../../../components/ui/Icons'
import { SpriteImage } from '../../../components/ui/SpriteImage'
import { DESTINATION_DOORS } from '../api/homeData'
import { useCardTilt } from '../hook/useCardTilt'

export function DestinationDoors() {
  const tilt = useCardTilt()

  return (
    <section
      aria-labelledby="doors-heading"
      className="bg-[linear-gradient(#f5eedf,#ddc7a6)] py-[90px] text-center"
    >
      <div className="mx-auto w-full max-w-[1440px] px-[clamp(1.25rem,6vw,5.4rem)]">
        <div className="font-sans text-[12px] font-bold uppercase tracking-[2.1px] text-body-ink">
          The destination collection
        </div>
        <h2
          id="doors-heading"
          className="mt-4 mb-10 font-serif text-[clamp(2.8rem,5.4vw,79px)] leading-[0.98] tracking-[-2px] text-body-ink"
        >
          Through <i className="text-terracotta">four doors.</i>
        </h2>

        <div className="grid grid-cols-1 gap-7 pt-5 pb-11 [perspective:1350px] sm:grid-cols-2 lg:flex lg:justify-center lg:gap-6">
          {DESTINATION_DOORS.map((door) => (
            <Link
              key={door.id}
              to={door.to}
              onPointerMove={tilt.onPointerMove}
              onPointerLeave={tilt.onPointerLeave}
              className="group relative block h-[435px] w-full rounded-t-[165px] rounded-b-[10px] border-[7px] border-double border-[#e8ca8f] bg-forest text-left text-white no-underline shadow-[var(--shadow-arch)] transition-transform duration-500 [backface-visibility:hidden] lg:w-[282px] lg:first:[transform:rotateY(28deg)_translateY(30px)] lg:nth-4:[transform:rotateY(-28deg)_translateY(30px)] lg:hover:z-10 lg:hover:[transform:translateZ(80px)]"
            >
              {/* Separate inner clipped viewport prevents GPU scale/3D transform from escaping the arch */}
              <div className="atlas-sprite-box absolute inset-0 overflow-hidden rounded-t-[158px] rounded-b-[3px] [clip-path:inset(0_round_158px_158px_3px_3px)] [transform:translateZ(0)]">
                <SpriteImage
                  src={door.photo.src}
                  quadrant={door.photo.quadrant}
                  label={door.photo.alt}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(0deg,#041b17d9,transparent_67%)]"
                />
              </div>

              <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white">
                <span className="font-sans text-[12px] font-bold uppercase tracking-[2.1px] text-gold">
                  {door.index}　 /　 {door.category}
                </span>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <h3 className="m-0 font-serif text-[34px] leading-[1.05] tracking-[-1px] text-white">
                    {door.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-[34px] w-[34px] shrink-0 -rotate-[40deg] items-center justify-center rounded-full border border-white/60 text-white transition-colors duration-300 group-hover:border-[#dce991] group-hover:bg-[#dce991] group-hover:text-[#153831]"
                  >
                    <ArrowRightIcon size={17} />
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
