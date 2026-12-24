import React from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import DocSection from "./DocSection";
import { toTitleCase } from "../../../utils/titleCase";

/*
 * Sections shared by the product page and the pages under it, rendered from
 * `productsContent.js`. `to` is where a section's button goes: the product page
 * from a module, the module list on the product page itself.
 */

const BODY = "text-[15px] leading-relaxed text-gray-800 dark:text-white/80";
const H3 = "text-lg font-heading font-semibold leading-snug text-brandDark dark:text-white";

/** Router link, or a plain anchor for an in-page "#target". */
export const CtaLink = ({ to, className, children }) =>
  to.startsWith("#") ? (
    <a href={to} className={className}>{children}</a>
  ) : (
    <Link to={to} className={className}>{children}</Link>
  );

export const PRIMARY_BUTTON =
  "inline-flex items-center justify-center flex-shrink-0 px-5 py-2.5 text-sm font-semibold transition-colors rounded-md bg-brandPrimary dark:bg-brandGold text-white dark:text-brandDark hover:bg-brandNavy dark:hover:bg-brandAccent";

const InlineCta = ({ cta, to }) => (
  <div className="flex flex-col gap-4 p-5 mt-10 border-l-[3px] rounded-r-lg md:p-6 md:flex-row md:items-center md:justify-between md:gap-8 border-brandAccent bg-surfaceLight dark:bg-surfaceDark">
    <div>
      <p className={H3}>{cta.heading}</p>
      <p className={`mt-1.5 ${BODY}`}>{cta.text}</p>
    </div>
    <CtaLink to={to} className={PRIMARY_BUTTON}>{cta.button}</CtaLink>
  </div>
);

export const CoreSection = ({ core }) => (
  <DocSection id="capabilities" title={core.title} lead={core.lead}>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {core.items.map((item) => (
        <article
          key={item.title}
          className="p-5 border-t-[3px] rounded-b-lg border-brandAccent bg-[#F2F7FC] dark:bg-bgDark"
        >
          <h3 className={`mb-1.5 ${H3}`}>{toTitleCase(item.title)}</h3>
          <p className={BODY}>{item.text}</p>
        </article>
      ))}
    </div>
  </DocSection>
);

export const ImpactSection = ({ impact, to }) => (
  <DocSection id="why" title={impact.title} lead={impact.lead}>
    <ul className="space-y-3">
      {impact.points.map((point) => (
        <li key={point} className={`flex gap-2.5 ${BODY}`}>
          <Check
            className="flex-shrink-0 w-4 h-4 mt-1 text-brandPrimary dark:text-brandGold"
            strokeWidth={2.5}
          />
          {point}
        </li>
      ))}
    </ul>
    <p className={`mt-6 ${BODY}`}>{impact.closing}</p>
    <InlineCta cta={impact.cta} to={to} />
  </DocSection>
);

export const ChooseSection = ({ choose, expect, to }) => (
  <>
    <DocSection id="choosing" title={choose.title}>
      <p className={`font-medium ${BODY}`}>{choose.lead}</p>
      <p className={`mt-4 ${BODY}`}>{choose.text}</p>
    </DocSection>
    <DocSection id="what-to-expect" title={expect.title}>
      <p className={BODY}>{expect.lead}</p>
      <p className={`mt-4 ${BODY}`}>{expect.text}</p>
      <InlineCta cta={expect.cta} to={to} />
    </DocSection>
  </>
);

export const ProcessSection = ({ process }) => (
  <DocSection id="getting-started" title={process.title} lead={process.lead}>
    <ol className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
      {process.steps.map((step, index) => (
        <li key={step.title} className="flex gap-4">
          <span className="flex items-center justify-center flex-shrink-0 text-xs font-bold border rounded-full w-7 h-7 tabular-nums border-brandPrimary/40 dark:border-brandGold/40 text-brandPrimary dark:text-brandGold">
            {index + 1}
          </span>
          <div>
            <h3 className={`mb-1 ${H3}`}>{toTitleCase(step.title)}</h3>
            <p className={BODY}>{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  </DocSection>
);

export const WhySection = ({ why, to }) => (
  <DocSection id="why-riskman" title={why.title} lead={why.lead}>
    <div className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
      {why.items.map((item) => (
        <article key={item.title}>
          <h3 className={`flex items-start gap-2 mb-1.5 ${H3}`}>
            <Check
              className="flex-shrink-0 w-4 h-4 mt-1 text-brandPrimary dark:text-brandGold"
              strokeWidth={2.5}
            />
            {toTitleCase(item.title)}
          </h3>
          <p className={`pl-6 ${BODY}`}>{item.text}</p>
        </article>
      ))}
    </div>
    <InlineCta cta={why.cta} to={to} />
  </DocSection>
);
