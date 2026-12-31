import { Link } from 'react-router'
import { ButtonLink } from '../../../components/ui/Button'
import { ArrowRightIcon } from '../../../components/ui/Icons'
import { COMPANY, ROUTES } from '../../../constants/company'
import { HERO_MEDIA } from '../api/homeData'

const SPARKS = Array.from({ length: 32 }, (_, idx) => ({
  id: idx,
  left: `${39 + ((idx * 13) % 60)}%`,
  top: `${20 + ((idx * 17) % 70)}%`,
  delay: `-${idx * 0.45}s`,
}))

export function HeroSection() {
  return (
    <section className="atlas-intro" aria-label="Introduction">
      <img
        src={HERO_MEDIA.image}
        alt={HERO_MEDIA.alt}
        className="atlas-intro-scene"
        fetchPriority="high"
        decoding="async"
      />

      {SPARKS.map((spark) => (
        <em
          key={spark.id}
          aria-hidden="true"
          className="spark"
          style={{
            left: spark.left,
            top: spark.top,
            animationDelay: spark.delay,
          }}
        />
      ))}

      <div className="atlas-container relative flex min-h-[760px] flex-col justify-center pt-32 pb-28 lg:h-[840px] lg:pt-28 lg:pb-24">
        <div className="atlas-words max-w-[680px]">
          <div className="atlas-cap tracking-[3.5px] text-gold">{COMPANY.heroEyebrow}</div>
          <h1 className="my-7 text-cream-light">
            {COMPANY.brandName},
            <br />
            <i className="text-[0.92em] text-gold">in miniature.</i>
          </h1>
          <p className="mb-9 max-w-[490px] text-lg text-[#f3ebda] sm:text-[19px]">
            {COMPANY.description}
          </p>
          <div className="atlas-hero-actions flex flex-wrap items-center gap-4 sm:gap-5">
            <ButtonLink to={ROUTES.walks} variant="gold">
              Explore walks
              <ArrowRightIcon />
            </ButtonLink>
            <ButtonLink to={ROUTES.tours} variant="glass">
              Discover tours
              <ArrowRightIcon />
            </ButtonLink>
          </div>
        </div>

        <Link
          to={HERO_MEDIA.orbitTo}
          className="mt-10 inline-flex w-fit items-center gap-[18px] text-[12px] tracking-[3px] text-[#f7deab] no-underline transition-colors hover:text-white lg:absolute lg:right-[6%] lg:bottom-[112px] lg:mt-0"
        >
          <b className="font-serif text-[40px] font-normal italic leading-none">
            {HERO_MEDIA.orbitCurrent}
          </b>
          <span
            aria-hidden="true"
            className="h-px w-[95px] bg-[linear-gradient(90deg,#ffd794_33%,#fff6_33%)]"
          />
          <span>
            {HERO_MEDIA.orbitTotal}　 /　 {HERO_MEDIA.orbitPlace}　 ✦
          </span>
        </Link>
      </div>
    </section>
  )
}
