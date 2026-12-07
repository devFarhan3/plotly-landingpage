import React from "react";

interface LogoMarkProps {
  variant?: "light" | "dark";
  className?: string;
}

export function LogoMark({ variant = "light", className = "h-7 w-auto shrink-0" }: LogoMarkProps) {
  const cellFill = variant === "dark" ? "#F4F7FB" : "#0E5A9E";

  return (
    <svg
      viewBox="10 3 28 42"
      role="img"
      aria-label="Plotly"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="11.5" y="4.5" width="11" height="11" rx="2.6" fill={cellFill} />
      <rect x="11.5" y="18.5" width="11" height="11" rx="2.6" fill={cellFill} />
      <rect x="11.5" y="32.5" width="11" height="11" rx="2.6" fill={cellFill} />
      <rect x="25.5" y="4.5" width="11" height="11" rx="2.6" fill={cellFill} />
      <rect x="25.5" y="18.5" width="11" height="11" rx="2.6" fill="#FF7A1A" />
    </svg>
  );
}

interface LogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  taglineText?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Logo({
  variant = "light",
  showTagline = false,
  taglineText = "Every plot. Every rupee. Accounted for.",
  size = "md",
  className = "",
}: LogoProps) {
  const isDarkBg = variant === "dark";
  const wordmarkColor = isDarkBg ? "text-bg" : "text-brand-900";
  const taglineColor = isDarkBg ? "text-on-dark-muted" : "text-muted";

  const sizes = {
    sm: { mark: "h-6 w-auto", text: "text-[20px]" },
    md: { mark: "h-8 w-auto", text: "text-[24px]" },
    lg: { mark: "h-10 w-auto", text: "text-[30px]" },
  }[size];

  return (
    <span dir="ltr" className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <LogoMark variant={variant} className={`${sizes.mark} shrink-0`} />
      <span className="flex flex-col leading-none">
        <span
          className={`plotly-wordmark font-[family-name:var(--font-bricolage)] font-semibold tracking-[-0.045em] ${sizes.text} ${wordmarkColor}`}
        >
          Plotly
        </span>
        {showTagline && (
          <span className={`mt-1 text-[11px] font-medium tracking-[-0.01em] ${taglineColor}`}>
            {taglineText}
          </span>
        )}
      </span>
    </span>
  );
}

export const PlotlyLogo = Logo;

export function KeyPStamp({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Plotly Official Voucher Stamp"
    >
      <path
        d="M20 4C11.7157 4 5 10.7157 5 19V44H15V39H21V34H15V31H22V26H15V19C15 16.2386 17.2386 14 20 14C22.7614 14 25 16.2386 25 19C25 21.7614 22.7614 24 20 24H17V31H20C26.6274 31 32 25.6274 32 19C32 10.7157 26.6274 4 20 4Z"
        fill="var(--brand-900)"
      />
      <circle cx="20" cy="19" r="3" fill="var(--accent)" />
    </svg>
  );
}
