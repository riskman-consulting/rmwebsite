/**
 * Section backgrounds for the FAAS and product pages, so a long page moves
 * between colours the way the home page does instead of staying one shade.
 *
 * `navy` carries the `dark` class: everything inside it takes its dark-mode
 * colours, so text, cards and buttons stay readable in light mode too.
 */
export const TONES = {
  page: "bg-bgLight dark:bg-bgDark",
  white: "bg-surfaceLight dark:bg-surfaceDark",
  blue: "bg-[#E6F0FA] dark:bg-[#00264D]",
  gold: "bg-[#FFF6DB] dark:bg-[#10263B]",
  navy: "dark bg-gradient-to-br from-brandDark via-brandNavy to-brandDark",
};

/** Navy hero with a gold glow, matching the home page hero. */
export const HERO_TONE =
  "dark bg-[radial-gradient(55%_90%_at_88%_0%,rgba(255,184,0,0.16),transparent_60%),linear-gradient(115deg,#001122,#003366_60%,#001F3F)]";
