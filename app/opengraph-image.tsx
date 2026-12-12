import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: photography and video production`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand tokens inlined: next/og cannot read CSS variables. Keep in sync with styles/tokens.css.
const CANVAS = "#031411";
const BRAND = "#0f5c5a";
const ACCENT = "#7fe8c8";
const HEADING = "#eaf7f2";
const BODY = "#9cc0b5";

export default async function OpenGraphImage() {
  const lockup = await readFile(join(process.cwd(), "public/brand/lockup-white.png"));
  const src = `data:image/png;base64,${lockup.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: `radial-gradient(circle at 82% 30%, ${BRAND} 0%, ${CANVAS} 62%)`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={288} height={82} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, color: HEADING, letterSpacing: -2, lineHeight: 1.05 }}>Films and photos that</div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, color: ACCENT, letterSpacing: -2, lineHeight: 1.05 }}>make your brand clear.</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: BODY }}>Photography &amp; video production</div>
        </div>
      </div>
    ),
    size,
  );
}
