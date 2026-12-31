import { useParams, useSearchParams } from 'react-router'
import { COMPANY, ROUTES } from '../../constants/company'
import { ButtonLink } from './Button'
import { ArrowRightIcon } from './Icons'

interface SectionPlaceholderPageProps {
  eyebrow: string
  title: string
  accent: string
  description: string
  showParams?: boolean
  showSearchSummary?: boolean
}

export function SectionPlaceholderPage({
  eyebrow,
  title,
  accent,
  description,
  showParams = false,
  showSearchSummary = false,
}: SectionPlaceholderPageProps) {
  const { slug } = useParams()
  const [searchParams] = useSearchParams()

  const headingAccent =
    showParams && slug
      ? `${slug.charAt(0).toUpperCase()}${slug.slice(1).replaceAll('-', ' ')}.`
      : accent

  const activeFilters = showSearchSummary
    ? [...searchParams.entries()].filter(([, value]) => Boolean(value))
    : []

  return (
    <section className="atlas-container py-20 lg:py-28">
      <div className="max-w-3xl">
        <div className="atlas-cap">{eyebrow}</div>
        <h1 className="mt-5 mb-6 text-5xl leading-[0.96] tracking-[-2.5px] text-body-ink sm:text-7xl lg:text-[92px]">
          {title} <i className="text-terracotta">{headingAccent}</i>
        </h1>
        <p className="max-w-2xl text-lg text-muted-ink">{description}</p>

        {activeFilters.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {activeFilters.map(([key, value]) => (
              <span
                key={key}
                className="rounded-full border border-gold-brass bg-cream-soft px-4 py-2 text-sm font-bold text-body-ink"
              >
                <span className="uppercase tracking-[1.4px] text-terracotta">{key}:</span> {value}
              </span>
            ))}
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink to={ROUTES.home} variant="gold">
            Back to home
            <ArrowRightIcon />
          </ButtonLink>
          <ButtonLink to={ROUTES.contact} variant="outline">
            Contact {COMPANY.brandName}
            <ArrowRightIcon />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
