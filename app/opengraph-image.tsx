import { ImageResponse } from "next/og";
import { hero, metrics, site } from "./lib/content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          backgroundColor: "#f2ede6",
          color: "#161513",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: "#b8522a",
            }}
          />
          <span
            style={{
              fontSize: 22,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#4c4741",
            }}
          >
            {site.name} · {site.tagline}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            <span>{hero.headline.line1}</span>
            <span style={{ color: "#b8522a" }}>
              {`${hero.headline.line2} ${hero.headline.line3}`}
            </span>
          </div>
          <div style={{ fontSize: 30, color: "#4c4741" }}>
            Digambar Jain muni · daily live pravachan
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 48,
            borderTop: "2px solid #161513",
            paddingTop: 24,
            fontSize: 22,
            color: "#4c4741",
          }}
        >
          <span>{metrics.discourses} Discourses</span>
          <span>{metrics.samadhan} Samadhan Q&amp;As</span>
          <span>{metrics.granthDocs} Granths &amp; Docs</span>
          <span>{metrics.pagesArchived} Archives</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
