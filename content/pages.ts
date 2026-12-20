import type { Settings } from "@/lib/types";

export type Field = { key: string; label: string; multiline?: boolean; hint?: string };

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
