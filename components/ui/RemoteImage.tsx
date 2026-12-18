import type { ImgHTMLAttributes } from "react";

/**
 * Pictures are managed as links (dashboard fields), so their size and host are not known at build time and
 * next/image cannot optimise them. A plain <img> is the right element here.
 */
export function RemoteImage({ alt, ...rest }: ImgHTMLAttributes<HTMLImageElement> & { alt: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" {...rest} />;
}
