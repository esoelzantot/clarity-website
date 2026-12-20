import type { PageContent, Settings } from "@/lib/types";

export type Field = { key: string; label: string; multiline?: boolean; hint?: string };

/** Texts and numbers the dashboard can edit. Labels follow the dashboard design. */
export const pageFields: Field[] = [
  { key: "homeHeadline", label: "Home headline", multiline: true, hint: "Two lines: the first is white, the second mint." },
  { key: "homeIntro", label: "Home intro", multiline: true },
  { key: "aboutHeadline", label: "About headline", multiline: true, hint: "Two lines: the first is white, the second mint." },
  { key: "statProjects", label: "Projects delivered" },
  { key: "statBrands", label: "Brands worked with" },
  { key: "statYears", label: "Years behind the camera" },
  { key: "statCampaigns", label: "Campaigns finished" },
];

// TODO: VERIFY — the four stat numbers come from the design; confirm they are real before launch.
export const pageDefaults: PageContent = {
  homeHeadline: "Films and photos\nthat make your brand clear.",
  homeIntro: "A production studio built on clarity: images and films made with intention, craft and a cinematic eye.",
  aboutHeadline: "Built on clarity,\nmade with intention.",
  statProjects: "120+",
  statBrands: "10+",
  statYears: "5+",
  statCampaigns: "40+",
};

/** What each stat is called on the website. */
export const statCaptions: Record<string, string> = {
  statProjects: "Projects delivered",
  statBrands: "Brands we’ve worked with",
  statYears: "Years behind the camera",
  statCampaigns: "Campaigns finished",
};

export const settingFields: Field[] = [
  { key: "contactEmail", label: "Contact email" },
  { key: "phone", label: "Phone / WhatsApp" },
  { key: "instagram", label: "Instagram", hint: "A full link, e.g. https://www.instagram.com/…" },
  { key: "siteTitle", label: "Site title" },
  { key: "metaDescription", label: "Meta description", multiline: true },
  { key: "defaultCountryCode", label: "Default country code", hint: "Digits only, e.g. 20 for Egypt. Added to local numbers when you reply on WhatsApp." },
];

export const settingDefaults: Settings = {
  contactEmail: "clarity.mediaproduction@gmail.com",
  phone: "",
  instagram: "",
  siteTitle: "Clarity Media Production",
  defaultCountryCode: "20",
  metaDescription: "Clarity Media Production plans, shoots and finishes photography and film for brands, businesses and events.",
};
