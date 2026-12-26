import { ImageResponse } from "next/og";
import { SITE_URL, profile } from "@/lib/content";

export const alt = `${profile.name} | ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#14170f",
          padding: 72,
          color: "#f2f0e6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#ccf23b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
              <path
                d="M18 48 32 16 46 48"
                stroke="#14170f"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M25 35 H39" stroke="#14170f" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>
          <div style={{ fontSize: 26, color: "rgba(255,255,255,0.7)" }}>
            {new URL(SITE_URL).host}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#ccf23b", fontWeight: 600 }}>
            {profile.roleLong}
          </div>
          <div
            style={{
              marginTop: 16,
              fontSize: 74,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1.05,
              maxWidth: 960,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 28,
              color: "rgba(255,255,255,0.7)",
              maxWidth: 900,
            }}
          >
            Android (Kotlin), iOS (Swift) and Flutter. Based in Greater Jakarta.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
