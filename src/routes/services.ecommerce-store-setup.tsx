import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";

const title = "E-Commerce Store Setup - Flowgent Labs";
const description =
  "E-commerce store setup with clear product presentation, sound store structure and a responsive, conversion-friendly shopping experience.";

export const Route = createFileRoute("/services/ecommerce-store-setup")({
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
        number: "04",
        title: "E-Commerce Store Setup",
        intro:
          "We set up online stores that are easy to browse, easy to buy from and easy for you to run.",
        overview: [
          "A store lives or dies on how quickly a customer can find the right product and complete the purchase. We organise categories, collections and product pages so that path stays short.",
          "Product presentation gets particular attention: clear imagery, readable descriptions, sensible option handling and pricing that is never ambiguous. The layout is built to work the same way on a phone as it does on a desktop.",
          "We also handle the practical configuration involved in getting a store ready to open, and walk you through managing it afterwards so you are not dependent on us for everyday changes.",
        ],
        capabilities: [
          { title: "Store setup", desc: "End-to-end setup of a new store, ready to take orders." },
          { title: "Product presentation", desc: "Product pages arranged for clarity, with imagery and detail that sells." },
          { title: "Store structure", desc: "Categories and collections organised the way customers actually search." },
          { title: "Responsive shopping", desc: "A browsing and checkout experience that works properly on mobile." },
          { title: "Store configuration", desc: "Core settings, pages and policies configured before launch." },
          { title: "Customer-friendly navigation", desc: "Menus, search and filtering that shorten the route to purchase." },
        ],
        whyTitle: "Most abandoned carts start long before checkout",
        why: [
          "Confusing navigation loses customers while they are still browsing.",
          "Weak product pages leave buyers with unanswered questions.",
          "A large share of shopping happens on phones, so mobile layout is not optional.",
          "A well-organised store is far easier to grow and maintain over time.",
        ],
      }}
    />
  ),
});
