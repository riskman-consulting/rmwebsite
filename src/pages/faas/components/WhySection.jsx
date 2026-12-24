import React from "react";
import SectionHeading from "../../../components/ui/SectionHeading";
import InlineCta from "./InlineCta";
import { TONES } from "../../../utils/sectionTones";

/** Why RiskMan: four reasons and a call to action. */
const WhySection = ({ why }) => (
  <section className={`py-16 ${TONES.gold}`}>
    <div className="container">
      <SectionHeading eyebrow="Why RiskMan" title={why.title} lead={why.lead} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-5">
        {why.items.map((item) => (
          <article
            key={item.title}
            className="h-full p-6 border-t-4 border-brandAccent bg-surfaceLight dark:bg-surfaceDark rounded-b-2xl"
          >
            <h3 className="mb-2 text-base font-bold leading-snug font-heading lg:text-lg text-brandDark dark:text-white">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-brandNavy/70 dark:text-white/60">
              {item.text}
            </p>
          </article>
        ))}
      </div>
      <InlineCta cta={why.cta} />
    </div>
  </section>
);

export default WhySection;
