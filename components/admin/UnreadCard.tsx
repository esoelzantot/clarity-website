"use client";

import { useRouter } from "next/navigation";

/** The highlighted Overview card: Unread and Total messages. A real button that opens Messages. */
export function UnreadCard({ unread, total }: { unread: number; total: number }) {
  const router = useRouter();
  return (
    <button type="button" className="card ucard" onClick={() => router.push("/admin/messages")}>
      <small>Unread messages</small>
      <div className="duo">
        <div>
          <span className="num">{unread}</span>
          <small>Unread</small>
        </div>
        <div>
          <span className="num dim">{total}</span>
          <small>Total</small>
        </div>
      </div>
    </button>
  );
}
