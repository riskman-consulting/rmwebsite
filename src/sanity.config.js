import { createElement } from "react";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { table } from "@sanity/table";

import { projectId, dataset, apiVersion } from "./sanity/env";
import { schemaTypes } from "./sanity/schemaTypes";
import { OptimizedImageInput } from "./sanity/components/OptimizedImageInput";
import { BlogTableInput } from "./sanity/components/BlogTableInput";
import { BarChartIcon } from "@sanity/icons";
import { AnalyticsTool } from "./sanity/tools/analytics/AnalyticsTool";

// Document types that should exist only once (no "create new" / delete)
// Only these two exist in the dataset under a fixed document id.
const singletonTypes = new Set(["homePage", "aboutPage"]);

// Actions allowed on singleton documents
const singletonActions = new Set(["publish", "discardChanges", "restore"]);

// Types rendered by their own list item below, so they are not repeated in the fallback list
const customListedTypes = [
  "leader",
  "contactPerson",
  "event",
  "upcomingEvent",
  "photo",
  "engagement",
  "mediaFolder",
  "mediaAsset",
  "moduleVideo",
];

export default defineConfig({
  name: "default",
  title: "RiskMan Studio",
  basePath: "/cms",

  projectId,
  dataset,
  apiVersion,

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // ---------- Singleton pages ----------
            S.listItem()
              .title("Home Page")
              .id("homePage")
              .icon(() => "🏠")
              .child(S.document().schemaType("homePage").documentId("homePage")),
            S.listItem()
              .title("About Page")
              .id("aboutPage")
              .icon(() => "ℹ️")
              .child(S.document().schemaType("aboutPage").documentId("aboutPage")),
            S.divider(),

            // ---------- People ----------
            S.listItem()
              .title("Team Members")
              .icon(() => "👥")
              .schemaType("leader")
              .child(S.documentTypeList("leader").title("All Team Members")),
            S.listItem()
              .title("Contact Page People")
              .icon(() => "📍")
              .schemaType("contactPerson")
              .child(
                S.documentTypeList("contactPerson")
                  .title("Contact Page People")
                  .defaultOrdering([{ field: "order", direction: "asc" }])
              ),

            S.divider(),

            // ---------- Events & media ----------
            S.listItem()
              .title("Events & Galleries")
              .icon(() => "📸")
              .schemaType("event")
              .child(S.documentTypeList("event").title("All Events")),
            S.listItem()
              .title("Upcoming Events")
              .icon(() => "⏳")
              .schemaType("upcomingEvent")
              .child(S.documentTypeList("upcomingEvent").title("All Upcoming Events")),
            S.listItem()
              .title("Moments That Matter")
              .icon(() => "✨")
              .schemaType("photo")
              .child(S.documentTypeList("photo").title("All Photos")),
            S.listItem()
              .title("Global Engagements")
              .icon(() => "🌏")
              .schemaType("engagement")
              .child(S.documentTypeList("engagement").title("All Engagements")),

            S.divider(),

            // ---------- Media library ----------
            S.listItem()
              .title("Media Folders")
              .icon(() => "📁")
              .schemaType("mediaFolder")
              .child(S.documentTypeList("mediaFolder").title("All Media Folders")),
            S.listItem()
              .title("Media Assets")
              .icon(() => "🖼️")
              .schemaType("mediaAsset")
              .child(S.documentTypeList("mediaAsset").title("All Media Assets")),

            S.divider(),

            // ---------- Products ----------
            S.listItem()
              .title("Module Videos")
              .icon(() => "🎬")
              .schemaType("moduleVideo")
              .child(S.documentTypeList("moduleVideo").title("All Module Videos")),

            S.divider(),

            // ---------- Everything else ----------
            ...S.documentTypeListItems().filter((listItem) => {
              const id = listItem.getId() || "";
              return !singletonTypes.has(id) && !customListedTypes.includes(id);
            }),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
    table(),
  ],

  // Analytics first, so it is the page /cms opens on
  tools: (prev) => [
    { name: "analytics", title: "Analytics", icon: BarChartIcon, component: AnalyticsTool },
    ...prev,
  ],

  // Every image field and image gallery: new uploads are converted to WebP
  // (and scaled down) automatically; older images get a "Convert to WebP"
  // button. All other fields render unchanged.
  form: {
    components: {
      // Tables use our own editor (keeps focus after switching windows,
      // multi-line cells, paste from Excel/Word); see BlogTableInput.
      input: (props) =>
        createElement(props.schemaType?.name === "table" ? BlogTableInput : OptimizedImageInput, props),
    },
  },

  schema: {
    types: schemaTypes,
    // Hide singletons from the global "New document" menu
    templates: (templates) =>
      templates.filter((template) => !singletonTypes.has(template.schemaType)),
  },

  document: {
    // Singletons can only be published / reverted, never created or deleted
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(({ action }) => action && singletonActions.has(action))
        : input,
  },
});
