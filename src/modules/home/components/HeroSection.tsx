import { useState } from 'react'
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
  const [slideIdx, setSlideIdx] = useState(0)
  const slide = HERO_SLIDES[slideIdx]

  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)

  return (
    <section
      aria-label="Introduction"
      className="relative min-h-[760px] overflow-hidden bg-[#061f1e] text-[#fff8eb] [perspective:1300px] isolate lg:h-[840px] after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:bg-[linear-gradient(90deg,#031714b3,#03171455_48%,transparent_72%),linear-gradient(#030d0b66,transparent_23%,transparent_80%,#020f0f85)] after:content-['']"
    >
      <img
        key={slide.id}
        src={slide.image}
        alt={slide.alt}
        fetchPriority="high"
        decoding="async"
        className="animate-atlas-zoom absolute inset-0 -z-30 h-full w-full object-cover object-[68%_center] lg:object-center"
      />

      {SPARKS.map((spark) => (
        <em
          key={spark.id}
          aria-hidden="true"
          className="animate-atlas-spark pointer-events-none absolute -z-10 hidden h-[3px] w-[3px] rounded-full bg-[#ffda89] shadow-[0_0_9px_#ffbd49]"
          style={{
            left: spark.left,
            top: spark.top,
            animationDelay: spark.delay,
          }}
        />
      ))}

      <div className="relative mx-auto flex min-h-[760px] w-full max-w-[1440px] flex-col justify-center px-[clamp(1.25rem,6vw,5.4rem)] pt-32 pb-28 [transform-style:preserve-3d] lg:h-[840px] lg:pt-28 lg:pb-24">
        <div key={slide.id} className="max-w-[680px] [transform-style:preserve-3d]">
          <Eyebrow className="animate-atlas-pop tracking-[3.5px] text-gold">
            {slide.eyebrow}
          </Eyebrow>
          <h1
            className="animate-atlas-pop my-7 font-serif text-[clamp(3.3rem,8.2vw,118px)] leading-[0.92] tracking-[clamp(-2px,-0.35vw,-5px)] text-cream-light [text-shadow:1px_3px_0_#200e063d,0_12px_25px_#06121845]"
            style={{ animationDelay: '120ms' }}
          >
            {slide.titleLine}
            <br />
            <i className="text-[0.92em] text-gold">{slide.titleAccent}</i>
          </h1>
          <p
            className="animate-atlas-pop mb-9 max-w-[490px] text-lg text-[#f3ebda] sm:text-[19px]"
            style={{ animationDelay: '220ms' }}
          >
            {slide.description}
          </p>
          <div
            className="animate-atlas-pop flex flex-wrap items-center gap-4 sm:gap-5"
            style={{ animationDelay: '320ms' }}
          >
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

        <button
          type="button"
          onClick={nextSlide}
          aria-label={`Next featured scene: currently ${slide.place}`}
          className="mt-10 inline-flex w-fit cursor-pointer items-center gap-[18px] border-0 bg-transparent p-0 font-sans text-[12px] tracking-[3px] text-[#f7deab] transition-colors hover:text-white lg:absolute lg:right-[6%] lg:bottom-[112px] lg:mt-0"
        >
          <b className="font-serif text-[40px] leading-none font-normal italic">
            {slide.index}
          </b>
          <span
            aria-hidden="true"
            className="h-px w-[95px] bg-[linear-gradient(90deg,#ffd794_33%,#fff6_33%)]"
          />
          <span>
            03　 /　 {slide.place}　 ✦
          </span>
        </button>
      </div>
    </section>
  )
}
