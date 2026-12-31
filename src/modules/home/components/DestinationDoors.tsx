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
      className="bg-[linear-gradient(#f5eedf,#ddc7a6)] py-12 text-center sm:py-20 lg:py-[90px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-[clamp(1.25rem,5vw,5.4rem)]">
        <div className="font-sans text-[11px] font-bold uppercase tracking-[2px] text-body-ink sm:text-[12px] sm:tracking-[2.1px]">
          The destination collection
        </div>
        <h2
          id="doors-heading"
          className="mt-3 mb-7 font-serif text-[clamp(2.2rem,5.4vw,79px)] leading-[0.98] tracking-[-1.2px] text-body-ink sm:mt-4 sm:mb-10 sm:tracking-[-2px]"
        >
          Through <i className="text-terracotta">four doors.</i>
        </h2>

        {/* Compact 2x2 arch grid on phones so all 4 doors fit cleanly without long vertical scrolling */}
        <div className="mx-auto grid grid-cols-2 gap-3.5 pt-2 pb-4 [perspective:1350px] sm:max-w-[680px] sm:gap-7 sm:pt-3 sm:pb-8 lg:max-w-none lg:grid-cols-4 lg:gap-5 xl:flex xl:justify-center xl:gap-6 xl:pt-5 xl:pb-11">
          {DESTINATION_DOORS.map((door) => (
            <Link
              key={door.id}
              to={door.to}
              onPointerMove={tilt.onPointerMove}
              onPointerLeave={tilt.onPointerLeave}
              className="group relative block h-[240px] w-full rounded-t-[110px] rounded-b-[10px] border-[5px] border-double border-[#e8ca8f] bg-forest text-left text-white no-underline shadow-[var(--shadow-arch)] transition-transform duration-500 [backface-visibility:hidden] sm:h-[380px] sm:rounded-t-[165px] sm:border-[7px] lg:h-[360px] xl:h-[435px] xl:w-[282px] xl:first:[transform:rotateY(28deg)_translateY(30px)] xl:nth-4:[transform:rotateY(-28deg)_translateY(30px)] xl:hover:z-10 xl:hover:[transform:translateZ(80px)]"
            >
              <div className="atlas-sprite-box absolute inset-0 overflow-hidden rounded-t-[105px] rounded-b-[5px] [clip-path:inset(0_round_105px_105px_5px_5px)] [transform:translateZ(0)] sm:rounded-t-[158px] sm:rounded-b-[3px] sm:[clip-path:inset(0_round_158px_158px_3px_3px)]">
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

              <div className="relative z-10 flex h-full flex-col justify-end p-3.5 text-white sm:p-5">
                <span className="font-sans text-[10px] font-bold uppercase tracking-[1.4px] text-gold sm:text-[12px] sm:tracking-[2.1px]">
                  <span className="hidden sm:inline">{door.index}　 /　 </span>
                  {door.category}
                </span>
                <div className="mt-1 flex items-center justify-between gap-2 sm:mt-2 sm:gap-3">
                  <h3 className="m-0 font-serif text-[22px] leading-[1.05] tracking-[-0.5px] text-white sm:text-[34px] sm:tracking-[-1px]">
                    {door.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="hidden h-7 w-7 shrink-0 -rotate-[40deg] items-center justify-center rounded-full border border-white/60 text-white transition-colors duration-300 group-hover:border-[#dce991] group-hover:bg-[#dce991] group-hover:text-[#153831] sm:inline-flex sm:h-[34px] sm:w-[34px]"
                  >
                    <ArrowRightIcon size={14} className="sm:h-[17px] sm:w-[17px]" />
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
