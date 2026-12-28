import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Gallery } from "@/components/site/Gallery";
import { Footer } from "@/components/site/Footer";

const title = "Gallery - Flowgent Labs";
const description =
  "Explore the complete Flowgent Labs gallery of digital ideas, campaign visuals and creative work.";

export const Route = createFileRoute("/gallery")({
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
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Gallery fullPage />
      </main>
      <Footer />
    </div>
  );
}