import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionHeading from "../../../components/ui/SectionHeading";
import { TONES } from "../../../utils/sectionTones";

/** The group's core services, one card each. */
const CapabilityGrid = ({ core }) => (
  <section
    id="coverage"
    className={`py-16 scroll-mt-48 ${TONES.blue}`}
  >
    <div className="container">
      <SectionHeading eyebrow="Scope" title={core.title} lead={core.lead} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-5">
        {core.items.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: (index % 3) * 0.07 }}
            className="h-full p-6 transition-all duration-300 border bg-surfaceLight dark:bg-surfaceDark border-borderLight dark:border-borderDark rounded-2xl hover:border-brandAccent hover:shadow-lg"
          >
            <span className="flex items-center justify-center w-8 h-8 mb-4 rounded-full bg-brandAccent/15">
              <Check className="w-4 h-4 text-brandAccent" strokeWidth={3} />
            </span>
            <h3 className="mb-2 text-base font-bold leading-snug font-heading lg:text-lg text-brandDark dark:text-white">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-brandNavy/70 dark:text-white/60">
              {item.text}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default CapabilityGrid;
