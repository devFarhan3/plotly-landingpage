import { ImageResponse } from "next/og";

export const alt = "Plotly — Every plot. Every rupee. Accounted for.";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px 72px",
          background: "#02294A",
          color: "#F4F7FB",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <svg width="46" height="68" viewBox="10 3 28 42" fill="none">
            <rect x="11.5" y="4.5" width="11" height="11" rx="2.6" fill="#F5F3FF" />
            <rect x="11.5" y="18.5" width="11" height="11" rx="2.6" fill="#F5F3FF" />
            <rect x="11.5" y="32.5" width="11" height="11" rx="2.6" fill="#F5F3FF" />
            <rect x="25.5" y="4.5" width="11" height="11" rx="2.6" fill="#F5F3FF" />
            <rect x="25.5" y="18.5" width="11" height="11" rx="2.6" fill="#FF7A1A" />
          </svg>
          <span
            style={{
              fontSize: "40px",
              fontWeight: 600,
              letterSpacing: "-0.045em",
              color: "#F5F3FF",
            }}
          >
            Plotly
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "900px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#F5F3FF",
            }}
          >
            Know what is paid. Chase what is not.
          </div>
          <div style={{ fontSize: "26px", color: "#C2DDF7", lineHeight: 1.4 }}>
            Plot &amp; Housing Society Software for Pakistan · Bank-confirmed vouchers, zero double bookings, and 14 audit PDFs.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              background: "#FF7A1A",
              color: "#02294A",
              fontSize: "22px",
              fontWeight: 600,
              padding: "12px 26px",
              borderRadius: "999px",
            }}
          >
            Every plot. Every rupee. Accounted for.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
