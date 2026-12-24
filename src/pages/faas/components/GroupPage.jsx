import React from "react";
import GroupHero from "./GroupHero";
import CapabilityGrid from "./CapabilityGrid";
import ImpactSection from "./ImpactSection";
import ChooseSection from "./ChooseSection";
import EngagementSection from "./EngagementSection";
import WhySection from "./WhySection";
import FaqSection from "./FaqSection";
import RelatedGroups from "./RelatedGroups";
import FaasHelmet from "./FaasHelmet";
import CTASection from "../CTASection";
import { getFaasGroup } from "../faasData";
import { FAAS_CONTENT } from "../faasContent";

/**
 * Shared shell for every FAAS group page. Each group's route file is a thin
 * wrapper that passes its slug, so the six pages stay in step and a content
 * change only has to happen in `faasContent.js`.
 */
const GroupPage = ({ slug }) => {
  const group = getFaasGroup(slug);
  const content = FAAS_CONTENT[slug];

  if (!group || !content) return null;

  return (
    <div className="min-h-screen bg-bgLight dark:bg-bgDark">
      <FaasHelmet content={content} path={group.path} />

      <GroupHero group={group} content={content} />
      <CapabilityGrid core={content.core} />
      <ImpactSection impact={content.impact} />
      <ChooseSection choose={content.choose} expect={content.expect} />
      <EngagementSection process={content.process} />
      <WhySection why={content.why} />
      <FaqSection faqs={content.faqs} />
      <RelatedGroups currentSlug={group.slug} />
      <CTASection
        heading={`Talk to Us About ${group.title}`}
        body={content.final.text}
        button={content.final.button}
      />
    </div>
  );
};

export default GroupPage;
