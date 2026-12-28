import rmsCover from "@/assets/projects/rms/00_Cover_Website.png";
import rmsOverview from "@/assets/projects/rms/Web_01_Overview.png";
import rmsPos from "@/assets/projects/rms/Web_02_POS.png";
import rmsMenu from "@/assets/projects/rms/Web_03_Menu.png";
import rmsOrders from "@/assets/projects/rms/Web_04_Orders.png";
import rmsExpenses from "@/assets/projects/rms/Web_05_Expenses.png";
import rmsEmployees from "@/assets/projects/rms/Web_06_Employees.png";
import rmsReports from "@/assets/projects/rms/Web_07_Reports.png";
import perfectPreview from "@/assets/perfect-electrical.jpg";
import mycPreview from "@/assets/myc-investments.jpg";
import meecPreview from "@/assets/meec-engineering.jpg";

export type ProjectImage = { src: string; alt: string; label: string };

export type ProjectGroup = "software" | "website";

export type Project = {
  id: string;
  group: ProjectGroup;
  title: string;
  category: string;
  overview: string;
  /** Only this project's own images. Never shared between projects. */
  images: ProjectImage[];
  /** Live website URL. Only set for projects that have one. */
  href?: string;
  /** Measured full page height of the live website at a 1280px wide desktop view, in px. */
  previewHeight?: number;
};

// An image whose original file is not in the repository resolves to "" and is skipped.
const own = (images: ProjectImage[]) => images.filter((image) => image.src !== "");

export const projects: Project[] = [
  {
    id: "restaurant-management-system",
    group: "software",
    title: "Restaurant Management System",
    category: "Custom Software",
    overview: "Run billing, menu, expenses, staff and reports from one desktop app.",
    images: own([
      { src: rmsCover, alt: "Restaurant Management System cover", label: "Cover" },
      { src: rmsOverview, alt: "Restaurant Management System overview screen", label: "Overview" },
      { src: rmsPos, alt: "Restaurant Management System POS screen", label: "POS" },
      { src: rmsMenu, alt: "Restaurant Management System menu screen", label: "Menu" },
      { src: rmsOrders, alt: "Restaurant Management System orders screen", label: "Orders" },
      { src: rmsExpenses, alt: "Restaurant Management System expenses screen", label: "Expenses" },
      { src: rmsEmployees, alt: "Restaurant Management System employees screen", label: "Employees" },
      { src: rmsReports, alt: "Restaurant Management System reports screen", label: "Reports" },
    ]),
  },
  {
    id: "perfect-electrical-solutions",
    group: "website",
    title: "Perfect Electrical Solutions",
    category: "Industrial Company Website",
    overview: "Industrial company website built for Perfect Electrical Solutions.",
    href: "https://perfectelectricalsolution.netlify.app",
    previewHeight: 6623,
    images: own([
      { src: perfectPreview, alt: "Perfect Electrical Solutions website homepage", label: "Homepage" },
    ]),
  },
  {
    id: "myc-investments",
    group: "website",
    title: "MYC Investments",
    category: "Real Estate Website",
    overview: "Real estate website built for MYC Investments.",
    href: "https://flowgentproject3.netlify.app",
    previewHeight: 10951,
    images: own([{ src: mycPreview, alt: "MYC Investments website homepage", label: "Homepage" }]),
  },
  {
    id: "meec-engineering",
    group: "website",
    title: "MEEC - Maashallah Engineering Enterprises",
    category: "Industrial Engineering Company Website",
    overview: "Industrial engineering company website built for MEEC - Maashallah Engineering Enterprises.",
    href: "https://flowgentproject4.netlify.app",
    previewHeight: 12441,
    images: own([
      { src: meecPreview, alt: "Masha Allah Engineering Enterprises website homepage", label: "Homepage" },
    ]),
  },
];

export const softwareProjects = projects.filter((project) => project.group === "software");
export const websiteProjects = projects.filter((project) => project.group === "website");

/** Concise selection shown on the homepage. The full list lives on /projects. */
export const featuredProjects = projects.slice(0, 3);
