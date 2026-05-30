export const sectionAnchors = {
  architecture: "architecture-pillars",
  about: "about",
  experience: "experience",
  skills: "skills",
  projects: "projects",
  services: "services",
  testimonials: "testimonials",
  contact: "contact",
} as const;

export const appRoutes = {
  home: "/",
  ai: "/ai",
  architecture: `/#${sectionAnchors.architecture}`,
  about: `/#${sectionAnchors.about}`,
  experience: `/#${sectionAnchors.experience}`,
  skills: `/#${sectionAnchors.skills}`,
  projects: `/#${sectionAnchors.projects}`,
  services: `/#${sectionAnchors.services}`,
  testimonials: `/#${sectionAnchors.testimonials}`,
  contact: `/#${sectionAnchors.contact}`,
} as const;