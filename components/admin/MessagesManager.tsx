"use client";

import { useEffect, useState, useSyncExternalStore, useTransition } from "react";
import { deleteMessageAction, updateMessageAction } from "@/app/(admin)/admin/actions";
import { AdminSelect } from "@/components/admin/AdminSelect";
import { Modal } from "@/components/admin/Modal";
import { useToast } from "@/components/admin/Toast";
import { normalizePhone } from "@/lib/phone";
import { gmailComposeUrl, mailtoUrl, whatsappUrl } from "@/lib/reply";
import { statuses, type Message, type MessageStatus } from "@/lib/types";

const dot: Record<MessageStatus, string> = { new: "s-new", progress: "s-prog", quoted: "s-quote", won: "s-won", closed: "s-closed" };
const label = (s: MessageStatus) => statuses.find((x) => x.id === s)?.label ?? s;
const need = (n: string) => (n === "Editing and post" ? "Editing & post" : n);

const ago = (iso: string) => {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
  return days < 1 ? "Today" : days === 1 ? "Yesterday" : `${days} days ago`;
};

/** True on touch devices, where the phone's mail app should handle "Reply by email" instead of Gmail's web composer. */
const subscribeTouch = (notify: () => void) => {
  const query = window.matchMedia("(pointer: coarse)");
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};
const useTouchDevice = () => useSyncExternalStore(subscribeTouch, () => window.matchMedia("(pointer: coarse)").matches, () => false);

function WhatsAppIcon() {
  return (
    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 19z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-.8-.4-1.6-1.2-2-2l.8-1-1-2z" />
    </svg>
  );
}

