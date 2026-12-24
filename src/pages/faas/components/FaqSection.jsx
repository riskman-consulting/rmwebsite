import React from "react";
import { Plus } from "lucide-react";
import SectionHeading from "../../../components/ui/SectionHeading";
import { TONES } from "../../../utils/sectionTones";

/**
 * Questions as native disclosure rows, so every answer is in the prerendered
 * HTML. generate-meta marks the same list up as FAQPage.
 */
const FaqSection = ({ faqs }) => (
  <section id="faqs" className={`py-16 scroll-mt-48 ${TONES.white}`}>
    <div className="container">
      <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" />
      <div className="border-t divide-y border-borderLight dark:border-borderDark divide-borderLight dark:divide-borderDark">
        {faqs.map((faq, index) => (
          <details key={faq.q} open={index === 0} className="group">
            <summary className="flex items-start justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-bold leading-snug transition-colors font-heading lg:text-lg text-brandDark dark:text-white group-hover:text-brandPrimary dark:group-hover:text-brandGold">
                {faq.q}
              </h3>
              <Plus
                aria-hidden="true"
                className="flex-shrink-0 w-5 h-5 mt-0.5 transition-transform duration-200 text-brandNavy/50 dark:text-white/50 group-open:rotate-45"
              />
            </summary>
            <p className="pb-5 pr-9 -mt-1 max-w-4xl text-[15px] leading-relaxed text-brandNavy/70 dark:text-white/60">
              {faq.a}
            </p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FaqSection;
