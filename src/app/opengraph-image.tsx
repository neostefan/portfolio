import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const alt = `${site.name}, ${site.role.toLowerCase()}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#003c33", color: "#fff" }}>
        <div style={{ fontSize: 34 }}>{site.name}</div>
        <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: -3 }}>Web and mobile products, built end to end.</div>
        <div style={{ fontSize: 30, color: "#ffad9b" }}>{site.role}</div>
      </div>
    ),
    size,
  );
}
