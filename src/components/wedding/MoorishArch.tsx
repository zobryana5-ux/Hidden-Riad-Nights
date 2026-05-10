import type { ReactNode } from "react";
import feeImg from "../../assets/fee.jpeg";
/**
 * Carved Moorish arch frame that wraps its content naturally.
 * The arch grows with the content height instead of forcing an aspect ratio.
 */
export function MoorishArch({
  children,
  className = "",
  fill = "var(--ivory)",
}: {
  children: ReactNode;
  className?: string;
  fill?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute top-1.5 left-0 w-full  overflow-hidden rounded-t-[185px]">
        <img src={feeImg} alt="" className="w-full h-full object-cover opacity-80" />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <svg
        viewBox="0 0 400 200"
        preserveAspectRatio="none"
        className="relative z-10 block w-full"
        style={{ height: "auto" }}
        aria-hidden
      >
        <defs>
          <linearGradient id="archGoldFrame" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--gold)" />
            <stop offset="50%" stopColor="var(--gold-soft)" />
            <stop offset="100%" stopColor="var(--gold)" />
          </linearGradient>
        </defs>
        {/* Pointed Moorish arch top */}
        <path
          d="M0 200 L0 120 Q0 0 200 0 Q400 0 400 120 L400 200 Z"
          fill="none"
          stroke="url(#archGoldFrame)"
          strokeWidth="1.5"
        />
        <path
          d="M10 200 L10 122 Q10 12 200 12 Q390 12 390 122 L390 200"
          fill="none"
          stroke="var(--gold)"
          strokeOpacity="0.5"
          strokeWidth="0.6"
        />
        {/* Apex star */}
        <g transform="translate(200 36)">
          <path
            d="M0 -10 L3 -3 L10 -2 L4 3 L6 10 L0 6 L-6 10 L-4 3 L-10 -2 L-3 -3 Z"
            fill="var(--gold)"
            opacity="0.85"
          />
        </g>
      </svg>

      {/* Body — same fill, gold side borders */}
      <div
        className="relative -mt-px px-7 sm:px-10 pb-10 pt-2"
        style={{
          backgroundColor: fill,
          borderLeft: "1.5px solid var(--gold)",
          borderRight: "1.5px solid var(--gold)",
          borderBottom: "1.5px solid var(--gold)",
          boxShadow:
            "inset 0 0 0 8px transparent, inset 10px 0 0 -9px var(--gold), inset -10px 0 0 -9px var(--gold)",
        }}
      >
        {children}
      </div>
    </div>
  );
}
