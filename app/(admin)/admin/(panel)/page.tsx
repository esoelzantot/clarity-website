import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { readAll } from "@/lib/store";
import { countMessages, countUnread } from "@/lib/store";

export const metadata: Metadata = { title: "Overview" };

/** Counts of what is published, and a checklist of what still lacks a picture. */
export default async function Overview() {
  await requireAdmin(); // layouts are skipped on client navigations, so every page checks for itself
  const [projects, services, brands, feedback, unread, totalMessages] = await Promise.all([readAll("projects"), readAll("services"), readAll("brands"), readAll("feedback"), countUnread(), countMessages()]);
  const all = [...projects, ...brands, ...services];
  const done = all.filter((x) => x.image).length;
  const pct = all.length ? Math.round((done / all.length) * 100) : 0;
  const missing = (list: { image: string }[]) => list.filter((x) => !x.image).length;
  const todo = [
    ["Project cover images", missing(projects), "/admin/projects"],
    ["Brand logos", missing(brands), "/admin/brands"],
    ["Service images", missing(services), "/admin/services"],
    ["Unread messages", unread, "/admin/messages"],
  ] as const;
  const cards = [
    ["Projects", projects], ["Services", services], ["Brands", brands], ["Feedback", feedback],
  ] as const;

  return (
    <>
      <div className="top">
        <div>
          <h1>Welcome <em>back.</em></h1>
          <p>Everything on your website, in one place.</p>
        </div>
        <Link className="bt p" href="/admin/projects?new=1">+ New project</Link>
      </div>
      <div className="cards">
        {cards.map(([label, list]) => (
          <div className="card" key={label}>
            <small>{label}</small>
            <div className="duo">
              <div>
                <span className="num">{list.filter((x) => x.live).length}</span>
                <small>Published</small>
              </div>
              <div>
                <span className="num dim">{list.filter((x) => !x.live).length}</span>
                <small>Hidden</small>
              </div>
            </div>
          </div>
        ))}
        <Link className="card ucard" href="/admin/messages">
          <small>Unread messages</small>
          <div className="duo">
            <div>
              <span className="num">{unread}</span>
              <small>Unread</small>
            </div>
            <div>
              <span className="num dim">{totalMessages}</span>
              <small>Total</small>
            </div>
          </div>
        </Link>
      </div>
      <div className="grid2">
        <div className="card">
          <h3>Finish your content</h3>
          <p><small>Add the missing items so the website looks complete.</small></p>
          <div className="box" style={{ marginTop: 14 }}>
            {todo.map(([title, n, href]) => (
              <div className="row" key={title}>
                <div className="info">
                  <b>{title}</b>
                  <small>{n ? `${n} to do` : "All done"}</small>
                </div>
                <Link className="bt" href={href}>{n ? "Fix" : "View"}</Link>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ display: "grid", placeItems: "center", textAlign: "center", gap: 14 }}>
          <div className="ring" style={{ "--v": pct } as React.CSSProperties} data-t={`${pct}%`} />
          <div>
            <b>Images added</b>
            <br />
            <small>{done} of {all.length}</small>
          </div>
        </div>
      </div>
    </>
  );
}
