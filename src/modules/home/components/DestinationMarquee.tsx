import { MARQUEE_PLACES } from '../api/homeData'

export function DestinationMarquee() {
  const trackGroup = (groupIdx: number) => (
    <span key={groupIdx} className="inline-flex shrink-0 items-center" aria-hidden={groupIdx > 0}>
      {MARQUEE_PLACES.map((place) => (
        <span key={`${groupIdx}-${place}`} className="inline-flex items-center">
          <span className="mx-4 text-[0.75em] not-italic sm:mx-8" aria-hidden="true">
            ✳
          </span>
          <span>{place}</span>
        </span>
      ))}
    </span>
  )

  return (
    <div
      aria-label="Featured destinations across Karnataka"
      className="relative flex items-center overflow-hidden bg-gold-warm py-4 font-serif text-[clamp(1.5rem,2.5vw,33px)] italic text-ink sm:py-[22px]"
    >
      <div className="animate-atlas-marquee flex w-max whitespace-nowrap">
        {trackGroup(0)}
        {trackGroup(1)}
        {trackGroup(2)}
      </div>
    </div>
  )
}
