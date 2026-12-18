import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const fontDir = path.join(
  process.cwd(),
  "node_modules/geist/dist/fonts/geist-sans",
);

function loadFont(file: string) {
  return fs.readFileSync(path.join(fontDir, file));
}

type OgImageProps = {
  eyebrow?: string;
  title: string;
  summary?: string;
};

/**
 * Renders the social card (Open Graph / X) for a page as a 1200x630 PNG.
 * Used by the static `og.png` route handlers, so every card is a real
 * `.png` file that GitHub Pages serves as `image/png`.
 */
export function renderOgImage({ eyebrow, title, summary }: OgImageProps) {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "72px 80px",
        backgroundColor: "#0a0a0a",
        color: "#fafafa",
        fontFamily: "Geist",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        {eyebrow && (
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#60a5fa",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: 28,
            }}
          >
            {eyebrow}
          </div>
        )}
        <div
          style={{
            fontSize: title.length > 60 ? 60 : 72,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </div>
        {summary && (
          <div
            style={{
              display: "block",
              marginTop: 32,
              fontSize: 30,
              lineHeight: 1.4,
              color: "#a3a3a3",
              lineClamp: 3,
            }}
          >
            {summary}
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #262626",
          paddingTop: 28,
          fontSize: 28,
        }}
      >
        <span style={{ fontWeight: 700 }}>Daniel Tomé</span>
        <span style={{ color: "#a3a3a3" }}>danitome24.github.io</span>
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Geist", data: loadFont("Geist-Regular.ttf"), weight: 400 },
        { name: "Geist", data: loadFont("Geist-Bold.ttf"), weight: 700 },
      ],
    },
  );
}
