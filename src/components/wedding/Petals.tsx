import { useEffect, useMemo, useState } from "react";

export function Petals({ count = 14 }: { count?: number }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 14 + Math.random() * 12,
        size: 8 + Math.random() * 10,
        drift: (Math.random() - 0.5) * 200,
        rotate: Math.random() * 360,
      })),
    [count],
  );

  if (!mounted) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute block"
          style={{
            left: `${p.left}%`,
            top: 0,
            width: p.size,
            height: p.size * 1.3,
            background:
              "radial-gradient(ellipse at 50% 30%, var(--blossom) 0%, var(--ivory) 60%, transparent 100%)",
            borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
            transform: `rotate(${p.rotate}deg)`,
            animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite`,
            // @ts-expect-error css var
            "--drift": `${p.drift}px`,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}
