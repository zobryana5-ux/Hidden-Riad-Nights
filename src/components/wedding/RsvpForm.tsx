import { useState } from "react";
import { Petals } from "./Petals";

export function RsvpForm() {
  const [submitted, setSubmitted] = useState(false);
  const [attending, setAttending] = useState<"yes" | "no" | null>(null);

  if (submitted) {
    return (
      <div className="relative min-h-[280px] flex items-center justify-center">
        <Petals count={20} />
        <p className="font-display italic text-2xl sm:text-3xl text-ivory text-center px-4">
          Your lantern is lit. We will see you there. 🏮
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="mx-auto max-w-xl space-y-8"
    >
      <Field label="Full Name" name="name" required />
      <Field label="Number of Guests" name="guests" type="number" defaultValue="1" required />
      <Field label="Dietary Notes (optional)" name="diet" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
        <ArchToggle
          active={attending === "yes"}
          onClick={() => setAttending("yes")}
          label="Honoured to Attend 🏮"
        />
        <ArchToggle
          active={attending === "no"}
          onClick={() => setAttending("no")}
          label="With Warmest Regrets 🌸"
        />
      </div>

      <div className="flex justify-center pt-4">
        <ArchSubmit />
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="font-label text-[0.65rem] text-gold">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        defaultValue={defaultValue}
        className="mt-2 block w-full bg-transparent border-0 border-b border-gold/40 text-ivory font-body py-2 outline-none focus:border-gold transition-colors"
      />
    </label>
  );
}

function ArchToggle({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative h-16 transition-all"
      style={{ filter: active ? "drop-shadow(0 0 12px oklch(0.72 0.13 75 / 0.6))" : "none" }}
    >
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path
          d="M5 55 L5 28 Q5 5 100 5 Q195 5 195 28 L195 55 Z"
          fill={active ? "oklch(0.55 0.13 50 / 0.5)" : "transparent"}
          stroke="var(--gold)"
          strokeWidth="1.2"
        />
      </svg>
      <span className="relative font-label text-[0.7rem] text-ivory">{label}</span>
    </button>
  );
}

function ArchSubmit() {
  return (
    <button type="submit" className="relative h-14 w-48 group transition-all hover:scale-[1.02]">
      <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path
          d="M5 55 L5 28 Q5 5 100 5 Q195 5 195 28 L195 55 Z"
          fill="transparent"
          stroke="var(--gold)"
          strokeWidth="1.5"
          className="transition-all"
        />
      </svg>
      <span className="relative font-label text-xs text-gold group-hover:text-gold-soft transition-colors">
        Confirm
      </span>
    </button>
  );
}
