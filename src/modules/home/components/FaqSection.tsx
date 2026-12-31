import { ButtonLink } from '../../../components/ui/Button'
import { Eyebrow } from '../../../components/ui/Eyebrow'
import { ArrowRightIcon } from '../../../components/ui/Icons'
import { ROUTES } from '../../../constants/company'
import { HOME_FAQS } from '../api/homeData'
import { useScrollReveal } from '../hook/useCardTilt'

export function FaqSection() {
  const headingRef = useScrollReveal<HTMLHeadingElement>()

  return (
    <section aria-labelledby="faq-heading" className="py-[76px]">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-[clamp(1.25rem,6vw,5.4rem)] lg:grid-cols-2 lg:gap-10">
        <div>
          <Eyebrow>Field notes</Eyebrow>
          <h2
            id="faq-heading"
            ref={headingRef}
            className="mt-5 mb-7 font-serif text-[clamp(2.5rem,4.5vw,65px)] leading-[0.98] tracking-[-2px] text-body-ink"
          >
            Before <i className="text-terracotta">you go</i>
          </h2>
          <ButtonLink to={ROUTES.help} variant="outline">
            All questions
            <ArrowRightIcon />
          </ButtonLink>
        </div>

        <div>
          {HOME_FAQS.map((item) => (
            <details key={item.id} className="atlas-details border-b border-[#7f968853]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[22px] font-bold text-body-ink transition-colors hover:text-[#b48245]">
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
