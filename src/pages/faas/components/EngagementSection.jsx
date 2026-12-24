import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "../../../components/ui/SectionHeading";
import { TONES } from "../../../utils/sectionTones";

/** The four working steps, from `process` in the page's content. */
const EngagementSection = ({ process }) => {
  return (
    <section className={`py-16 ${TONES.navy}`}>
    <div className="container">
      <SectionHeading
        eyebrow="Working together"
        title={process.title}
        lead={process.lead}
      />

      <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        {process.steps.map((step, index) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: (index % 4) * 0.07 }}
            className={`relative h-full p-6 pt-8 transition-colors duration-300 border bg-surfaceLight dark:bg-surfaceDark border-borderLight dark:border-borderDark rounded-2xl hover:border-brandAccent`}
          >
            <span className={`absolute top-0 flex items-center justify-center w-10 h-10 text-sm font-black -translate-y-1/2 border-4 rounded-full left-6 border-brandNavy bg-brandPrimary dark:bg-brandGold text-white dark:text-brandDark`}>
              {index + 1}
            </span>
            <h3 className="mb-2 text-base font-bold leading-snug font-heading lg:text-lg text-brandDark dark:text-white">
              {step.title}
            </h3>
            <p className="text-sm leading-relaxed text-brandNavy/70 dark:text-white/60">
              {step.text}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  </section>
  );
};

export default EngagementSection;
