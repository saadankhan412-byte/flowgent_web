import { describe, expect, it } from "vitest";

import { projects, softwareProjects, websiteProjects } from "@/components/site/projects-data";

describe("project portfolio", () => {
  it("lists custom software first, then the three website projects in the agreed order", () => {
    expect(projects.map((project) => project.title)).toEqual([
      "Restaurant Management System",
      "Perfect Electrical Solutions",
      "MYC Investments",
      "MEEC - Maashallah Engineering Enterprises",
    ]);
    expect(softwareProjects.map((project) => project.category)).toEqual(["Custom Software"]);
    expect(websiteProjects.map((project) => project.href)).toEqual([
      "https://perfectelectricalsolution.netlify.app",
      "https://flowgentproject3.netlify.app",
      "https://flowgentproject4.netlify.app",
    ]);
  });

  it("gives the Restaurant Management System no website URL and never shares an image between projects", () => {
    expect(softwareProjects[0]?.href).toBeUndefined();
    const all = projects.flatMap((project) => project.images.map((image) => image.src));
    expect(new Set(all).size).toBe(all.length);
  });
});
