import type { Metadata } from "next";

type Input = { title: Metadata["title"]; description: string; path: string };

/** Title, description and social cards for one page. The OG image comes from app/opengraph-image. */
export function pageMetadata({ title, description, path }: Input): Metadata {
  const heading = typeof title === "string" ? title : title && "absolute" in title ? title.absolute : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title: heading, description },
    twitter: { card: "summary_large_image", title: heading, description },
  };
}
