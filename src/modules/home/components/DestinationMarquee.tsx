import { useState } from 'react'
import { PauseIcon, PlayIcon } from '../../../components/ui/Icons'
import { MARQUEE_PLACES } from '../api/homeData'

export function DestinationMarquee() {
  const [paused, setPaused] = useState(false)

  const trackGroup = (groupIdx: number) => (
    <span key={groupIdx} className="inline-flex shrink-0 items-center" aria-hidden={groupIdx > 0}>
      {MARQUEE_PLACES.map((place) => (
        <span key={`${groupIdx}-${place}`} className="inline-flex items-center">
          <span className="mx-8 text-[0.75em] not-italic" aria-hidden="true">
            ✳
          </span>
          <span>{place}</span>
        </span>
      ))}
    </span>
  )

  return (
    <div
      data-paused={paused}
      aria-label="Featured destinations across Karnataka"
      className="relative flex items-center overflow-hidden bg-gold-warm py-[22px] font-serif text-[clamp(1.6rem,2.5vw,33px)] italic text-ink"
    >
      <div className="animate-atlas-marquee flex w-max whitespace-nowrap">
        {trackGroup(0)}
        {trackGroup(1)}
        {trackGroup(2)}
      </div>

      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        aria-label={paused ? 'Play destination marquee' : 'Pause destination marquee'}
        className="absolute right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-ink/25 bg-gold-warm/90 text-ink backdrop-blur-sm transition-transform duration-200 motion-safe:hover:scale-105"
      >
        {paused ? <PlayIcon size={13} /> : <PauseIcon size={13} />}
      </button>
    </div>
  )
}
