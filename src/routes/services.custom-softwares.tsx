import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";

const title = "Custom Softwares - Flowgent Labs";
const description =
  "Custom business software development: CRM and ERP systems, management systems, dashboards and workflow automation tailored to your business.";

export const Route = createFileRoute("/services/custom-softwares")({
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
        number: "01",
        title: "Custom Softwares",
        intro:
          "We design and build business software around the way your company actually works, instead of asking you to work around a generic tool.",
        overview: [
          "Custom software starts with your process - how work comes in, who handles it, what needs to be recorded and what you need to see at the end of the day. We map that first, then build the system to match it.",
          "That can be a CRM for managing customers and follow-ups, an ERP that connects sales, stock and accounts, or a focused management system for one part of the business. Each one is built with clear screens and dashboards so the information you rely on is easy to find.",
          "Where steps are repeated by hand, we automate them inside the software, so routine work moves forward without extra effort and your team can focus on the work that needs them.",
        ],
        capabilities: [
          { title: "Custom business software development", desc: "Software planned and built for your specific operations and requirements." },
          { title: "CRM systems", desc: "Customer records, follow-ups and sales activity organised in one place." },
          { title: "ERP systems", desc: "Connected modules that bring the key parts of the business together." },
          { title: "Management systems and dashboards", desc: "Clear screens for daily operations and an at-a-glance view of what matters." },
          { title: "Business workflow automation", desc: "Repetitive steps handled by the system instead of by hand." },
          { title: "Tailored software solutions", desc: "Features shaped around your process, not adapted from a fixed template." },
        ],
        whyTitle: "Software that fits the business is easier to run the business on",
        why: [
          "Off-the-shelf tools often force a process to change in order to fit the tool.",
          "Keeping information in one system reduces double entry and missed details.",
          "Dashboards and reports make it quicker to see where the business stands.",
          "Software built for you can be extended as your business grows and changes.",
        ],
      }}
    />
  ),
});
