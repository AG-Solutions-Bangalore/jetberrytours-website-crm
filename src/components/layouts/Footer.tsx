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
    <footer className="relative z-10 border-t border-white/20 bg-forest bg-[radial-gradient(ellipse_at_90%_0,#285148,transparent_60%)] py-[47px] text-[15px] text-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-8 px-[clamp(1.25rem,6vw,5.4rem)] lg:flex-row lg:items-center lg:gap-5">
        <Link
          to={ROUTES.home}
          className="inline-flex items-center gap-[10px] text-white no-underline"
        >
          <BrandMark size={53} />
          <div className="font-serif text-[29px] leading-none font-bold tracking-[-1px]">
            {COMPANY.brandName}
            <small className="mt-1 block font-sans text-[10px] font-bold tracking-[3.8px]">
              {COMPANY.tagline}
            </small>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-cream-light">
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

        <div className="flex flex-wrap items-center gap-2 text-cream-light/90">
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
          className="inline-flex h-[51px] w-[51px] shrink-0 -rotate-90 cursor-pointer items-center justify-center rounded-full border border-white/45 bg-transparent text-white transition-colors hover:border-[#dce991] hover:bg-[#dce991] hover:text-[#153831]"
        >
          <ArrowRightIcon />
        </button>
      </div>
    </footer>
  )
}
