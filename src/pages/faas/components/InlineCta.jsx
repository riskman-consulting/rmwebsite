import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/** Call to action inside a section: a question, one line of copy and a button. */
const InlineCta = ({ cta }) => (
  <div className="flex flex-col gap-5 p-6 mt-10 border-l-4 rounded-r-2xl md:p-8 md:flex-row md:items-center md:justify-between md:gap-10 border-brandAccent bg-brandPrimary/5 dark:bg-brandGold/5">
    <div className="max-w-3xl">
      <p className="text-lg font-bold leading-snug font-heading md:text-xl text-brandDark dark:text-white">
        {cta.heading}
      </p>
      <p className="mt-2 text-[15px] leading-relaxed text-brandNavy/70 dark:text-white/60">
        {cta.text}
      </p>
    </div>
    <Link
      to="/contact"
      className="inline-flex items-center justify-center flex-shrink-0 gap-2 px-6 py-3.5 text-sm font-black tracking-wide uppercase transition-all duration-200 rounded-full bg-brandPrimary dark:bg-brandGold text-white dark:text-brandDark hover:opacity-90"
    >
      {cta.button}
      <ArrowRight className="w-4 h-4" />
    </Link>
  </div>
);

export default InlineCta;
