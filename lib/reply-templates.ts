/**
 * The words used when replying to a message from the dashboard. Edit them here.
 * `name` is the client's name as they typed it in the contact form.
 */
export const REPLY_SUBJECT = "Your project brief — Clarity Media Production";

export const replyEmailBody = (name: string) => `Hello ${name},\n\nThank you for contacting Clarity Media Production.\n\n`;

export const replyWhatsAppText = (name: string) => `Hello ${name}, thank you for contacting Clarity Media Production.`;
