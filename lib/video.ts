export type VideoSource = { kind: "embed"; src: string } | { kind: "file"; src: string };

/** Turns a pasted video link into something the page can play: a YouTube/Vimeo embed or a direct file. */
export function parseVideo(link: string): VideoSource | null {
  let url: URL;
  try {
    url = new URL(link);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  const host = url.hostname.replace(/^www\./, "");
  if (host === "youtu.be") return embedYoutube(url.pathname.slice(1));
  if (host === "youtube.com" || host === "m.youtube.com") {
    if (url.pathname === "/watch") return embedYoutube(url.searchParams.get("v") ?? "");
    const m = url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/);
    return m ? embedYoutube(m[1]) : null;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = url.pathname.match(/(\d{6,})/)?.[1];
    return id ? { kind: "embed", src: `https://player.vimeo.com/video/${id}` } : null;
  }
  return /\.(mp4|webm|mov)$/i.test(url.pathname) ? { kind: "file", src: url.toString() } : null;
}

function embedYoutube(id: string): VideoSource | null {
  return /^[\w-]{11}$/.test(id) ? { kind: "embed", src: `https://www.youtube-nocookie.com/embed/${id}` } : null;
}
