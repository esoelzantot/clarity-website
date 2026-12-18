"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { loginAction, resetPasswordAction, type ActionResult } from "@/app/(admin)/admin/actions";

const idle: ActionResult = { ok: false };
const pad = (n: number) => String(n).padStart(2, "0");

/** The sign-in screen: a film frame with a running timecode, and the clapperboard card that snaps shut on success. */
export function LoginForm() {
  const router = useRouter();
  const card = useRef<HTMLFormElement>(null);
  const timecode = useRef<HTMLSpanElement>(null);
  const [login, loginDispatch, signingIn] = useActionState(loginAction, idle);
  const [reset, resetDispatch, resetting] = useActionState(resetPasswordAction, idle);
  const [last, setLast] = useState<"login" | "reset">("login");
  const [show, setShow] = useState(false);
  const shown = last === "reset" ? reset : login;
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Not <form action>: React would clear the fields after every failed attempt.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setLast("login");
    startTransition(() => loginDispatch(data));
  };
  const requestReset = () => {
    if (!card.current) return;
    const data = new FormData(card.current);
    setLast("reset");
    startTransition(() => resetDispatch(data));
  };

  // Running timecode (skipped under reduced motion).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const id = window.setInterval(() => {
      frame++;
      if (timecode.current) timecode.current.textContent = `00:00:${pad(Math.floor(frame / 24) % 60)}:${pad(frame % 24)}`;
    }, 42);
    return () => window.clearInterval(id);
  }, []);

  // Snap on success, shake on a wrong password.
  useEffect(() => {
    const el = card.current;
    if (!el || last !== "login") return;
    if (login.ok) {
      el.classList.add("snap");
      const id = window.setTimeout(() => router.replace("/admin"), still ? 0 : 550);
      return () => window.clearTimeout(id);
    }
    if (login.message) {
      el.classList.remove("err");
      void el.offsetWidth;
      el.classList.add("err");
    }
  }, [login, last, router, still]);

  return (
    <div className="adm-login">
      <div className="lv">
        <div className="lbrand">
          <Image src="/brand/mark-white.png" alt="" width={40} height={40} />
          <span>
            Clarity<small>Studio</small>
          </span>
        </div>
        <div className="lframe" aria-hidden="true">
          <i className="a" /><i className="b" /><i className="c" /><i className="d" />
          <span className="rec"><i />REC</span>
          <span className="tc" ref={timecode}>00:00:00:00</span>
          <Image className="lmark" src="/brand/mark-white.png" alt="" width={84} height={92} />
          <span className="ln">Scene 01 · Take 01</span>
        </div>
        <div className="lcopy">
          <h2>
            Your studio,
            <br />
            <em>one place.</em>
          </h2>
          <p>Manage projects, services, brands and client messages for the website.</p>
        </div>
      </div>
      <div className="lf">
        <form ref={card} className="lcard" onSubmit={submit} noValidate>
          <div className="clap" aria-hidden="true" />
          <div className="lbody">
            <small className="eyebrow">Admin access</small>
            <h1>Welcome back.</h1>
            <p className="sub">Sign in to manage your website content.</p>
            <label>
              Email
              <input id="lem" name="email" type="email" autoComplete="username" placeholder="you@clarity.com" aria-describedby="lerr" aria-invalid={login.errors?.email ? true : undefined} />
            </label>
            <label>
              Password
              <span className="pw">
                <input id="lpw" name="password" type={show ? "text" : "password"} autoComplete="current-password" placeholder="Your password" aria-describedby="lerr" aria-invalid={login.errors?.password ? true : undefined} />
                <button type="button" aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} onClick={() => setShow((v) => !v)}>
                  {show ? "Hide" : "Show"}
                </button>
              </span>
            </label>
            <div className="lrow">
              <label className="chk">
                <input type="checkbox" name="remember" value="1" defaultChecked />
                <span>Keep me signed in</span>
              </label>
              <button type="button" className="lnk2" disabled={resetting} onClick={requestReset}>
                Forgot password?
              </button>
            </div>
            <p id="lerr" role="alert" className={shown.ok && last === "reset" ? "ok" : ""}>
              {shown.errors ? Object.values(shown.errors)[0] : shown.message}
            </p>
            <button className="p lsub" type="submit" disabled={signingIn}>
              {signingIn ? "Signing in…" : "Sign in"}
              <span className="lbadge" aria-hidden="true">
                <Image src="/brand/mark-white.png" alt="" width={20} height={22} />
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
