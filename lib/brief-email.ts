import type { Inquiry } from "@/lib/inquiry";

const rows = (b: Inquiry): [string, string][] => [
  ["Name", b.name],
  ["Email", b.email],
  ["Phone", b.phone || "Not given"],
  ["Company", b.company || "Not given"],
  ["Needs", b.services.join(", ") || "Not given"],
  ["Budget", b.budget || "Not given"],
];

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** The email the studio receives: subject, plain text and a simple branded HTML version. */
export function briefEmail(b: Inquiry) {
  const subject = `New project brief from ${b.name}${b.company ? ` (${b.company})` : ""}`;
  const text = [...rows(b).map(([k, v]) => `${k}: ${v}`), "", "About the project:", b.message].join("\n");
  const html = `<div style="background:#f2f7f5;padding:24px;font-family:Arial,sans-serif;color:#03140f">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#fff;border:1px solid #d5e5df">
<tr><td style="background:#031411;color:#7fe8c8;padding:20px 24px;font-size:20px;font-weight:bold">New project brief</td></tr>
<tr><td style="padding:8px 24px"><table width="100%" cellpadding="0" cellspacing="0">${rows(b)
    .map(([k, v]) => `<tr><td style="padding:10px 0;border-bottom:1px solid #e6efec;width:110px;color:#4a6b62;font-size:13px">${k}</td><td style="padding:10px 0;border-bottom:1px solid #e6efec;font-size:15px">${escape(v)}</td></tr>`)
    .join("")}</table></td></tr>
<tr><td style="padding:16px 24px 24px"><div style="color:#4a6b62;font-size:13px;margin-bottom:8px">About the project</div><div style="font-size:15px;line-height:1.6;white-space:pre-wrap">${escape(b.message)}</div></td></tr>
</table></div>`;
  return { subject, text, html };
}
