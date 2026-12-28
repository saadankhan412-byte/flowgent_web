import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { TrustedBy } from "@/components/site/TrustedBy";
import { Services } from "@/components/site/Services";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Stats } from "@/components/site/Stats";
import { Process } from "@/components/site/Process";
import { Projects } from "@/components/site/Projects";
import { Technologies } from "@/components/site/Technologies";
import { Gallery } from "@/components/site/Gallery";
import { Industries } from "@/components/site/Industries";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { Contact } from "@/components/site/Contact";
import { CTA } from "@/components/site/CTA";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flowgent Labs - Digital Solutions" },
      { name: "description", content: "Flowgent Labs builds professional websites, e-commerce stores, digital marketing systems and practical business automation." },
      { property: "og:title", content: "Flowgent Labs - Digital Solutions" },
      { property: "og:description", content: "Professional websites, e-commerce, digital marketing and practical automation for growing businesses." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Services />
        <WhyChooseUs />
        <Stats />
        <Process />
        <Projects />
        <Gallery />
        <Technologies />
        <Industries />
        <Testimonials />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
