import { ButtonLink } from '../../../components/ui/Button'
import { Eyebrow } from '../../../components/ui/Eyebrow'
import { ArrowRightIcon } from '../../../components/ui/Icons'
import { ROUTES } from '../../../constants/company'
import { HOME_FAQS } from '../api/homeData'
import { useScrollReveal } from '../hook/useCardTilt'

export function FaqSection() {
  const headingRef = useScrollReveal<HTMLHeadingElement>()

  return (
    <section aria-labelledby="faq-heading" className="py-14 sm:py-16 lg:py-[76px]">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-[clamp(1rem,5vw,5.4rem)] lg:grid-cols-2 lg:gap-10">
        <div>
          <Eyebrow>Field notes</Eyebrow>
          <div className="mt-3 flex flex-nowrap items-center justify-between gap-3 sm:mt-5 lg:block">
            <h2
              id="faq-heading"
              ref={headingRef}
              className="m-0 min-w-0 truncate font-serif text-[clamp(1.65rem,6vw,65px)] leading-[1.02] tracking-[-0.8px] text-body-ink sm:leading-[0.98] sm:tracking-[-2px] lg:mb-7"
            >
              Before <i className="text-terracotta">you go</i>
            </h2>
            <ButtonLink to={ROUTES.help} variant="outline" size="responsive" className="shrink-0">
              All questions
              <ArrowRightIcon size={16} className="sm:h-[21px] sm:w-[21px]" />
            </ButtonLink>
          </div>
        </div>

        <div>
          {HOME_FAQS.map((item) => (
            <details key={item.id} className="atlas-details border-b border-[#7f968853]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[16px] font-bold text-body-ink transition-colors hover:text-[#b48245] sm:py-[22px] sm:text-[17px]">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="faq-plus shrink-0 text-[20px] leading-none transition-transform duration-200"
                >
                  ＋
                </span>
              </summary>
              <p className="m-0 mb-[22px] max-w-[60ch] text-muted-ink">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
