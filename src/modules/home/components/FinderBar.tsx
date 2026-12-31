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
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-[clamp(1.25rem,5vw,5.4rem)]">
      <form
        onSubmit={handleSubmit}
        aria-label="Find walks and tours"
        className="animate-atlas-fade-up relative z-10 mt-5 grid grid-cols-2 gap-x-4 gap-y-4 rounded-[20px] border border-[#fff9e7] border-b-[5px] border-b-gold-brass bg-[linear-gradient(120deg,#fffcf3,#efe8d9)] p-4 shadow-[var(--shadow-atlas)] [animation-delay:420ms] sm:mt-6 sm:gap-5 sm:p-6 lg:-mt-[54px] lg:grid-cols-4 xl:grid-cols-[repeat(4,minmax(0,1fr))_auto] xl:items-center xl:gap-6 xl:px-[35px] xl:py-[28px]"
      >
        {fields.map((field, index) => (
          <div
            key={field.id}
            className={`relative min-w-0 ${
              index < 2 ? 'border-b border-[#dce5db] pb-3 lg:border-b-0 lg:pb-0' : ''
            } ${
              index < fields.length - 1 ? 'lg:border-r lg:border-[#dce5db] lg:pr-6 xl:pr-8' : 'lg:pr-2 xl:pr-4'
            }`}
          >
            <label
              htmlFor={field.id}
              className="mb-[3px] block font-sans text-[10.5px] font-bold uppercase tracking-[1.7px] text-[#8a4b32] sm:mb-[5px] sm:text-[12px] sm:tracking-[2.1px]"
            >
              {field.label}
            </label>
            <div className="relative flex min-w-0 items-center">
              <select
                id={field.id}
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                className="w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent pr-6 font-sans text-[14.5px] text-body-ink transition-colors hover:text-[#a05d25] focus:outline-none sm:pr-7 sm:text-[17px]"
              >
                {field.options.map((opt) => (
                  <option key={opt} value={opt} className="bg-cream-soft text-body-ink">
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDownIcon
                size={15}
                className="pointer-events-none absolute right-0 text-body-ink/75 sm:h-[17px] sm:w-[17px]"
              />
            </div>
          </div>
        ))}

        <Button
          type="submit"
          variant="primary"
          size="responsive"
          className="col-span-2 w-full lg:col-span-4 xl:col-span-1 xl:w-auto"
        >
          Find experiences
          <ArrowRightIcon />
        </Button>
      </form>
    </div>
  )
}
