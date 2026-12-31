import { ButtonLink } from '../../../components/ui/Button'
import { ArrowRightIcon } from '../../../components/ui/Icons'
import { ROUTES } from '../../../constants/company'
import { HOME_FAQS } from '../api/homeData'
import { useScrollReveal } from '../hook/useCardTilt'

export function FaqSection() {
  const headingRef = useScrollReveal<HTMLHeadingElement>()

  return (
    <section className="py-[76px]" aria-labelledby="faq-heading">
      <div className="atlas-container grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-10">
        <div>
          <div className="atlas-cap">Field notes</div>
          <h2
            id="faq-heading"
            ref={headingRef}
            className="atlas-reveal mt-5 mb-7 text-[clamp(2.5rem,4.5vw,65px)] leading-[0.98] tracking-[-2px] text-body-ink"
          >
            Before <i className="text-terracotta">you go</i>
          </h2>
          <ButtonLink to={ROUTES.help} variant="outline">
            All questions
            <ArrowRightIcon />
          </ButtonLink>
        </div>

        <div className="atlas-accordion">
          {HOME_FAQS.map((item) => (
            <details key={item.id}>
              <summary>
                <span>{item.question}</span>
                <span className="faq-plus" aria-hidden="true">
                  ＋
                </span>
              </summary>
              <p className="faq-answer">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
