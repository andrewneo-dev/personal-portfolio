import { ImageResponse } from "next/og";
import { hero, siteMeta } from "@/data/portfolio";

export const alt = siteMeta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card rendered at build time, matching the site's light theme. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#15171c",
            fontSize: 30,
            fontWeight: 600,
          }}
        >
          <div style={{ display: "flex" }}>{hero.name}</div>
          <div style={{ display: "flex", color: "#5b616e", fontWeight: 400 }}>
            {new URL(siteMeta.url).host}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            color: "#15171c",
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: "-3px",
            lineHeight: 1.05,
            maxWidth: 980,
          }}
        >
          {hero.headline}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 9,
              backgroundColor: "#1f3fd9",
              display: "flex",
            }}
          />
          <div style={{ display: "flex", color: "#5b616e", fontSize: 28 }}>
            Computer Science at NTU Singapore
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
