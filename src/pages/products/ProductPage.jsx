import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PRODUCTS, getModule } from "./productsData";
import { GRC_CONTENT } from "./productsContent";
import { productSeo } from "./productsSeo";
import DocSection from "./components/DocSection";
import ModuleCta from "./components/ModuleCta";
import ModuleFaqs from "./components/ModuleFaqs";
import ModuleAlsoKnownAs from "./components/ModuleAlsoKnownAs";
import {
  ImpactSection,
  ChooseSection,
  ProcessSection,
  WhySection,
  PRIMARY_BUTTON,
} from "./components/ContentSections";

// Real product screens for the hero: a testing project behind, the action
// tracker in front
import heroBack from "../../assets/products/riskman-grc/control-testing/project-dashboard.webp";
import heroFront from "../../assets/products/riskman-grc/atr/dashboard-01-analytics.webp";
import { toTitleCase } from "../../utils/titleCase";
import { HERO_TONE } from "../../utils/sectionTones";

const product = PRODUCTS[0];
const seo = productSeo(product);
const content = GRC_CONTENT.overview;

const FACTS = [
  { value: String(product.modules.length), label: "modules" },
  { value: "1", label: "platform for audit, risk and compliance" },
  { value: "0", label: "spreadsheets to reconcile" },
];

const ROLES = [
  { role: "Chief Audit Executive and internal audit", text: "Plan audits on a risk basis, execute audits and testing, and report to the Audit Committee." },
  { role: "CFO, controllers and SOX / IFC teams", text: "Test internal financial controls across entities and complete the file within the reporting timetable." },
  { role: "Chief Risk Officer and risk owners", text: "Maintain a current risk register throughout the year, with named owners and mitigation plans." },
  { role: "Company Secretary and compliance", text: "Maintain board-approved policies with their versions, approvals and acknowledgements." },
  { role: "Process and control owners", text: "Respond to requests, upload evidence and close their actions from a single workspace." },
];

// The CTA reads `shortName` from a module; the product has one too
const ctaFor = { shortName: product.shortName };

const HeroImage = () => (
  <div className="relative">
    <div className="overflow-hidden border rounded-lg shadow-sm bg-surfaceLight border-borderLight dark:border-borderDark">
      <img
        src={heroBack}
        alt="RiskMan GRC control testing project showing controls in scope, testing progress, pass rate and open findings"
        width="1596"
        height="922"
        fetchpriority="high"
        className="block w-full h-auto"
      />
    </div>
    {/* Second screen overlaps the first from lg up; hidden on small screens */}
    <div className="absolute hidden w-[58%] overflow-hidden border rounded-lg shadow-lg lg:block -bottom-10 -left-8 bg-surfaceLight border-borderLight dark:border-borderDark">
      <img
        src={heroFront}
        alt="RiskMan GRC action tracker with total, open and overdue actions and the closure rate"
        width="1812"
        height="862"
        loading="lazy"
        className="block w-full h-auto"
      />
    </div>
  </div>
);

const ProductPage = () => {
  return (
    <div className="min-h-screen bg-bgLight dark:bg-bgDark">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={seo.canonical} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={seo.canonical} />
        <meta property="og:type" content="website" />
        {/* JSON-LD is baked into the static HTML by generate-meta; adding
            it here too would give crawlers every schema twice. */}
      </Helmet>

      {/* Intro */}
      <section className={HERO_TONE}>
        <div className="container py-12 md:py-16 lg:pb-20">
          <div className="grid items-center grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="mb-3 text-sm text-brandNavy/55 dark:text-white/45">Products</p>
              <h1 className="text-[1.75rem] md:text-[2rem] xl:text-[2.5rem] font-heading font-bold leading-tight text-brandDark dark:text-white">
                {content.headline}
              </h1>
              <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-gray-600 dark:text-white/70">
                {content.intro}
              </p>

              <dl className="grid grid-cols-3 gap-4 mt-7 max-w-md">
                {FACTS.map((fact) => (
                  <div key={fact.label} className="pl-3 border-l-2 border-brandAccent">
                    <dt className="sr-only">{fact.label}</dt>
                    <dd>
                      <span className="block text-2xl font-bold text-brandDark dark:text-white">{fact.value}</span>
                      <span className="block text-xs leading-snug text-gray-600 dark:text-white/60">{fact.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-col gap-3 mt-8 sm:flex-row sm:items-center">
                <a href="#modules" className={PRIMARY_BUTTON}>
                  {content.button}
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-semibold transition-colors text-brandPrimary dark:text-brandGold hover:underline underline-offset-4"
                >
                  Request a Demo
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroImage />
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <DocSection id="modules" wide title={content.core.title} lead={content.core.lead}>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.core.items.map((item) => {
            const Icon = getModule(product.slug, item.slug).icon;
            return (
              <li key={item.slug}>
                <Link
                  to={`${product.path}/${item.slug}`}
                  className="flex flex-col h-full p-5 transition-all duration-200 border rounded-xl group bg-surfaceLight dark:bg-surfaceDark border-borderLight dark:border-borderDark hover:border-brandAccent hover:shadow-lg"
                >
                  <span className="flex items-center justify-center w-12 h-12 mb-4 transition-colors rounded-xl bg-brandPrimary text-brandAccent group-hover:bg-brandAccent group-hover:text-brandDark">
                    <Icon aria-hidden="true" className="w-6 h-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="text-base font-semibold leading-snug font-heading text-brandDark dark:text-white">{item.title}</h3>
                  <p className="mt-2 mb-4 text-sm leading-relaxed text-gray-800 dark:text-white/80">{item.text}</p>
                  <span className="inline-flex items-center gap-1.5 mt-auto text-sm font-semibold text-brandPrimary dark:text-brandGold">
                    View module
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </DocSection>

      <ImpactSection impact={content.impact} to="#modules" />
      <ChooseSection choose={content.choose} expect={content.expect} to="#modules" />
      <ProcessSection process={content.process} />
      <WhySection why={content.why} to="#modules" />

      {/* Who */}
      <DocSection id="who" title="Who it is for" lead="Each team works in its own module while sharing a single, consistent record.">
        <dl className="border-t divide-y border-borderLight dark:border-borderDark divide-borderLight dark:divide-borderDark">
          {ROLES.map((r) => (
            <div key={r.role} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6">
              <dt className="text-base font-heading font-semibold leading-snug text-brandDark dark:text-white">{toTitleCase(r.role)}</dt>
              <dd className="text-[15px] leading-relaxed text-gray-800 dark:text-white/80">{r.text}</dd>
            </div>
          ))}
        </dl>
      </DocSection>

      <ModuleFaqs mod={content} />
      <ModuleAlsoKnownAs mod={product} />

      <ModuleCta mod={ctaFor} final={content.final} to="#modules" />
    </div>
  );
};

export default ProductPage;
