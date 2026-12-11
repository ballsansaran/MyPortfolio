import { Company, EXHIBITIONS } from "@/components/gallery/content";

// Dates and employer names follow the portfolio; descriptions are edited for a one-page CV.
const summaries: Record<Company, string> = {
  [Company.BIG_C]:
    "Built retail order and fulfillment workflows, product substitution and promotion handling. Integrated receipt and billing actions, updated order PDFs, expanded unit tests and collaborated with QA on feature verification.",
  [Company.GOTHER_SEO]:
    "Built responsive flight booking flows, campaign carousels and pre-booking validation with React and Next.js. Improved LCP through bundle optimization.",
  [Company.LUCA_BLOCK]:
    "Delivered ERP job tracking, packaging e-commerce with interactive 3D previews, and AI article and chat applications. Turned Figma designs into responsive pages and mentored interns and junior developers.",
  [Company.TIK_SYSTEMS]:
    "Developed flight booking experiences supporting seat selection, passenger management and real-time schedules using React, Next.js and TypeScript.",
  [Company.NEVER_SLEEP]:
    "Built an e-commerce logistics platform covering ordering, shipping, pickup and complex product workflows with Next.js, TypeScript and WebSockets.",
};

export const CV_EXPERIENCE = [
  Company.BIG_C,
  Company.GOTHER_SEO,
  Company.LUCA_BLOCK,
  Company.TIK_SYSTEMS,
  Company.NEVER_SLEEP,
].map((company) => ({
  company,
  period: EXHIBITIONS.find((entry) => entry.company === company)!.experience,
  summary: summaries[company],
}));

export const CV_SUMMARY =
  "Frontend developer crafting thoughtful digital experiences with React, Next.js and TypeScript. Bringing design precision and maintainable code to e-commerce, travel, ERP, AI applications and retail operations.";

export const CV_FILENAME = "Sansaran-Phanchan-CV.pdf";
