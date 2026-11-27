import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Link preview card (LinkedIn, WhatsApp, X, Slack...). These platforms reject SVG,
// so Next renders this to a PNG at build time. Styled like the paper homepage.

export const alt = "Jeremy Wijaya - Full-Stack Developer & AI Enthusiast portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const DESK = "#e6dfcf";
const PAPER = "#f4f0e6";
const INK = "#1c1a17";
const FAINT = "#6b655a";
const RED = "#b3361d";
const MARKER = "#f6dc6a";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", "pasfoto_jere.jpeg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 36, background: DESK }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            padding: "40px 64px",
            background: PAPER,
            color: INK,
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          }}
        >
          {/* Masthead, like the top of the homepage. */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              paddingBottom: 14,
              borderBottom: `2px solid ${INK}`,
              fontSize: 22,
              letterSpacing: 3,
            }}
          >
            <span>PROCEEDINGS OF JEREMY WIJAYA</span>
            {/* A drawn dot: the default OG font has no "●" glyph. */}
            <div style={{ display: "flex", alignItems: "center", color: RED }}>
              <div style={{ width: 12, height: 12, borderRadius: 6, marginRight: 12, background: RED }} />
              NOW: FRONTEND INTERN AT BCA
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 56 }}>
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <div style={{ display: "flex", fontSize: 104, fontWeight: 700, lineHeight: 1.05 }}>
                I ship&nbsp;<span style={{ color: RED, fontStyle: "italic" }}>AI</span>
              </div>
              <div style={{ display: "flex", fontSize: 104, fontWeight: 700, lineHeight: 1.05 }}>to the web.</div>
              <div style={{ display: "flex", marginTop: 28 }}>
                <div style={{ display: "flex", background: MARKER, padding: "0 10px", fontSize: 36 }}>Jeremy Wijaya</div>
              </div>
              <div style={{ display: "flex", marginTop: 10, fontSize: 30, color: FAINT }}>
                Full-Stack Developer · AI Enthusiast
              </div>
            </div>
            <div style={{ display: "flex", padding: 8, background: "#fff", border: `1px solid ${FAINT}` }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
              <img src={photoSrc} alt="" width={230} height={230} style={{ objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
