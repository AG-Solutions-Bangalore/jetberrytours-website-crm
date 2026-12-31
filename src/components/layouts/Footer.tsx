import { Link } from 'react-router'
import { COMPANY, ROUTES } from '../../constants/company'
import { ArrowRightIcon, BrandMark } from '../ui/Icons'

interface FooterProps {
  onScrollToTop?: () => void
}

export function Footer({ onScrollToTop }: FooterProps) {
  const scrollToTop = () => {
    if (onScrollToTop) {
      onScrollToTop()
      return
    }
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  return (
    <footer className="relative z-10 border-t border-white/20 bg-forest bg-[radial-gradient(ellipse_at_90%_0,#285148,transparent_60%)] py-10 text-[15px] text-white sm:py-[47px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-7 px-[clamp(1rem,5vw,5.4rem)] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-6 xl:flex-nowrap xl:gap-5">
        <Link
          to={ROUTES.home}
          className="inline-flex shrink-0 items-center gap-[10px] text-white no-underline"
        >
          <BrandMark size={53} className="h-[44px] w-[44px] sm:h-[53px] sm:w-[53px]" />
          <div className="font-serif text-[25px] leading-none font-bold tracking-[-1px] sm:text-[29px]">
            {COMPANY.brandName}
            <small className="mt-1 block font-sans text-[9px] font-bold tracking-[3px] sm:text-[10px] sm:tracking-[3.8px]">
              {COMPANY.tagline}
            </small>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-cream-light sm:gap-x-8">
          {COMPANY.footerLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-inherit no-underline transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex w-full items-center justify-between gap-3 sm:w-auto xl:gap-5">
          <div className="flex flex-wrap items-center gap-2 text-[13.5px] text-cream-light/90 sm:text-[15px]">
            {COMPANY.legalLinks.map((item, idx) => (
              <span key={item.to} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">/</span>}
                <Link
                  to={item.to}
                  className="text-inherit no-underline transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-10 w-10 shrink-0 -rotate-90 cursor-pointer items-center justify-center rounded-full border border-white/45 bg-transparent text-white transition-colors hover:border-[#dce991] hover:bg-[#dce991] hover:text-[#153831] sm:h-[51px] sm:w-[51px]"
          >
            <ArrowRightIcon size={17} className="sm:h-[21px] sm:w-[21px]" />
          </button>
        </div>
      </div>
    </footer>
  )
}
