export type HeroIcon = "work" | "services" | "about" | "contact" | "play";

export type HeroAction = { label: string; href?: string; scrollTo?: string };

export type PageHeroContent = {
  /** Last breadcrumb item, the current page. */
  name: string;
  icon: HeroIcon;
  /** Solid first line, outline second line. */
  lines: readonly [string, string];
  sub: string;
  tags: readonly string[];
  primary?: HeroAction;
  secondary?: HeroAction;
};

/** Copy for the top of each inner page, from the design. */
export const pageHeroes = {
  work: {
    name: "Work",
    icon: "work",
    lines: ["Every frame,", "every story."],
    sub: "Films, photography and campaigns we have planned, shot and finished.",
    tags: ["Videography", "Photography", "Commercial", "Events"],
    primary: { label: "Start a project", href: "/contact" },
    secondary: { label: "Browse projects", scrollTo: "all-projects" },
  },
  services: {
    name: "Services",
    icon: "services",
    lines: ["Everything you need", "to tell the story."],
    sub: "From the first idea to the final delivery, planned, shot and finished under one roof.",
    tags: ["Photography", "Videography", "Editing & post", "Commercial content"],
    primary: { label: "Start a project", href: "/contact" },
    secondary: { label: "Browse services", scrollTo: "all-services" },
  },
  about: {
    name: "About",
    icon: "about",
    lines: ["Built on clarity,", "made with intention."],
    sub: "A photography and video production studio. Images and films made with craft and a cinematic eye.",
    tags: ["Plan it", "Shoot it", "Finish it"],
    primary: { label: "Start a project", href: "/contact" },
    secondary: { label: "See our work", href: "/work" },
  },
  contact: {
    name: "Contact",
    icon: "contact",
    lines: ["Let’s talk", "about your story."],
    sub: "Share a few details and we’ll reply with how we’d shoot it. Prefer email? Write to us directly.",
    tags: ["Email", "Project brief"],
    primary: { label: "Email us" },
    secondary: { label: "Fill the brief", scrollTo: "brief" },
  },
} satisfies Record<string, PageHeroContent>;
