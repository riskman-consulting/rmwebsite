import React from "react";
import InlineCta from "./InlineCta";
import { TONES } from "../../../utils/sectionTones";

/** Buying guidance: how to choose a provider, and what to expect from one. */
const ChooseSection = ({ choose, expect }) => (
  <section className={`py-16 ${TONES.white}`}>
    <div className="container">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 md:gap-6">
        {[choose, expect].map((block) => (
          <article
            key={block.title}
            className="h-full p-6 border md:p-8 bg-surfaceLight dark:bg-surfaceDark border-borderLight dark:border-borderDark rounded-2xl"
          >
            <h2 className="text-xl font-bold leading-tight font-heading md:text-2xl text-brandDark dark:text-white">
              {block.title}
            </h2>
            <p className="mt-4 text-[15px] font-semibold leading-relaxed text-brandDark/85 dark:text-white/80">
              {block.lead}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-brandNavy/70 dark:text-white/60">
              {block.text}
            </p>
          </article>
        ))}
      </div>
      {expect.cta && <InlineCta cta={expect.cta} />}
    </div>
  </section>
);

export default ChooseSection;
