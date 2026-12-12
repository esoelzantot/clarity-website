"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { ReelModal } from "./ReelModal";
import { Button } from "@/components/ui/Button";
import { PlayMark } from "@/components/ui/PlayMark";

const ReelContext = createContext<{ open: () => void }>({ open: () => {} });

/** Holds the showreel dialog so any trigger inside it can open it. */
export function ReelProvider({ src, children }: { src?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const api = useMemo(() => ({ open: show }), [show]);
  return (
    <ReelContext.Provider value={api}>
      {children}
      <ReelModal open={open} onClose={() => setOpen(false)} src={src} />
    </ReelContext.Provider>
  );
}

export function WatchReelButton() {
  const { open } = useContext(ReelContext);
  return (
    <Button variant="outline" size="xl" onClick={open} aria-haspopup="dialog">
      Watch the reel
    </Button>
  );
}

/** "Play reel" pill on the showreel frame: logo-style play button and a label. */
export function PlayReelPill() {
  const { open } = useContext(ReelContext);
  return (
    <button
      type="button"
      onClick={open}
      aria-haspopup="dialog"
      className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-line-accent bg-canvas/70 py-1.5 pe-5 ps-1.5 text-small font-medium text-heading backdrop-blur-md transition-colors duration-(--dur-base) hover:border-accent"
    >
      <PlayMark className="size-[46px] transition-transform duration-(--dur-base) ease-expo group-hover:scale-105" />
      Play reel
    </button>
  );
}
