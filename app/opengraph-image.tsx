import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

export const alt = `${profile.name}, software engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Satori needs TTF/OTF. Google Fonts serves TTF to old user agents.
async function hanken(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@500&display=swap", {
      signal: AbortSignal.timeout(8000),
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
    }).then((r) => r.text());
    const url = css.match(/src:\s*url\(([^)]+)\)\s*format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url, { signal: AbortSignal.timeout(8000) }).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const font = await hanken();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#fcfcfc",
          color: "#1a1a1a",
          fontFamily: font ? "Hanken" : "sans-serif",
          fontSize: 64,
          lineHeight: 1.35,
        }}
      >
        <div style={{ display: "flex" }}>{profile.name}</div>
        <div style={{ display: "flex", color: "#666666" }}>{profile.role}</div>
      </div>
    ),
    {
      ...size,
      ...(font ? { fonts: [{ name: "Hanken", data: font, style: "normal", weight: 500 }] } : {}),
    },
  );
}
