import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";

const title = "AI Automation & Services - Flowgent Labs";
const description =
  "AI-powered workflows and business process automation that remove repetitive work and improve day-to-day productivity.";

export const Route = createFileRoute("/services/ai-automation-services")({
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
        number: "05",
        title: "AI Automation & Services",
        intro:
          "We automate the repetitive parts of a business using AI where it genuinely helps - and conventional automation where it does not.",
        overview: [
          "Automation projects work best when they start small and specific. We look at the tasks your team repeats daily, identify the ones that follow a predictable pattern, and build a workflow that handles them.",
          "AI is used where judgement or language is involved: drafting replies, summarising documents, sorting incoming requests, extracting information from unstructured text. Everything else is handled by straightforward, reliable automation.",
          "We are honest about the limits. AI-assisted steps are designed with review points where accuracy matters, so automation saves time without putting quality at risk.",
        ],
        capabilities: [
          { title: "AI-powered workflows", desc: "Workflows that use AI for language, sorting and summarising tasks." },
          { title: "Business process automation", desc: "Connected steps across the tools your team already uses." },
          { title: "Workflow automation", desc: "Triggers, routing and handoffs that run without manual chasing." },
          { title: "Repetitive task automation", desc: "The daily copy-paste work removed from your team's plate." },
          { title: "AI-assisted solutions", desc: "Assistive tooling that supports staff rather than replacing judgement." },
          { title: "Custom automation", desc: "Solutions shaped around your process, not a fixed product." },
        ],
        whyTitle: "Time spent on repetitive work is the easiest cost to remove",
        why: [
          "Manual handoffs are where delays and mistakes usually appear.",
          "Small daily tasks add up to a meaningful share of a working week.",
          "Automating a process forces you to document and understand it properly.",
          "Freed-up time goes back into work that actually needs a person.",
        ],
      }}
    />
  ),
});
