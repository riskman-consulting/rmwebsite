import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ModuleBreadcrumb from "./ModuleBreadcrumb";
import { toTitleCase } from "../../../utils/titleCase";
import { PRIMARY_BUTTON } from "./ContentSections";
import { HERO_TONE } from "../../../utils/sectionTones";

/**
 * Module hero — breadcrumb, name, one-line positioning, the overview, two
 * calls to action and a short "at a glance" table. The "On this page" links
 * below act as the page's contents.
 *
 * `belowVideoHero`: the module has Sanity videos, so ModuleVideos opens the
 * page instead. That section owns the breadcrumb, so this one drops it and
 * uses the smaller title size. The title stays the page's h1 either way: it
 * names the software category ("… Software") people search for, while the
 * video title is generic.
 *
 * `content`: the page's entry in productsContent.js, which supplies the title,
 * the intro and the first button. Without one they come from `mod`.
 */
const ModuleHero = ({ product, mod, content, sections, belowVideoHero = false }) => {

  return (
    <section className={HERO_TONE}>
      <div
        className={`container pb-10 md:pb-14 ${
          belowVideoHero ? "pt-10 md:pt-14" : "pt-6 md:pt-8"
        }`}
      >
        {!belowVideoHero && <ModuleBreadcrumb product={product} mod={mod} />}

        <div className="grid items-start grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h1
              className={` text-brandDark dark:text-white ${
                belowVideoHero
                  ? "text-2xl lg:text-[1.75rem] font-heading font-bold leading-tight"
                  : "text-[1.75rem] md:text-[2rem] xl:text-[2.5rem] font-heading font-bold leading-[1.15]"
              }`}
            >
              {content?.headline || mod.heading || mod.name}
            </h1>

            {!content && mod.tagline && (
              <p className="mt-3 max-w-[62ch] text-base font-medium leading-snug [text-wrap:balance] text-brandPrimary dark:text-brandGold">
                {mod.tagline}
              </p>
            )}

            <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-gray-600 dark:text-white/70">
              {content?.intro || mod.overview}
            </p>

            <div className="flex flex-col gap-3 mt-7 sm:flex-row sm:items-center">
              <Link to={content ? product.path : "/contact"} className={PRIMARY_BUTTON}>
                {content?.button || "Request a Demo"}
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-semibold transition-colors text-brandPrimary dark:text-brandGold hover:underline underline-offset-4"
              >
                {content ? "Request a Demo" : "Talk to a Specialist"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {mod.atAGlance && <aside className="lg:col-span-5 lg:pt-2">
            <h2 className="mb-3 text-sm font-semibold text-brandNavy/60 dark:text-white/50">
              At a Glance
            </h2>
            <dl className="border-t divide-y border-borderLight dark:border-borderDark divide-borderLight dark:divide-borderDark">
              {mod.atAGlance.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 py-3"
                >
                  <dt className="text-sm text-brandNavy/60 dark:text-white/50">
                    {toTitleCase(row.label)}
                  </dt>
                  <dd className="text-sm font-semibold leading-snug text-brandDark dark:text-white/85">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>}
        </div>

        <nav
          aria-label="On this page"
          className="flex flex-wrap items-baseline mt-10 text-sm gap-x-5 gap-y-2 md:mt-12"
        >
          <span className="text-brandNavy/50 dark:text-white/40">On this page:</span>
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="font-medium transition-colors text-brandNavy/80 dark:text-white/70 hover:text-brandPrimary dark:hover:text-brandGold hover:underline underline-offset-4"
            >
              {section.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
};

export default ModuleHero;
