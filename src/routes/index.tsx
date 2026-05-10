import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import courtyardImg from "@/assets/riad-courtyard.jpg";
import lanternImg from "@/assets/lantern.png";
import zelligeImg from "@/assets/zellige.jpg";
import { DoorIntro } from "@/components/wedding/DoorIntro";
import { StarDivider } from "@/components/wedding/StarDivider";
import { MoorishArch } from "@/components/wedding/MoorishArch";
import { Petals } from "@/components/wedding/Petals";
import { Countdown } from "@/components/wedding/Countdown";
import { RsvpForm } from "@/components/wedding/RsvpForm";
import { SaveInvitation } from "@/components/wedding/SaveInvitation";

export const Route = createFileRoute("/")({
  component: Index,
});

const COUPLE_FIRST = "Yasmine";
const COUPLE_SECOND = "Idris";
const WEDDING_DATE = new Date("2026-06-14T18:00:00");
const DATE_LABEL = "the Fourteenth of June, 2026";
const VENUE = "Riad Al Noor";
const CITY = "Marrakech, Morocco";

function Index() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    if (introDone) document.body.style.overflow = "";
    else document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [introDone]);

  return (
    <main className="relative min-h-screen bg-amber-wall text-ivory">
      {!introDone && <DoorIntro onDone={() => setIntroDone(true)} />}

      <Hero />
      <Story />
      <Moment />
      <Invitation />
      <Rsvp />
      <Footer />
      <SaveInvitation />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${courtyardImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-amber-wall/40 via-transparent to-amber-wall/90" />
      <div
        className="absolute inset-0 animate-water-shimmer"
        style={{
          background:
            "radial-gradient(ellipse at 50% 75%, oklch(0.78 0.13 70 / 0.18) 0%, transparent 50%)",
        }}
      />
      <Petals count={10} />

      <div
        className="relative z-10 text-center px-6 py-24 max-w-3xl mx-auto animate-fade-rise"
        style={{ animationDelay: "0.4s" }}
      >
        <p className="font-label text-[0.65rem] text-gold mb-8">behind the hidden door</p>

        <h1 className="font-display italic leading-[0.95] text-ivory">
          <span className="block text-5xl sm:text-7xl md:text-8xl">{COUPLE_FIRST}</span>
          <span className="block font-display not-italic text-2xl sm:text-3xl text-black my-3">
            &
          </span>
          <span className="block text-5xl sm:text-7xl md:text-8xl">{COUPLE_SECOND}</span>
        </h1>

        <div className="my-10">
          <StarDivider />
        </div>

        <p className="font-label text-[0.7rem] text-ivory/85">
          invite you to celebrate their wedding
        </p>

        <p className="mt-6 font-display italic text-2xl sm:text-3xl text-gradient-gold">
          {DATE_LABEL}
        </p>

        <div className="mt-14 max-w-md mx-auto">
          <p className="font-display italic text-lg sm:text-xl text-ivory/90 leading-relaxed">
            “And He placed between you love and mercy.”
          </p>
          <p className="mt-3 font-label text-[0.6rem] text-gold/80">surah ar-rum 30:21</p>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="relative py-32 sm:py-40 px-6 overflow-hidden bg-amber-wall">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: `url(${zelligeImg})`, backgroundSize: "300px" }}
      />
      <div className="relative max-w-xl mx-auto text-center">
        <p className="font-label text-[0.65rem] text-gold mb-10">the story</p>

        <MoorishArch className="mx-auto" fill="oklch(0.18 0.04 45)">
          <div className="text-center pt-2">
            <p className="font-display italic text-xl sm:text-2xl leading-relaxed text-ivory/95">
              They met on a quiet street in Fes — both lost, both reaching for the same hand-drawn
              map.
            </p>
            <p className="mt-5 font-display italic text-xl sm:text-2xl leading-relaxed text-ivory/95">
              He laughed first. She forgot the way home.
            </p>

            <div className="mt-8 flex justify-center text-gold">
              <BowlOfBlossoms />
            </div>
            <p className="mt-3 font-label text-[0.55rem] text-gold/70">
              orange blossom · fes · two thousand twenty-three
            </p>
          </div>
        </MoorishArch>
      </div>
    </section>
  );
}

