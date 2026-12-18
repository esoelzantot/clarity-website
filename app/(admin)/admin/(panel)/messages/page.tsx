import type { Metadata } from "next";
import { MessagesManager } from "@/components/admin/MessagesManager";
import { readMessages } from "@/lib/store";

export const metadata: Metadata = { title: "Messages" };

export default async function MessagesPage() {
  return <MessagesManager messages={await readMessages()} />;
}
