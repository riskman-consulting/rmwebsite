import React from "react";
import HeroSection from "./HeroSection";
import ServiceGroupsSection from "./ServiceGroupsSection";
import FaasHelmet from "./components/FaasHelmet";
import ImpactSection from "./components/ImpactSection";
import ChooseSection from "./components/ChooseSection";
import EngagementSection from "./components/EngagementSection";
import WhySection from "./components/WhySection";
import FaqSection from "./components/FaqSection";
import CTASection from "./CTASection";
import { FAAS_BASE_PATH } from "./faasData";
import { FAAS_OVERVIEW as content } from "./faasContent";

const FAASPage = () => (
  <div className="min-h-screen bg-bgLight dark:bg-bgDark">
    <FaasHelmet content={content} path={FAAS_BASE_PATH} />

    <HeroSection />
    <ServiceGroupsSection />
    <ImpactSection impact={content.impact} />
    <ChooseSection choose={content.choose} expect={content.expect} />
    <EngagementSection process={content.process} />
    <WhySection why={content.why} />
    <FaqSection faqs={content.faqs} />
    <CTASection
      heading={content.final.heading}
      body={content.final.text}
      button={content.final.button}
    />
  </div>
);

export default FAASPage;