function Moment() {
  return (
    <section
      className="relative py-32 sm:py-40 px-6 overflow-hidden"
      style={{ backgroundColor: "var(--cobalt)" }}
    >
      <div
        className="absolute inset-0 opacity-[0.10]"
        style={{
          backgroundImage: `url(${zelligeImg})`,
          backgroundSize: "260px",
        }}
      />
      {/* Lantern at top */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 sm:w-40 animate-lantern-sway">
        <div
          className="absolute inset-0 -z-10 animate-soft-glow"
          style={{
            background: "radial-gradient(circle, oklch(0.78 0.18 65 / 0.55) 0%, transparent 70%)",
            transform: "scale(2.2)",
          }}
        />
        <img src={lanternImg} alt="" className="w-full" />
      </div>

      <Petals count={16} />

      <div className="relative z-10 max-w-2xl mx-auto text-center pt-40">
        <p className="font-label text-[0.65rem] text-gold mb-10">the moment</p>

        <p className="font-display italic text-2xl sm:text-3xl text-gradient-gold leading-relaxed mb-10">
          Under the lanterns, he chose her. Forever.
        </p>

        <p className="font-display italic text-lg sm:text-xl text-ivory/90 leading-relaxed max-w-xl mx-auto">
          A courtyard hushed by fountain light. A ring kept close for eleven months. A whispered yes
          that the orange blossoms heard before anyone else.
        </p>

        <div className="my-12">
          <StarDivider />
        </div>

        <div className="max-w-md mx-auto">
          <p className="font-display italic text-lg sm:text-xl text-ivory/90 leading-relaxed">
            “They are a garment for you and you are a garment for them.”
          </p>
          <p className="mt-3 font-label text-[0.6rem] text-gold/80">surah al-baqarah 2:187</p>
        </div>
      </div>
    </section>
  );
}

function Invitation() {
  return (
    <section className="relative py-32 sm:py-40 px-6 overflow-hidden bg-amber-deep">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url(${courtyardImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center 70%",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-amber-deep via-amber-deep/70 to-amber-deep" />

      <div className="relative max-w-md mx-auto">
        <MoorishArch className="w-full">
          <div className="text-center pt-2 text-amber-wall">
            <Monogram />
            <div className="my-5 flex justify-center text-gold">
              <InlineStarLine />
            </div>
            <p className="font-label text-[0.6rem] text-gold/90">together with their families</p>

            <h2 className="font-display italic text-2xl sm:text-3xl mt-4 text-amber-wall">
              {COUPLE_FIRST} & {COUPLE_SECOND}
            </h2>

            <p className="font-body italic text-sm text-amber-wall/75 mt-3">
              invite you to their wedding celebration
            </p>

            <div className="my-5 flex justify-center text-gold">
              <InlineStarLine />
            </div>

            <p className="font-display text-lg text-gold">{DATE_LABEL}</p>
            <p className="font-body text-sm text-amber-wall/80 mt-1">Six in the evening</p>
            <p className="font-display italic text-base text-amber-wall mt-4">{VENUE}</p>
            <p className="font-body text-xs text-amber-wall/70">{CITY}</p>

            <div className="my-5 flex justify-center text-gold">
              <InlineStarLine />
            </div>

            <p className="font-label text-[0.6rem] text-gold/90">dinner · celebration · dancing</p>
          </div>
        </MoorishArch>

        <div className="mt-10 text-center space-y-4">
          <Countdown target={WEDDING_DATE} />
          <a
            href="https://maps.google.com/?q=Marrakech+Morocco"
            target="_blank"
            rel="noreferrer"
            className="inline-block font-label text-[0.65rem] text-gold border-b border-gold/40 hover:border-gold transition"
          >
            view location →
          </a>
        </div>
      </div>
    </section>
  );
}

function Rsvp() {
  return (
    <section className="relative py-32 sm:py-40 px-6 bg-amber-wall">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url(${zelligeImg})`,
          backgroundSize: "300px",
        }}
      />
      <div className="relative max-w-2xl mx-auto text-center">
        <p className="font-label text-[0.65rem] text-gold mb-6">rsvp</p>
        <p className="font-display italic text-xl sm:text-2xl text-ivory/90 mb-12">
          There is a lantern lit for you here.
        </p>
        <RsvpForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative py-16 px-6 bg-amber-deep text-center">
      <div className="flex justify-center mb-4 text-gold">
        <InlineStarLine />
      </div>
      <p className="font-label text-[0.6rem] text-gold/70">behind the hidden door</p>
      <p className="font-display italic text-sm text-ivory/60 mt-2">
        Kindly Created By{" "}
        <a
          href="https://wa.link/izxj50"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold-light hover:underline"
        >
          Bad Labs
        </a>
        .
      </p>
    </footer>
  );
}

function BowlOfBlossoms() {
  return (
    <svg width="80" height="40" viewBox="0 0 80 40" fill="none" aria-hidden>
      <path d="M10 22 Q40 38 70 22 L66 30 Q40 42 14 30 Z" fill="currentColor" opacity="0.7" />
      <circle cx="28" cy="18" r="4" fill="var(--blossom)" />
      <circle cx="40" cy="14" r="4.5" fill="var(--blossom)" />
      <circle cx="52" cy="18" r="4" fill="var(--blossom)" />
      <circle cx="34" cy="20" r="3" fill="var(--blossom)" opacity="0.8" />
      <circle cx="46" cy="20" r="3" fill="var(--blossom)" opacity="0.8" />
      <circle cx="28" cy="18" r="1" fill="currentColor" />
      <circle cx="40" cy="14" r="1" fill="currentColor" />
      <circle cx="52" cy="18" r="1" fill="currentColor" />
    </svg>
  );
}

function Monogram() {
  return (
    <div className="mx-auto w-16 h-16 flex items-center justify-center">
      <svg
        viewBox="0 0 64 64"
        className="w-full h-full text-gold"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      >
        <circle cx="32" cy="32" r="28" />
        <path
          d="M32 4 L36 28 L60 32 L36 36 L32 60 L28 36 L4 32 L28 28 Z"
          fill="currentColor"
          opacity="0.6"
        />
        <text
          x="32"
          y="38"
          textAnchor="middle"
          className="font-display"
          fontSize="14"
          fill="var(--amber-wall)"
          fontStyle="italic"
        >
          Y&I
        </text>
      </svg>
    </div>
  );
}

function InlineStarLine() {
  return (
    <svg width="120" height="10" viewBox="0 0 120 10" aria-hidden>
      <line x1="0" y1="5" x2="50" y2="5" stroke="currentColor" strokeWidth="0.5" />
      <path
        d="M60 1 L62 4 L65 4.5 L62.5 6.5 L63.5 10 L60 8 L56.5 10 L57.5 6.5 L55 4.5 L58 4 Z"
        fill="currentColor"
      />
      <line x1="70" y1="5" x2="120" y2="5" stroke="currentColor" strokeWidth="0.5" />
    </svg>
  );
}
