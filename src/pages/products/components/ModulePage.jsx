import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { PRODUCTS, getModule } from "../productsData";
import { moduleSeo } from "../productsSeo";
import { GRC_CONTENT } from "../productsContent";
import { useModuleVideoStore } from "../../../store/moduleVideo";
import ModuleHero from "./ModuleHero";
import ModuleChallenges from "./ModuleChallenges";
import ModuleAlsoKnownAs from "./ModuleAlsoKnownAs";
import ModuleCapabilities from "./ModuleCapabilities";
import ModuleScreens from "./ModuleScreens";
import ModuleVideos from "./ModuleVideos";
import ModuleLifecycle from "./ModuleLifecycle";
import ModuleFlow from "./ModuleFlow";
import ModuleOutputs from "./ModuleOutputs";
import ModuleRoles from "./ModuleRoles";
import ModuleFaqs from "./ModuleFaqs";
import ModuleCta from "./ModuleCta";
import RelatedModules from "./RelatedModules";
import {
  CoreSection,
  ImpactSection,
  ChooseSection,
  ProcessSection,
  WhySection,
} from "./ContentSections";

const product = PRODUCTS[0];

/**
 * Jump links in the hero, in the order the sections appear. The screens link
 * only appears for modules that carry screens. Videos get no link: when a
 * module has them they open the page, above these links.
 */
const buildSections = (mod, content) => [
  ...(content ? [] : [{ id: "why", label: "The Challenge" }]),
  { id: "capabilities", label: "Capabilities" },
  ...(mod.screens?.length ? [{ id: "screens", label: "Screens" }] : []),
  ...(content
    ? [
        { id: "why", label: "Impact" },
        { id: "choosing", label: "How to Choose" },
      ]
    : []),
  ...(mod.lifecycle || mod.flow ? [{ id: "how-it-works", label: "How It Works" }] : []),
  ...(content ? [{ id: "getting-started", label: "Working Process" }] : []),
  ...(mod.deliverables ? [{ id: "outputs", label: "Outputs" }] : []),
  ...(mod.roles ? [{ id: "who", label: "Roles" }] : []),
  ...(content ? [{ id: "why-riskman", label: "Why RiskMan" }] : []),
  { id: "faqs", label: "FAQs" },
  ...(mod.alsoKnownAs?.terms?.length ? [{ id: "also-known-as", label: "Also Known As" }] : []),
];

/**
 * Shared shell for every page under RiskMan GRC. Each route file is a thin
 * wrapper passing its slug, so the pages stay in step and a content change only
 * has to happen in the data files: `productsContent.js` for the page copy,
 * `productsData.js` for screens, process flow, outputs and roles. A module with
 * no entry in `productsContent.js` (ERM) takes all of its copy from
 * `productsData.js`; a module with no screens skips that section.
 */
const ModulePage = ({ slug }) => {
  const mod = getModule(product.slug, slug);
  const videos = useModuleVideoStore((state) => state.videosByModule[slug]);
  const fetchModuleVideos = useModuleVideoStore((state) => state.fetchModuleVideos);

  // Videos come from Sanity and are optional — until they load, or if the
  // module has none, the page renders without the section.
  useEffect(() => {
    if (mod) fetchModuleVideos(slug);
  }, [mod, slug, fetchModuleVideos]);

  if (!mod) return null;

  const hasVideos = videos?.length > 0;
  const content = GRC_CONTENT[slug];

  // Same tags generate-meta bakes into this route's static HTML
  const seo = moduleSeo(product, mod);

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

      {/* A module with Sanity videos opens on them — the video is the hero */}
      {hasVideos && <ModuleVideos product={product} mod={mod} videos={videos} />}
      <ModuleHero
        product={product}
        mod={mod}
        content={content}
        sections={buildSections(mod, content)}
        belowVideoHero={hasVideos}
      />
      {content ? (
        <CoreSection core={content.core} />
      ) : (
        <>
          <ModuleChallenges mod={mod} />
          <ModuleCapabilities mod={mod} />
        </>
      )}
      {mod.screens?.length > 0 && <ModuleScreens mod={mod} />}
      {content && (
        <>
          <ImpactSection impact={content.impact} to={product.path} />
          <ChooseSection choose={content.choose} expect={content.expect} to={product.path} />
        </>
      )}
      {/* A module with a detailed `flow` shows it in place of the short step list */}
      {mod.flow?.length > 0 && <ModuleFlow mod={mod} />}
      {!mod.flow?.length && mod.lifecycle && <ModuleLifecycle mod={mod} />}
      {content && <ProcessSection process={content.process} />}
      {mod.deliverables && <ModuleOutputs mod={mod} />}
      {mod.roles && <ModuleRoles mod={mod} />}
      {content && <WhySection why={content.why} to={product.path} />}
      <ModuleFaqs mod={content || mod} />
      <ModuleAlsoKnownAs mod={mod} />
      <ModuleCta mod={mod} final={content?.final} to={product.path} />
      <RelatedModules product={product} currentSlug={mod.slug} />
    </div>
  );
};

export default ModulePage;
