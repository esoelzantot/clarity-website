"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

const Ctx = createContext<(message: string) => void>(() => {});

/** The small pill at the bottom of the screen that confirms a change. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);
  const show = useCallback((text: string) => {
    setMessage(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 2500);
  }, []);
  return (
    <Ctx.Provider value={show}>
      {children}
      <div id="toast" role="status">
        {message}
      </div>
    </Ctx.Provider>
  );
}

export const useToast = () => useContext(Ctx);
