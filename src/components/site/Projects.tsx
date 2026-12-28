import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SectionLink } from "./SectionLink";
import { SectionHeader } from "./Services";
import { useState } from "react";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { WebsitePreviewCard } from "./WebsitePreviewCard";
import { featuredProjects, softwareProjects, websiteProjects, type Project } from "./projects-data";

export function Projects({ fullPage = false }: { fullPage?: boolean }) {
  const [active, setActive] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);
  const openProject = (project: Project) => {
    setActive(project);
    setOpen(true);
  };

  return (
    <section
      id="projects"
      className={fullPage ? "relative overflow-hidden bg-white pb-28 pt-32 sm:pt-36" : "bg-white py-28"}
    >
      {fullPage && (
        <div
          aria-hidden
          className="ambient-glow pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[720px] rounded-full opacity-70 blur-3xl"
          style={{ background: "radial-gradient(closest-side, color-mix(in oklch, var(--brand-cyan) 16%, transparent), transparent)" }}
        />
      )}
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          {fullPage ? (
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan">Our work</p>
              <h1 className="mt-3 text-4xl font-semibold text-navy sm:text-5xl">Projects built for real businesses</h1>
              <p className="mt-4 text-subtle">Explore our custom software and website projects.</p>
            </div>
          ) : (
            <SectionHeader
              eyebrow="Featured work"
              title="Selected projects from the studio"
              desc="A snapshot of recent launches across product, brand and growth."
            />
          )}
          <SectionLink section="contact" className="text-sm font-medium text-navy inline-flex items-center gap-1 group">
            Start a project <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </SectionLink>
        </div>

        {fullPage ? (
          <>
            <ProjectGroup
              id="custom-software-projects"
              title="Custom Software Projects"
              projects={softwareProjects}
              onOpen={openProject}
            />
            <ProjectGroup
              id="website-projects"
              title="Website Projects"
              projects={websiteProjects}
              onOpen={openProject}
              livePreview
            />
          </>
        ) : (
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} onOpen={openProject} />
            ))}
          </div>
        )}

        {!fullPage && (
          <div className="mt-10 flex justify-center">
            <Button asChild size="lg" className="rounded-full bg-navy text-primary-foreground hover:bg-navy/90">
              <Link to="/projects">View All Projects</Link>
            </Button>
          </div>
        )}
      </div>
      <ProjectModal project={active} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

function ProjectGroup({
  id,
  title,
  projects,
  onOpen,
  livePreview = false,
}: {
  id: string;
  title: string;
  projects: Project[];
  onOpen: (project: Project) => void;
  /** Website projects show their live site, scrolling, as the card cover. */
  livePreview?: boolean;
}) {
  const Card = livePreview ? WebsitePreviewCard : ProjectCard;
  return (
    <section aria-labelledby={id} className="mt-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-48px" }}
        transition={{ duration: 0.45 }}
        className="flex items-center gap-4"
      >
        <h2 id={id} className="text-2xl font-semibold text-navy sm:text-3xl">
          {title}
        </h2>
        <span className="h-px flex-1 bg-border" />
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-subtle">
          {String(projects.length).padStart(2, "0")}
        </span>
      </motion.div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Card key={project.id} project={project} index={i} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
