import { ImageResponse } from "next/og";
import { resume } from "@/data/resume";

export const alt = `${resume.name} — ${resume.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          color: "white",
          background: "linear-gradient(120deg,#6d28d9,#ec4899 60%,#f59e0b)",
        }}
      >
        <div style={{ fontSize: 34, opacity: 0.9 }}>{resume.title}</div>
        <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1.05, marginTop: 16 }}>{resume.name}</div>
        <div style={{ fontSize: 34, marginTop: 28, opacity: 0.9 }}>Laravel · Vue.js · React · Mobile &amp; TV apps</div>
      </div>
    ),
    size,
  );
}
