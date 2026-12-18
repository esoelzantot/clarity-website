import { LogoMark } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

/** Soft mint glow and the faint camera mark partly off the right edge, behind an inner page's top. */
export function PageBackdrop({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <>
      <div aria-hidden="true" className={cn("pointer-events-none absolute left-1/2 -top-[300px] -z-10 -ml-[550px] h-[900px] w-[1100px] bg-[radial-gradient(closest-side,rgb(127_232_200/0.16),transparent)]", className)} />
      <LogoMark className={cn("pointer-events-none absolute -right-[110px] -top-[20px] -z-10 w-[540px] opacity-[0.05]", markClassName)} sizes="540px" />
    </>
  );
}
