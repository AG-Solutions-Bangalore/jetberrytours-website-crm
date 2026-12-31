import { Link } from 'react-router'
import { ArrowRightIcon } from '../../../components/ui/Icons'
import { SpriteImage } from '../../../components/ui/SpriteImage'
import { DESTINATION_DOORS } from '../api/homeData'
import { useCardTilt } from '../hook/useCardTilt'

export function DestinationDoors() {
  const tilt = useCardTilt()

  return (
    <section className="atlas-shelf py-[90px] text-center" aria-labelledby="doors-heading">
      <div className="atlas-container">
        <div className="atlas-label text-body-ink">The destination collection</div>
        <h2
          id="doors-heading"
          className="mt-4 mb-10 text-[clamp(2.8rem,5.4vw,79px)] leading-[0.98] tracking-[-2px] text-body-ink"
        >
          Through <i className="text-terracotta">four doors.</i>
        </h2>

        <div className="atlas-archs grid grid-cols-1 gap-7 pt-5 pb-11 sm:grid-cols-2 lg:flex lg:justify-center lg:gap-6">
          {DESTINATION_DOORS.map((door) => (
            <Link
              key={door.id}
              to={door.to}
              onPointerMove={tilt.onPointerMove}
              onPointerLeave={tilt.onPointerLeave}
              className="atlas-art atlas-art-scrim atlas-arch block h-[435px] w-full text-left text-white no-underline lg:w-[282px]"
            >
              <SpriteImage src={door.image} quadrant={door.quadrant} label={door.alt} />
              <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
                <span className="atlas-label text-gold">
                  {door.index}　 /　 {door.category}
                </span>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <h3 className="m-0 text-[34px] leading-[1.05] tracking-[-1px] text-white">
                    {door.name}
                  </h3>
                  <span className="atlas-round border-white/60 text-white" aria-hidden="true">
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
