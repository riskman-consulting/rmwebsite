import React from "react";
import { Helmet } from "react-helmet-async";

/** Head tags for a FAAS page. generate-meta bakes the same ones at build time. */
const FaasHelmet = ({ content, path }) => {
  const canonical = `https://www.riskman.in${path}`;
  return (
    <Helmet>
      <title>{content.seoTitle}</title>
      <meta name="description" content={content.seoDescription} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={content.seoTitle} />
      <meta property="og:description" content={content.seoDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
    </Helmet>
  );
};

export default FaasHelmet;
