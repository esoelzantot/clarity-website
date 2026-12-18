import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { getAdmin } from "@/lib/auth";
import { firebaseReady } from "@/lib/firebase/admin";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (firebaseReady() && (await getAdmin())) redirect("/admin");
  return (
    <div className="adm adm--login">
      <LoginForm />
    </div>
  );
}