function Detail({ message, countryCode, onClose }: { message: Message; countryCode: string; onClose: () => void }) {
  const toast = useToast();
  const [, start] = useTransition();
  const [sure, setSure] = useState(false);
  const [copy, setCopy] = useState("Copy email");
  const touch = useTouchDevice();
  const phone = normalizePhone(message.phone, countryCode);
  const noWhatsApp = message.phone.trim() ? "This phone number does not look valid, so WhatsApp cannot be opened." : "This message has no phone number.";
  const patch = (p: Parameters<typeof updateMessageAction>[1], note?: string) =>
    start(async () => {
      const r = await updateMessageAction(message.id, p);
      if (note !== undefined || !r.ok) toast(r.ok ? note || "Saved" : (r.message ?? "Could not save"));
    });

  // Opening a message marks it as read.
  useEffect(() => {
    if (!message.read) void updateMessageAction(message.id, { read: true });
  }, [message.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const field = (name: string, content: React.ReactNode) => (
    <div>
      <small>{name}</small>
      <b>{content || "—"}</b>
    </div>
  );

  return (
    <Modal
      title={message.name}
      titleDir="auto"
      subtitle={<small suppressHydrationWarning>Received {new Date(message.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</small>}
      onClose={onClose}
      footer={
        <>
          {touch ? (
            <a className="p bt" href={mailtoUrl(message.email, message.name)}>Reply by email</a>
          ) : (
            <a className="p bt" href={gmailComposeUrl(message.email, message.name)} target="_blank" rel="noopener noreferrer">Reply by email</a>
          )}
          {phone ? (
            <a className="wa bt" href={whatsappUrl(phone, message.name)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Reply by WhatsApp
            </a>
          ) : (
            <span className="tip" title={noWhatsApp}>
              <button type="button" disabled aria-disabled="true">Reply by WhatsApp</button>
              <span className="sr">{noWhatsApp}</span>
            </span>
          )}
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(message.email);
                setCopy("Copied");
              } catch {
                setCopy("Copy failed");
              }
            }}
          >
            {copy}
          </button>
          <button onClick={() => { patch({ read: false }, "Marked unread"); onClose(); }}>Mark unread</button>
          <button
            className="danger"
            onClick={() => {
              if (!sure) return setSure(true);
              start(async () => {
                toast((await deleteMessageAction(message.id)).message ?? "Message deleted");
                onClose();
              });
            }}
          >
            {sure ? "Click again to delete" : "Delete"}
          </button>
          <button onClick={onClose}>Close</button>
        </>
      }
    >
        <AdminSelect name="status" label="Status" defaultValue={message.status} options={statuses.map((s) => ({ value: s.id, label: s.label, dot: dot[s.id] }))} onChange={(v) => patch({ status: v as MessageStatus }, `Status: ${label(v as MessageStatus)}`)} />
        <div className="info-grid">
          {field("Email", <a href={`mailto:${message.email}`}>{message.email}</a>)}
          {field("Phone", message.phone && (phone ? <a href={`tel:+${phone}`}>{message.phone}</a> : message.phone))}
          {field("Company", message.company)}
          {field("Budget", message.budget)}
        </div>
        <small>What they need</small>
        <div className="chips" style={{ margin: "6px 0 16px" }}>
          {message.services.length ? message.services.map((n) => <span key={n} className="badge live">{need(n)}</span>) : <span className="badge">Not given</span>}
        </div>
        <small>Message</small>
        <p className="msgtext" dir="auto">{message.message}</p>
        <label>
          Internal notes
          <textarea rows={3} dir="auto" placeholder="Only you can see this" defaultValue={message.notes} maxLength={4000} onBlur={(e) => e.target.value !== message.notes && patch({ notes: e.target.value }, "Note saved")} />
        </label>
    </Modal>
  );
}

/** Messages from the contact form: counts, status bar, filters, search, list and the detail drawer. */
export function MessagesManager({ messages, countryCode }: { messages: Message[]; countryCode: string }) {
  const [filter, setFilter] = useState<"all" | MessageStatus>("all");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const count = (s: MessageStatus) => messages.filter((m) => m.status === s).length;
  const won = count("won");
  const closed = count("closed");
  const rate = won + closed ? Math.round((won / (won + closed)) * 100) : 0;
  const t = q.toLowerCase();
  const rows = messages.filter((m) => (filter === "all" || m.status === filter) && `${m.name}${m.email}${m.company}`.toLowerCase().includes(t));
  const open = messages.find((m) => m.id === openId);

  return (
    <>
      <div className="top">
        <div>
          <h1>Messages</h1>
          <p>Briefs sent from the website contact form.</p>
        </div>
      </div>
      <div className="cards">
        <div className="card"><small>Total received</small><div className="num">{messages.length}</div></div>
        <div className="card"><small>Unread</small><div className="num">{messages.filter((m) => !m.read).length}</div></div>
        <div className="card"><small>In progress</small><div className="num">{count("progress") + count("quoted")}</div></div>
        <div className="card"><small>Won</small><div className="num">{won}</div><small>{rate}% win rate</small></div>
      </div>
      <div className="box dist-box">
        <div className="dist" aria-hidden="true">
          {statuses.map((s) => count(s.id) > 0 && <i key={s.id} className={dot[s.id]} style={{ flex: count(s.id) }} />)}
        </div>
        <div className="legend">
          {statuses.map((s) => (
            <span key={s.id}><i className={`sd ${dot[s.id]}`} />{s.label} {count(s.id)}</span>
          ))}
        </div>
      </div>
      <div className="toolbar">
        <div className="tabs" role="group" aria-label="Filter by status">
          {[{ id: "all" as const, label: "All", n: messages.length }, ...statuses.map((s) => ({ id: s.id, label: s.label, n: count(s.id) }))].map((f) => (
            <button key={f.id} aria-pressed={filter === f.id} className={filter === f.id ? "on" : undefined} onClick={() => setFilter(f.id)}>
              {f.label} <span>{f.n}</span>
            </button>
          ))}
        </div>
        <input className="search" type="search" placeholder="Search name, email or company" aria-label="Search messages" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="box">
        {rows.map((m) => (
          <button key={m.id} className={`row mrow ${m.read ? "" : "unread"}`} onClick={() => setOpenId(m.id)}>
            <div className="th">{m.name.replace("Sample: ", "").charAt(0)}</div>
            <div className="info">
              <b dir="auto">{m.name}</b>
              <small dir="auto">{m.company || m.email} · {m.message}</small>
            </div>
            <span className="chips">{m.services.map((n) => <span key={n} className="badge">{need(n)}</span>)}</span>
            <span className="when" suppressHydrationWarning>{ago(m.createdAt)}</span>
            <span className={`stb ${dot[m.status]}`}>{label(m.status)}</span>
          </button>
        ))}
        {rows.length === 0 && <div className="row">{messages.length ? "No messages match." : "No messages yet. Briefs sent from the contact page appear here."}</div>}
      </div>
      {open && <Detail key={open.id} message={open} countryCode={countryCode} onClose={() => setOpenId(null)} />}
    </>
  );
}
