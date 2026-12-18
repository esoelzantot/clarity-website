import type { Message } from "@/lib/types";

/** Sample messages from the dashboard design. Created only by `npm run seed -- --samples` for local work. */
const day = 864e5;
const m = (n: number, p: Omit<Message, "id" | "createdAt" | "sample">, ago: number): Message => ({
  ...p, id: `sample-${n}`, createdAt: new Date(Date.now() - ago * day).toISOString(), sample: true,
});

export const sampleMessages: Message[] = [
  m(1, { name: "Sample: Sara Ahmed", email: "sara@example.com", phone: "+20 100 000 0001", company: "Sample Cosmetics", services: ["Commercial content", "Photography"], budget: "Medium project", message: "We are launching a new product line next month and need a film plus product stills. Can we talk this week?", status: "new", read: false, notes: "" }, 0),
  m(2, { name: "Sample: Omar Hassan", email: "omar@example.com", phone: "", company: "Sample Motors", services: ["Videography"], budget: "Large campaign", message: "Showroom reveal film, two days of shooting.", status: "progress", read: true, notes: "Called on Sunday. Waiting for the schedule." }, 1),
  m(3, { name: "Sample: Laila Karim", email: "laila@example.com", phone: "+20 100 000 0003", company: "", services: ["Editing and post"], budget: "Small project", message: "I have raw footage from an event and need it edited into a 2-minute film.", status: "quoted", read: true, notes: "" }, 3),
  m(4, { name: "Sample: Youssef Nabil", email: "youssef@example.com", phone: "+20 100 000 0004", company: "Sample Events", services: ["Photography", "Videography"], budget: "Not sure yet", message: "Annual event coverage, photo and film.", status: "won", read: true, notes: "Confirmed. Shoot date set." }, 8),
  m(5, { name: "Sample: Mona Said", email: "mona@example.com", phone: "", company: "", services: ["Not sure yet"], budget: "", message: "Just exploring options for now.", status: "closed", read: true, notes: "" }, 15),
];
