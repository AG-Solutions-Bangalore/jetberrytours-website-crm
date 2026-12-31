import { ButtonLink } from '../../../components/ui/Button'
import { Eyebrow } from '../../../components/ui/Eyebrow'
import { ArrowRightIcon } from '../../../components/ui/Icons'
import { SpriteImage } from '../../../components/ui/SpriteImage'
import { LOCAL_VOICE } from '../api/homeData'
import { useCardTilt, useScrollReveal } from '../hook/useCardTilt'

export function LocalVoicesSection() {
  const photoRef = useScrollReveal<HTMLDivElement>()
  const headingRef = useScrollReveal<HTMLHeadingElement>()
  const tilt = useCardTilt()

  return (
    <section
      aria-labelledby="local-voices-heading"
      className="bg-forest bg-[radial-gradient(ellipse_at_90%_0,#285148,transparent_60%)] py-[100px] text-white"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-[clamp(1.25rem,6vw,5.4rem)] [perspective:1300px] lg:grid-cols-2 lg:gap-12">
        <div
          ref={photoRef}
          onPointerMove={tilt.onPointerMove}
          onPointerLeave={tilt.onPointerLeave}
          className="group relative h-[380px] rounded-[15px] border-[11px] border-b-[42px] border-[#fff9ee] bg-[#fff9ee] shadow-[var(--shadow-atlas)] transition-transform duration-500 [backface-visibility:hidden] sm:h-[490px] lg:[transform:rotateY(12deg)_rotateZ(-4deg)] lg:hover:[transform:translateZ(38px)_rotateY(4deg)_rotateZ(-1deg)]"
        >
          <div className="atlas-sprite-box absolute inset-0 overflow-hidden rounded-[4px] [clip-path:inset(0_round_4px)] [transform:translateZ(0)]">
            <SpriteImage
              src={LOCAL_VOICE.photo.src}
              quadrant={LOCAL_VOICE.photo.quadrant}
              label={LOCAL_VOICE.photo.alt}
            />
          </div>
        </div>

        <div className="px-1 py-4 lg:px-[45px] lg:py-[60px]">
          <Eyebrow className="text-gold">{LOCAL_VOICE.eyebrow}</Eyebrow>
          <h2
            id="local-voices-heading"
            ref={headingRef}
            className="mt-5 mb-6 font-serif text-[clamp(2.6rem,4.5vw,65px)] leading-[0.98] tracking-[-2px] text-white"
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
