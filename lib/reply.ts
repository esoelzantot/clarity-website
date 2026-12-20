import { REPLY_SUBJECT, replyEmailBody, replyWhatsAppText } from "./reply-templates.ts";

const enc = encodeURIComponent;

/** Gmail's compose window (desktop). Every value goes through encodeURIComponent. */
export const gmailComposeUrl = (email: string, name: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(email)}&su=${enc(REPLY_SUBJECT)}&body=${enc(replyEmailBody(name))}`;

/** A plain mailto: link, for touch devices where the mail app should handle it. */
export const mailtoUrl = (email: string, name: string) => `mailto:${email}?subject=${enc(REPLY_SUBJECT)}&body=${enc(replyEmailBody(name))}`;

/** `digits` comes from normalizePhone (international format, digits only). */
export const whatsappUrl = (digits: string, name: string) => `https://wa.me/${digits}?text=${enc(replyWhatsAppText(name))}`;
