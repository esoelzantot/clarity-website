"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { signOutAction } from "@/app/(admin)/admin/actions";
import { LogoMark } from "@/components/ui/Logo";
import { adminIcons as paths } from "@/lib/admin-icons";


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
