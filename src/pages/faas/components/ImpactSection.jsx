import React from "react";
import { Check } from "lucide-react";
import SectionHeading from "../../../components/ui/SectionHeading";
import InlineCta from "./InlineCta";
import { TONES } from "../../../utils/sectionTones";

/** What changes for the business: the case, the gains and a call to action. */
const ImpactSection = ({ impact }) => (
  <section className={`py-16 ${TONES.gold}`}>
    <div className="container">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <SectionHeading eyebrow="Impact" title={impact.title} lead={impact.lead} />
        </div>
        <div className="lg:col-span-6">
          <ul className="space-y-4">
            {impact.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="flex items-center justify-center flex-shrink-0 w-6 h-6 rounded-full bg-brandAccent/15">
                  <Check className="w-3.5 h-3.5 text-brandAccent" strokeWidth={3} />
                </span>
                <span className="text-[15px] font-semibold leading-snug text-brandDark dark:text-white/85">
                  {point}
                </span>
              </li>
            ))}
          </ul>
          <p className="pt-5 mt-6 text-[15px] leading-relaxed border-t border-borderLight dark:border-borderDark text-brandNavy/70 dark:text-white/60">
            {impact.closing}
          </p>
        </div>
      </div>
      <InlineCta cta={impact.cta} />
    </div>
  </section>
);

export default ImpactSection;
