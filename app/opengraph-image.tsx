import { ImageResponse } from "next/og";

// Link preview card (LinkedIn, WhatsApp, X, Slack...). These platforms reject SVG,
// so Next renders this to a PNG at build time. Styled like the paper homepage.

export const alt = "Jeremy Wijaya - Full-Stack Developer & AI Enthusiast portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#f4f0e6";
const INK = "#1c1a17";
const FAINT = "#6b655a";
const RED = "#b3361d";
const MARKER = "#f6dc6a";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      // Full-bleed paper with big type: LinkedIn and chat apps show this card small.
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            padding: "44px 72px",
            background: PAPER,
            color: INK,
          }}
        >
          {/* Masthead, like the top of the homepage. */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              paddingBottom: 14,
              borderBottom: `2px solid ${INK}`,
              fontSize: 26,
              letterSpacing: 3,
            }}
          >
            <span>PROCEEDINGS OF JEREMY WIJAYA</span>
            {/* A drawn dot: the default OG font has no "●" glyph. */}
            <div style={{ display: "flex", alignItems: "center", color: RED }}>
              <div style={{ width: 14, height: 14, borderRadius: 7, marginRight: 12, background: RED }} />
              NOW: FRONTEND INTERN AT BCA
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <div style={{ display: "flex", fontSize: 156, fontWeight: 700, lineHeight: 1.05 }}>
                I ship&nbsp;<span style={{ color: RED, fontStyle: "italic" }}>AI</span>
              </div>
              <div style={{ display: "flex", fontSize: 156, fontWeight: 700, lineHeight: 1.05 }}>to the web.</div>
              <div style={{ display: "flex", marginTop: 28 }}>
                <div style={{ display: "flex", background: MARKER, padding: "0 12px", fontSize: 50 }}>Jeremy Wijaya</div>
              </div>
              <div style={{ display: "flex", marginTop: 12, fontSize: 38, color: FAINT }}>
                Full-Stack Developer · AI Enthusiast
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
