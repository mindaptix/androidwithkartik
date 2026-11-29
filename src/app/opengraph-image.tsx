import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "AndroidWithKartik — Kartik Setia, Senior Android Engineer";

export default async function OpenGraphImage() {
  const mark = await fs.readFile(path.join(process.cwd(), "public/brand/awk-mark.png"));
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          color: "#fff",
          background:
            "radial-gradient(circle at 15% 10%, rgba(61,220,132,0.30), transparent 50%), radial-gradient(circle at 90% 90%, rgba(106,168,255,0.25), transparent 55%), linear-gradient(160deg, #0b1026 0%, #1b1a46 60%, #3b2546 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "10px 18px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.18)",
            fontSize: 22,
            fontWeight: 700,
            color: "rgba(255,255,255,0.8)",
          }}
        >
          Since 2015 · Gurgaon → Berlin → Bengaluru
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
          <img src={markSrc} width={300} height={300} alt="" />
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "baseline", fontSize: 84, fontWeight: 900, letterSpacing: -2 }}>
              <span>Android</span>
              <span style={{ color: "#3DDC84", fontStyle: "italic", fontWeight: 400, margin: "0 6px" }}>with</span>
              <span>Kartik</span>
            </div>
            <div style={{ fontSize: 34, fontWeight: 700, color: "rgba(255,255,255,0.75)" }}>
              Kartik Setia · Senior Android Engineer
            </div>
            <div style={{ fontSize: 26, fontWeight: 600, color: "rgba(255,255,255,0.55)" }}>
              Kotlin · Jetpack Compose · Speaker · Droidcon
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, fontWeight: 800 }}>
          <span style={{ color: "#3DDC84" }}>{siteConfig.domain}</span>
          <span style={{ color: "rgba(255,255,255,0.55)" }}>From one APK to the world’s stages</span>
        </div>
      </div>
    ),
    size,
  );
}
