export type Project = {
  slug: string;
  title: string;
  blurb: string;
  tech: string[];
  role: string;
  impact: string;
  cover?: string;
};

export const projects: Project[] = [
  {
    slug: "cs-document-modal",
    title: "Cross-browser PDF Modal",
    blurb: "Refactored legacy <object>/<embed> to react-pdf, fixed mobile viewport + iOS caching, eliminated double scroll.",
    tech: ["React", "TypeScript", "Mantine", "pdf.js", "Vite"],
    role: "Frontend Dev",
    impact: "−90% load failures, +12% document engagement",
    cover: "/assets/cover-docs.webp"
  },
  {
    slug: "video-carousel",
    title: "Video Carousel with Embla",
    blurb: "Inline autoplay within slides, no modal, accessible controls and drag.",
    tech: ["React", "TypeScript", "Embla", "Mantine"],
    role: "Frontend Dev",
    impact: "+18% video watch-through on landing",
    cover: "/assets/cover-carousel.webp"
  }
];
