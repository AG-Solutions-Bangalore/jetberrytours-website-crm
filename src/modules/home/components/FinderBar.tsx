import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { Button } from '../../../components/ui/Button'
import { ChevronDownIcon, ArrowRightIcon } from '../../../components/ui/Icons'
import { ROUTES } from '../../../constants/company'
import { FINDER_OPTIONS } from '../api/homeData'

interface FinderBarProps {
  defaultExperience?: string
}

export function FinderBar({ defaultExperience }: FinderBarProps) {
  const navigate = useNavigate()
  const expId = useId()
  const whereId = useId()
  const whenId = useId()
  const guestsId = useId()

  const [experience, setExperience] = useState<string>(
    defaultExperience ?? FINDER_OPTIONS.experience[0],
  )
  const [where, setWhere] = useState<string>(FINDER_OPTIONS.where[0])
  const [when, setWhen] = useState<string>(FINDER_OPTIONS.when[0])
  const [guests, setGuests] = useState<string>(FINDER_OPTIONS.guests[1])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const params = new URLSearchParams({ experience, where, when, guests })
    navigate(`${ROUTES.search}?${params.toString()}`)
  }

  const fields = [
    { id: expId, label: 'Experience', value: experience, onChange: setExperience, options: FINDER_OPTIONS.experience },
    { id: whereId, label: 'Where', value: where, onChange: setWhere, options: FINDER_OPTIONS.where },
    { id: whenId, label: 'When', value: when, onChange: setWhen, options: FINDER_OPTIONS.when },
    { id: guestsId, label: 'Guests', value: guests, onChange: setGuests, options: FINDER_OPTIONS.guests },
  ]

  return (
    <div className="mx-auto w-full max-w-[1440px] px-[clamp(1.25rem,6vw,5.4rem)]">
      <form
        onSubmit={handleSubmit}
        aria-label="Find walks and tours"
        className="animate-atlas-fade-up relative z-10 -mt-[58px] grid grid-cols-1 gap-5 rounded-[20px] border border-[#fff9e7] border-b-[5px] border-b-gold-brass bg-[linear-gradient(120deg,#fffcf3,#efe8d9)] px-6 py-6 shadow-[var(--shadow-atlas)] [animation-delay:420ms] sm:grid-cols-2 lg:flex lg:items-center lg:justify-between lg:gap-6 lg:px-[35px] lg:py-[28px]"
      >
        {fields.map((field, index) => (
          <div
            key={field.id}
            className={`relative flex-1 ${
              index < fields.length - 1 ? 'lg:border-r lg:border-[#dce5db] lg:pr-8' : 'lg:pr-4'
            }`}
          >
            <label
              htmlFor={field.id}
              className="mb-[5px] block font-sans text-[12px] font-bold uppercase tracking-[2.1px] text-[#8a4b32]"
            >
              {field.label}
            </label>
            <div className="relative flex items-center">
              <select
                id={field.id}
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                className="w-full cursor-pointer appearance-none bg-transparent pr-7 font-sans text-[17px] text-body-ink transition-colors hover:text-[#a05d25] focus:outline-none"
              >
                {field.options.map((opt) => (
                  <option key={opt} value={opt} className="bg-cream-soft text-body-ink">
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDownIcon
                size={17}
                className="pointer-events-none absolute right-0 text-body-ink/75"
              />
            </div>
          </div>
        ))}

        <Button type="submit" variant="primary" className="w-full sm:col-span-2 lg:w-auto">
          Find experiences
          <ArrowRightIcon />
        </Button>
      </form>
    </div>
  )
}
