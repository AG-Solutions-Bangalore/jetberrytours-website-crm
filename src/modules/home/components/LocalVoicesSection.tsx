import { ButtonLink } from '../../../components/ui/Button'
import { ArrowRightIcon } from '../../../components/ui/Icons'
import { SpriteImage } from '../../../components/ui/SpriteImage'
import { LOCAL_VOICE } from '../api/homeData'
import { useCardTilt, useScrollReveal } from '../hook/useCardTilt'

export function LocalVoicesSection() {
  const photoRef = useScrollReveal<HTMLDivElement>()
  const headingRef = useScrollReveal<HTMLHeadingElement>()
  const tilt = useCardTilt()

  return (
    <section className="atlas-dark py-[100px]" aria-labelledby="local-voices-heading">
      <div className="atlas-container grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12 [perspective:1300px]">
        <div
          ref={photoRef}
          onPointerMove={tilt.onPointerMove}
          onPointerLeave={tilt.onPointerLeave}
          className="atlas-art atlas-framed-photo atlas-reveal h-[380px] sm:h-[490px]"
        >
          <SpriteImage
            src={LOCAL_VOICE.image}
            quadrant={LOCAL_VOICE.quadrant}
            label={LOCAL_VOICE.alt}
          />
        </div>

        <div className="px-1 py-4 lg:px-[45px] lg:py-[60px]">
          <div className="atlas-cap text-gold">{LOCAL_VOICE.eyebrow}</div>
          <h2
            id="local-voices-heading"
            ref={headingRef}
            className="atlas-reveal mt-5 mb-6 text-[clamp(2.6rem,4.5vw,65px)] leading-[0.98] tracking-[-2px] text-white"
          >
            {LOCAL_VOICE.titleLine}
            <br />
            <i className="text-gold">{LOCAL_VOICE.titleAccent}</i>
          </h2>
          <p className="mb-8 max-w-[615px] text-[#f3f5ef]">{LOCAL_VOICE.copy}</p>
          <ButtonLink to={LOCAL_VOICE.ctaTo} variant="gold">
            {LOCAL_VOICE.ctaLabel}
            <ArrowRightIcon />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
