import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";

type Props<T extends ElementType> = { as?: T } & Omit<ComponentPropsWithoutRef<T>, "as">;

/** Page-width wrapper: 32px gutters and a 1240px cap (padding included). */
export function Container<T extends ElementType = "div">({ as, className, ...rest }: Props<T>) {
  const Tag: ElementType = as ?? "div";
  return <Tag className={cn("mx-auto w-full max-w-(--container-max) px-(--gutter)", className)} {...rest} />;
}
