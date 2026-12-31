import { ButtonLink } from '../../../components/ui/Button'
import { Eyebrow } from '../../../components/ui/Eyebrow'
import { ArrowRightIcon } from '../../../components/ui/Icons'
import { ROUTES } from '../../../constants/company'
import { HERO_SLIDES } from '../api/homeData'

const SPARKS = Array.from({ length: 32 }, (_, idx) => ({
  id: idx,
  left: `${39 + ((idx * 13) % 60)}%`,
  top: `${20 + ((idx * 17) % 70)}%`,
  delay: `-${idx * 0.45}s`,
}))

export function HeroSection() {
  const slide = HERO_SLIDES[0]

  return (
    <section
      aria-label="Introduction"
      className="relative overflow-hidden bg-[#061f1e] text-[#fff8eb] [perspective:1300px] isolate lg:h-[840px] lg:after:pointer-events-none lg:after:absolute lg:after:inset-0 lg:after:-z-10 lg:after:bg-[linear-gradient(90deg,#031714c4,#03171470_55%,#03171426_85%),linear-gradient(#030d0b66,transparent_23%,transparent_80%,#020f0f85)] lg:after:content-['']"
    >
      {/* Mobile / tablet: larger, zoomed-in floating island melting cleanly into the dark text area below */}
      <div className="relative h-[48svh] min-h-[320px] max-h-[480px] w-full overflow-hidden lg:absolute lg:inset-0 lg:-z-30 lg:h-full lg:max-h-none lg:min-h-0">
        <img
          key={slide.id}
          src={slide.image}
          alt={slide.alt}
          fetchPriority="high"
          decoding="async"
          className="animate-atlas-zoom h-full w-full object-cover object-[78%_46%] origin-[78%_48%] [transform:scale(1.38)] sm:object-[72%_48%] sm:origin-[72%_48%] sm:[transform:scale(1.16)] lg:object-center lg:[transform:none]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(#030d0b73_0%,transparent_24%,transparent_64%,#061f1e_100%)] lg:hidden"
        />
      </div>

      {/* Desktop floating golden embers */}
      <div className="hidden lg:block" aria-hidden="true">
        {SPARKS.map((spark) => (
          <em
            key={spark.id}
            className="animate-atlas-spark pointer-events-none absolute -z-10 hidden h-[3px] w-[3px] rounded-full bg-[#ffda89] shadow-[0_0_9px_#ffbd49]"
            style={{
              left: spark.left,
              top: spark.top,
              animationDelay: spark.delay,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col justify-center px-5 pt-2 pb-10 [transform-style:preserve-3d] sm:px-[clamp(1.25rem,5vw,5.4rem)] sm:pt-4 sm:pb-16 lg:h-[840px] lg:pt-28 lg:pb-24">
        <div key={slide.id} className="max-w-[680px] [transform-style:preserve-3d]">
          {/* Wrapper hides eyebrow cleanly on small screens without conflicting with Eyebrow's inline-flex */}
          <div className="hidden lg:block">
            <Eyebrow className="animate-atlas-pop text-[11px] tracking-[2.4px] text-gold sm:text-[12px] sm:tracking-[3.5px]">
              {slide.eyebrow}
            </Eyebrow>
          </div>
          <h1
            className="animate-atlas-pop mt-0 mb-4 font-serif text-[clamp(2.8rem,12vw,58px)] leading-[0.94] tracking-[-1.6px] text-cream-light [text-shadow:1px_3px_0_#200e063d,0_12px_25px_#06121845] sm:mb-6 sm:text-[clamp(3.6rem,8.4vw,118px)] sm:leading-[0.92] sm:tracking-[clamp(-2px,-0.35vw,-5px)] lg:my-7"
            style={{ animationDelay: '120ms' }}
          >
            {slide.titleLine}
            <br />
            <i className="text-[0.92em] text-gold">{slide.titleAccent}</i>
          </h1>
          <p
            className="animate-atlas-pop mb-6 max-w-[490px] text-[15px] leading-[1.55] text-[#e8e3d6] sm:mb-8 sm:text-[18px] lg:mb-9 lg:text-[19px]"
            style={{ animationDelay: '220ms' }}
          >
            {slide.description}
          </p>

          {/* Clean full-width stacked pill CTAs on small phones, inline on larger screens */}
          <div
            className="animate-atlas-pop flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
            style={{ animationDelay: '320ms' }}
          >
            <ButtonLink to={ROUTES.walks} variant="gold" size="responsive" className="w-full sm:w-auto">
              Explore walks
              <ArrowRightIcon />
            </ButtonLink>
            <ButtonLink to={ROUTES.tours} variant="glass" size="responsive" className="w-full sm:w-auto">
              Discover tours
              <ArrowRightIcon />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
