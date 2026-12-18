import type { ReactNode } from "react";
import { Sidebar } from "@/components/admin/Sidebar";
import { ToastProvider } from "@/components/admin/Toast";
import { requireAdmin } from "@/lib/auth";
import { countUnread } from "@/lib/store";

/** Everything behind the sign-in: sidebar plus the page. Checked on the server for every request. */
export default async function PanelLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  const unread = await countUnread();
  return (
    <div className="adm">
      <ToastProvider>
        <Sidebar unread={unread} />
        <main id="main">{children}</main>
      </ToastProvider>
    </div>
  );
}
