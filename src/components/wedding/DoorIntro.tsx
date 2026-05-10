import { useEffect, useState } from "react";

type Phase = "dark" | "glow" | "reveal" | "done";

export function DoorIntro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<Phase>("dark");

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase("glow"), 400),
      setTimeout(() => setPhase("reveal"), 2200),
      setTimeout(() => {
        setPhase("done");
        onDone();
      }, 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  if (phase === "done") return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      style={{
        backgroundColor: "var(--charcoal)",
        opacity: phase === "reveal" ? 0 : 1,
        transition: "opacity 1.2s ease",
      }}
    >
      {/* Warm radial glow grows behind the arch */}
      <div
        className="absolute inset-0 transition-opacity duration-[2000ms] ease-out"
        style={{
          background:
            "radial-gradient(ellipse at 50% 55%, oklch(0.78 0.16 65 / 0.7) 0%, oklch(0.55 0.14 50 / 0.3) 30%, transparent 65%)",
          opacity: phase === "dark" ? 0 : 1,
        }}
      />

      {/* Soft floor light puddle */}
      <div
        className="absolute left-1/2 -translate-x-1/2 transition-opacity duration-[2000ms]"
        style={{
          bottom: "12%",
          width: "60vw",
          height: 80,
          background:
            "radial-gradient(ellipse at center, oklch(0.78 0.16 65 / 0.55) 0%, transparent 70%)",
          opacity: phase === "dark" ? 0 : 1,
          filter: "blur(8px)",
        }}
      />

      {/* Centered arched silhouette */}
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div
          className="relative w-full max-w-[420px]"
          style={{
            transform:
              phase === "reveal" ? "scale(1.6)" : phase === "glow" ? "scale(1)" : "scale(0.96)",
            opacity: phase === "reveal" ? 0 : 1,
            transition: "transform 2s cubic-bezier(0.4,0,0.2,1), opacity 1.4s ease",
          }}
        >
          <ArchSilhouette />
        </div>
      </div>

      {/* Text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6">
        <p
          className="font-label text-[0.65rem] sm:text-xs text-ivory transition-opacity duration-1000"
          style={{
            opacity: phase === "glow" ? 1 : 0,
            transform: "translateY(140px)",
            color: "var(--gold-soft)",
          }}
        >
          behind the hidden door
        </p>
      </div>
    </div>
  );
}

function ArchSilhouette() {
  return (
    <svg viewBox="0 0 400 560" className="w-full h-auto" aria-hidden>
      <defs>
        <radialGradient id="archLight" cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="oklch(0.85 0.16 75 / 0.95)" />
          <stop offset="60%" stopColor="oklch(0.65 0.16 60 / 0.4)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <linearGradient id="archGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--gold-soft)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Glow inside arch */}
      <path
        d="M40 540 L40 240 Q40 30 200 30 Q360 30 360 240 L360 540 Z"
        fill="url(#archLight)"
      />

      {/* Carved arch outline */}
      <path
        d="M40 540 L40 240 Q40 30 200 30 Q360 30 360 240 L360 540"
        fill="none"
        stroke="url(#archGold)"
        strokeWidth="1.5"
      />
      <path
        d="M52 540 L52 245 Q52 42 200 42 Q348 42 348 245 L348 540"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="0.6"
        strokeOpacity="0.5"
      />

      {/* Decorative star at apex */}
      <g transform="translate(200 70)">
        <path
          d="M0 -14 L4 -4 L14 -2 L6 4 L8 14 L0 9 L-8 14 L-6 4 L-14 -2 L-4 -4 Z"
          fill="var(--gold-soft)"
          opacity="0.85"
        />
      </g>
    </svg>
  );
}
