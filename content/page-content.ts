/**
 * Every text the dashboard can edit, grouped by page and section, with the default (the current website copy).
 * Keys look like "home.hero.headlineLine1". The website reads them through getPageContent(); a value that is
 * empty or missing falls back to the default. Edit here to add a field, then use it in the page.
 */
export type ContentField = { key: string; label: string; default: string; multiline?: boolean; max: number };
export type ContentSection = { title: string; fields: ContentField[] };
export type ContentPageId = "home" | "work" | "services" | "about" | "contact" | "project";
export type ContentPage = { id: ContentPageId; name: string; icon: string; sections: ContentSection[] };

const f = (key: string, label: string, def: string, o: { multiline?: boolean; max?: number } = {}): ContentField => ({ key, label, default: def, multiline: o.multiline, max: o.max ?? (o.multiline ? 400 : 120) });

export const contentPages: ContentPage[] = [
  {
    id: "home",
    name: "Home",
    icon: "overview",
    sections: [
      {
        title: "Hero",
        fields: [
          f("home.hero.headlineLine1", "Headline line 1", "Films and photos"),
          f("home.hero.headlineLine2", "Headline line 2 (mint)", "that make your brand clear."),
          f("home.hero.intro", "Intro", "A production studio built on clarity: images and films made with intention, craft and a cinematic eye.", { multiline: true }),
          f("home.hero.primaryButton", "Primary button", "Start a project"),
          f("home.hero.secondaryButton", "Secondary button", "See our work"),
        ],
      },
      {
        title: "Brands section",
        fields: [
          f("home.brandsSection.eyebrow", "Eyebrow", "Our clients"),
          f("home.brandsSection.titleLine1", "Title line 1", "Brands we’ve"),
          f("home.brandsSection.titleLine2", "Title line 2 (outline)", "worked with."),
        ],
      },
      {
        title: "Selected work",
        fields: [
          f("home.selectedWork.eyebrow", "Eyebrow", "Selected work"),
          f("home.selectedWork.titleLine1", "Title line 1", "A showcase of"),
          f("home.selectedWork.titleLine2", "Title line 2 (outline)", "our recent work."),
        ],
      },
      {
        title: "Services section",
        fields: [
          f("home.servicesSection.eyebrow", "Eyebrow", "What we make"),
          f("home.servicesSection.titleLine1", "Title line 1", "Everything you need"),
          f("home.servicesSection.titleLine2", "Title line 2 (outline)", "to tell the story."),
          f("home.servicesSection.intro", "Intro", "From the first idea to the final delivery, planned, shot and finished under one roof.", { multiline: true }),
        ],
      },
      {
        title: "Process and stats",
        fields: [
          f("home.processAndStats.titleLine1", "Title line 1", "Plan it. Shoot it."),
          f("home.processAndStats.titleLine2", "Title line 2 (outline)", "Finish it."),
          f("home.processAndStats.stat1Number", "Stat 1 number", "120+", { max: 12 }),
          f("home.processAndStats.stat1Label", "Stat 1 label", "Projects delivered"),
          f("home.processAndStats.stat2Number", "Stat 2 number", "10+", { max: 12 }),
          f("home.processAndStats.stat2Label", "Stat 2 label", "Brands we’ve worked with"),
          f("home.processAndStats.stat3Number", "Stat 3 number", "5+", { max: 12 }),
          f("home.processAndStats.stat3Label", "Stat 3 label", "Years behind the camera"),
          f("home.processAndStats.stat4Number", "Stat 4 number", "40+", { max: 12 }),
          f("home.processAndStats.stat4Label", "Stat 4 label", "Campaigns finished"),
        ],
      },
      {
        title: "Client feedback section",
        fields: [
          f("home.clientFeedbackSection.eyebrow", "Eyebrow", "Client feedback"),
          f("home.clientFeedbackSection.titleLine1", "Title line 1", "What our clients"),
          f("home.clientFeedbackSection.titleLine2", "Title line 2 (outline)", "say about us."),
        ],
      },
      {
        title: "Call to action",
        fields: [
          f("home.callToAction.eyebrow", "Eyebrow", "Let’s work together"),
          f("home.callToAction.titleLine1", "Title line 1", "Have a story"),
          f("home.callToAction.titleLine2", "Title line 2 (outline)", "to tell?"),
          f("home.callToAction.text", "Text", "Tell us what you’re making and we’ll tell you how we’d shoot it.", { multiline: true }),
          f("home.callToAction.button", "Button", "Start a project"),
        ],
      },
    ],
  },
  {
    id: "work",
    name: "Work",
    icon: "projects",
    sections: [
      {
        title: "Hero",
        fields: [
          f("work.hero.titleLine1", "Title line 1", "Every frame,"),
          f("work.hero.titleLine2", "Title line 2 (outline)", "every story."),
          f("work.hero.subtitle", "Subtitle", "Films, photography and campaigns we have planned, shot and finished.", { multiline: true }),
          f("work.hero.tags", "Tags (one per line)", "Videography\nPhotography\nCommercial\nEvents", { multiline: true, max: 200 }),
          f("work.hero.primaryButton", "Primary button", "Start a project"),
          f("work.hero.secondaryButton", "Secondary button", "Browse projects"),
        ],
      },
      {
        title: "Projects section",
        fields: [
          f("work.projectsSection.eyebrow", "Eyebrow", "All projects"),
          f("work.projectsSection.titleLine1", "Title line 1", "All our"),
          f("work.projectsSection.titleLine2", "Title line 2 (outline)", "projects."),
          f("work.projectsSection.intro", "Intro", "Filter by the kind of work you need."),
        ],
      },
    ],
  },
  {
    id: "services",
    name: "Services",
    icon: "services",
    sections: [
      {
        title: "Hero",
        fields: [
          f("services.hero.titleLine1", "Title line 1", "Everything you need"),
          f("services.hero.titleLine2", "Title line 2 (outline)", "to tell the story."),
          f("services.hero.subtitle", "Subtitle", "From the first idea to the final delivery, planned, shot and finished under one roof.", { multiline: true }),
          f("services.hero.tags", "Tags (one per line)", "Photography\nVideography\nEditing & post\nCommercial content", { multiline: true, max: 200 }),
          f("services.hero.primaryButton", "Primary button", "Start a project"),
          f("services.hero.secondaryButton", "Secondary button", "Browse services"),
        ],
      },
      {
        title: "Services section",
        fields: [
          f("services.servicesSection.eyebrow", "Eyebrow", "What we make"),
          f("services.servicesSection.titleLine1", "Title line 1", "Pick what"),
          f("services.servicesSection.titleLine2", "Title line 2 (outline)", "you need."),
        ],
      },
      {
        title: "Process",
        fields: [
          f("services.process.titleLine1", "Title line 1", "Plan it. Shoot it."),
          f("services.process.titleLine2", "Title line 2 (outline)", "Finish it."),
        ],
      },
    ],
  },
  {
    id: "about",
    name: "About",
    icon: "brands",
    sections: [
      {
        title: "Hero",
        fields: [
          f("about.hero.titleLine1", "Title line 1", "Built on clarity,"),
          f("about.hero.titleLine2", "Title line 2 (outline)", "made with intention."),
          f("about.hero.subtitle", "Subtitle", "A photography and video production studio. Images and films made with craft and a cinematic eye.", { multiline: true }),
          f("about.hero.tags", "Tags (one per line)", "Plan it\nShoot it\nFinish it", { multiline: true, max: 200 }),
          f("about.hero.primaryButton", "Primary button", "Start a project"),
          f("about.hero.secondaryButton", "Secondary button", "See our work"),
        ],
      },
      {
        title: "Values",
        fields: [
          f("about.values.eyebrow", "Eyebrow", "Who we are"),
          f("about.values.titleLine1", "Title line 1", "What we"),
          f("about.values.titleLine2", "Title line 2 (outline)", "stand for."),
          f("about.values.value1Title", "Value 1 title", "One team"),
          f("about.values.value1Text", "Value 1 text", "The same people from the first call to the final delivery.", { multiline: true }),
          f("about.values.value2Title", "Value 2 title", "Clear direction"),
          f("about.values.value2Text", "Value 2 text", "Calm sets, decisions made early and no guessing on the day.", { multiline: true }),
          f("about.values.value3Title", "Value 3 title", "Made with intention"),
          f("about.values.value3Text", "Value 3 text", "Images and films shaped by craft and a cinematic eye.", { multiline: true }),
        ],
      },
      {
        title: "How we work",
        fields: [
          f("about.howWeWork.eyebrow", "Eyebrow", "How we work"),
          f("about.howWeWork.titleLine1", "Title line 1", "Plan it. Shoot it."),
          f("about.howWeWork.titleLine2", "Title line 2 (outline)", "Finish it."),
          f("about.howWeWork.planText", "Plan text", "We start with your brief and one question: what should the viewer feel? Shots, crew and schedule follow.", { multiline: true }),
          f("about.howWeWork.shootText", "Shoot text", "Calm sets and clear direction. Light, composition and movement are decided before the day starts.", { multiline: true }),
          f("about.howWeWork.finishText", "Finish text", "Edit, colour, sound and delivery, with every platform version ready when the brief says.", { multiline: true }),
        ],
      },
      {
        title: "Brands section",
        fields: [
          f("about.brandsSection.eyebrow", "Eyebrow", "Our clients"),
          f("about.brandsSection.titleLine1", "Title line 1", "Brands we’ve"),
          f("about.brandsSection.titleLine2", "Title line 2 (outline)", "worked with."),
        ],
      },
    ],
  },
  {
    id: "contact",
    name: "Contact",
    icon: "messages",
    sections: [
      {
        title: "Hero",
        fields: [
          f("contact.hero.titleLine1", "Title line 1", "Let’s talk"),
          f("contact.hero.titleLine2", "Title line 2 (outline)", "about your story."),
          f("contact.hero.subtitle", "Subtitle", "Share a few details and we’ll reply with how we’d shoot it. Prefer email? Write to us directly.", { multiline: true }),
          f("contact.hero.tags", "Tags (one per line)", "Email\nProject brief", { multiline: true, max: 200 }),
          f("contact.hero.primaryButton", "Primary button", "Email us"),
          f("contact.hero.secondaryButton", "Secondary button", "Fill the brief"),
        ],
      },
      {
        title: "Form section",
        fields: [
          f("contact.formSection.titleLine1", "Title line 1", "Your project"),
          f("contact.formSection.titleLine2", "Title line 2 (outline)", "brief."),
          f("contact.formSection.intro", "Intro", "Tell us what you’re making and we’ll tell you how we’d shoot it.", { multiline: true }),
          f("contact.formSection.submitButton", "Submit button", "Send brief"),
        ],
      },
    ],
  },
  {
    id: "project",
    name: "Single project",
    icon: "feedback",
    sections: [
      {
        title: "Hero",
        fields: [
          f("project.hero.fallbackSubtitle", "Fallback subtitle", "A short summary of the project goes here.", { multiline: true }),
        ],
      },
      {
        title: "Story section",
        fields: [
          f("project.storySection.eyebrow", "Eyebrow", "The story"),
          f("project.storySection.titleLine1", "Title line 1", "Behind"),
          f("project.storySection.titleLine2", "Title line 2 (outline)", "the project."),
          f("project.storySection.card1Title", "Card 1 title", "The brief"),
          f("project.storySection.card1Text", "Card 1 text", "What the client needed and what the viewer should feel.", { multiline: true }),
          f("project.storySection.card2Title", "Card 2 title", "The approach"),
          f("project.storySection.card2Text", "Card 2 text", "Locations, light, crew and the key creative decisions.", { multiline: true }),
          f("project.storySection.card3Title", "Card 3 title", "The delivery"),
          f("project.storySection.card3Text", "Card 3 text", "Edit, colour, sound and the versions that were delivered.", { multiline: true }),
        ],
      },
      {
        title: "Navigation",
        fields: [
          f("project.navigation.previousLabel", "Previous label", "Previous project"),
          f("project.navigation.nextLabel", "Next label", "Next project"),
        ],
      },
    ],
  },
];

export const contentFields: ContentField[] = contentPages.flatMap((p) => p.sections.flatMap((s) => s.fields));
export const contentKeys = new Set(contentFields.map((x) => x.key));
export const contentDefaults: Record<string, string> = Object.fromEntries(contentFields.map((x) => [x.key, x.default]));
export const pageKeys = (id: ContentPageId) => contentPages.find((p) => p.id === id)?.sections.flatMap((s) => s.fields.map((x) => x.key)) ?? [];

/** Keys used before the dashboard edited every page. Values are copied to the new keys (migration 004). */
export const legacyKeys: Record<string, string[]> = {
  homeHeadline: ["home.hero.headlineLine1", "home.hero.headlineLine2"],
  homeIntro: ["home.hero.intro"],
  aboutHeadline: ["about.hero.titleLine1", "about.hero.titleLine2"],
  statProjects: ["home.processAndStats.stat1Number"],
  statBrands: ["home.processAndStats.stat2Number"],
  statYears: ["home.processAndStats.stat3Number"],
  statCampaigns: ["home.processAndStats.stat4Number"],
};
