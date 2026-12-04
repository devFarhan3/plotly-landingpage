import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#4F3FE0",
          borderRadius: "40px",
        }}
      >
        <svg
          width="132"
          height="132"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="13.8" y="7.2" width="9" height="9" rx="2.1" fill="#F5F3FF" />
          <rect x="13.8" y="18.6" width="9" height="9" rx="2.1" fill="#F5F3FF" />
          <rect x="13.8" y="30" width="9" height="9" rx="2.1" fill="#F5F3FF" />
          <rect x="25.2" y="7.2" width="9" height="9" rx="2.1" fill="#F5F3FF" />
          <rect x="25.2" y="18.6" width="9" height="9" rx="2.1" fill="#FF7A1A" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
