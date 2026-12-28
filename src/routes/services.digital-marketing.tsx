import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";

const title = "Digital Marketing - Flowgent Labs";
const description =
  "Digital marketing support for brand visibility, audience reach, content-led growth and conversion-focused strategy.";

export const Route = createFileRoute("/services/digital-marketing")({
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
        number: "03",
        title: "Digital Marketing",
        intro:
          "We help businesses build a digital presence that reaches the right audience and turns attention into enquiries.",
        overview: [
          "Marketing works best when the message, the channel and the landing experience agree with each other. We start by clarifying what you offer and who it is for, then build the digital presence around that.",
          "Day to day this covers content planning, campaign support and ongoing engagement across the channels your audience already uses. We keep the approach measurable, so decisions are based on what the numbers show rather than on assumption.",
          "We do not promise fixed results. What we do commit to is a consistent, transparent process and honest reporting on what is working.",
        ],
        capabilities: [
          { title: "Digital presence", desc: "Consistent profiles, messaging and positioning across your channels." },
          { title: "Brand visibility", desc: "Work aimed at getting your business in front of the people it serves." },
          { title: "Audience reach", desc: "Targeting and channel choices based on where your customers spend time." },
          { title: "Content-oriented growth", desc: "Planned content that supports discovery and builds familiarity." },
          { title: "Campaign support", desc: "Setup, creative direction and ongoing management of campaigns." },
          { title: "Conversion-focused strategy", desc: "Journeys designed so interest has a clear path to an enquiry." },
        ],
        whyTitle: "Visibility is only useful when it leads somewhere",
        why: [
          "Being present on a channel is not the same as being noticed on it.",
          "Consistent content compounds; sporadic posting rarely does.",
          "Traffic without a clear next step turns into wasted spend.",
          "Tracking what happens after the click is what makes improvement possible.",
        ],
      }}
    />
  ),
});
