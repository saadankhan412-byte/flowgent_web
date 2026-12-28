import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";

const title = "Website Development - Flowgent Labs";
const description =
  "Custom website development for businesses: responsive design, modern interfaces and a fast, professional web presence.";

export const Route = createFileRoute("/services/website-development")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <ServicePage
      content={{
        number: "02",
        title: "Website Development",
        intro:
          "We build business websites that are clear, quick to use and genuinely represent the company behind them.",
        overview: [
          "Every website we build starts with the business it belongs to - what it sells, who it serves and what a visitor needs to do next. From there we shape the structure, the pages and the interface around those goals rather than around a template.",
          "The result is a site that works on any screen size, loads quickly, and stays easy to update. We handle the design and the build together, so the finished product looks and behaves the way it was intended.",
          "Where standard pages are not enough, we add custom functionality - booking flows, calculators, filtered listings, gated content or anything else the business actually needs.",
        ],
        capabilities: [
          { title: "Custom website development", desc: "Sites built to your requirements instead of adapted from a generic theme." },
          { title: "Business websites", desc: "Company, service and portfolio sites that present your work credibly." },
          { title: "Responsive design", desc: "Layouts that hold up on desktop, tablet and mobile without compromise." },
          { title: "Modern user interfaces", desc: "Clean, considered interfaces that make navigation obvious." },
          { title: "Performance", desc: "Attention to load time, image handling and interaction responsiveness." },
          { title: "Custom functionality", desc: "Forms, integrations and interactive features built to fit your process." },
        ],
        whyTitle: "Your website is usually the first thing people judge you on",
        why: [
          "A slow or dated site costs attention before your offer is ever read.",
          "Most visitors arrive on a phone, so mobile experience is the main experience.",
          "Clear structure and navigation help people reach the action you want them to take.",
          "A site you can maintain is one that stays accurate as your business changes.",
        ],
      }}
    />
  ),
});
