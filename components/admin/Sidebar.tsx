"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { signOutAction } from "@/app/(admin)/admin/actions";
import { LogoMark } from "@/components/ui/Logo";

const paths: Record<string, string> = {
  overview: "M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z",
  projects: "M4 5h16v14H4zM8 5v14M16 5v14",
  services: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
  brands: "M12 3l2.7 6 6.3.6-4.8 4.2 1.5 6.2L12 16.8 6.3 20l1.5-6.2L3 9.6 9.3 9z",
  feedback: "M4 4h16v12H9l-5 4z",
  messages: "M3 5h18v14H3zM3 7l9 7 9-7",
  pages: "M6 3h9l4 4v14H6zM9 12h7M9 16h7",
  settings: "M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M8 15v4",
};

const views = [
  ["overview", "Overview", "/admin"],
  ["projects", "Projects", "/admin/projects"],
  ["services", "Services", "/admin/services"],
  ["brands", "Brands", "/admin/brands"],
  ["feedback", "Feedback", "/admin/feedback"],
  ["messages", "Messages", "/admin/messages"],
  ["pages", "Page content", "/admin/pages"],
  ["settings", "Settings", "/admin/settings"],
] as const;

export function Sidebar({ unread }: { unread: number }) {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  // On phones the tabs scroll sideways: keep the current one in view.
  useEffect(() => {
    nav.current?.querySelector<HTMLElement>('[aria-current="page"]')?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [pathname]);
  return (
    <aside aria-label="Dashboard">
      <div className="side">
        <div className="brand">
          <LogoMark sizes="38px" />
          <span>
            Clarity<small>Studio</small>
          </span>
        </div>
        <nav ref={nav} aria-label="Sections">
          {views.map(([key, label, href]) => {
            const on = href === "/admin" ? pathname === href : pathname.startsWith(href);
            return (
              <Link key={key} href={href} className={on ? "on" : undefined} aria-current={on ? "page" : undefined}>
                <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={paths[key]} />
                </svg>
                {label}
                {key === "messages" && unread > 0 && <span className="badge">{unread}</span>}
              </Link>
            );
          })}
        </nav>
        <a className="live-link" href="/" target="_blank" rel="noreferrer">
          <span className="dot" aria-hidden="true" />
          <span>
            <b>Website</b>
            <small>Live and online</small>
          </span>
        </a>
        <form action={signOutAction}>
          <button className="out">Sign out</button>
        </form>
      </div>
    </aside>
  );
}
