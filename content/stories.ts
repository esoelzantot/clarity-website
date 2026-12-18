/*
 * TODO: REPLACE — story texts from the design. They are generic and the same for every project.
 * Kept visible in production on purpose until real texts are written for each project.
 */
export const projectStory = [
  { tag: "Plan", title: "The brief", text: "What the client needed and what the viewer should feel." },
  { tag: "Shoot", title: "The approach", text: "Locations, light, crew and the key creative decisions." },
  { tag: "Finish", title: "The delivery", text: "Edit, colour, sound and the versions that were delivered." },
] as const;

export const aboutValues = [
  { tag: "01", title: "One team", text: "The same people from the first call to the final delivery." },
  { tag: "02", title: "Clear direction", text: "Calm sets, decisions made early and no guessing on the day." },
  { tag: "03", title: "Made with intention", text: "Images and films shaped by craft and a cinematic eye." },
] as const;

export const aboutStages = [
  { title: "Plan", text: "We start with your brief and one question: what should the viewer feel? Shots, crew and schedule follow.", items: ["Your brief", "Shot list", "Crew", "Schedule"] },
  { title: "Shoot", text: "Calm sets and clear direction. Light, composition and movement are decided before the day starts.", items: ["Direction", "Light", "Composition", "Movement"] },
  { title: "Finish", text: "Edit, colour, sound and delivery, with every platform version ready when the brief says.", items: ["Edit", "Colour", "Sound", "Platform versions"] },
] as const;
