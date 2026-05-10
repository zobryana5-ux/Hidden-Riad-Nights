import { useState } from "react";
import jsPDF from "jspdf";
import QRCode from "qrcode";

const COUPLE = "Yasmine & Idris";
const VENUE = "Riad Al Noor · Marrakech";
const DATE_STR = "Saturday, the Fourteenth of June · Two Thousand Twenty Six";
const VERSE = "“And He placed between you love and mercy.”  — Surah Ar-Rum 30:21";

export function SaveInvitation() {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      // A5 portrait at 300 dpi-ish via mm units
      const pdf = new jsPDF({ unit: "mm", format: "a5", orientation: "portrait" });
      const w = pdf.internal.pageSize.getWidth(); // 148
      const h = pdf.internal.pageSize.getHeight(); // 210

      // Background
      pdf.setFillColor(44, 24, 16); // amber wall
      pdf.rect(0, 0, w, h, "F");

      // Decorative gold border (zellige-inspired star pattern stroke)
      const goldR = 200, goldG = 151, goldB = 58;
      pdf.setDrawColor(goldR, goldG, goldB);
      pdf.setLineWidth(0.6);
      pdf.rect(8, 8, w - 16, h - 16);
      pdf.setLineWidth(0.2);
      pdf.rect(11, 11, w - 22, h - 22);

      // Star pattern along top & bottom
      drawStarRow(pdf, 14, w);
      drawStarRow(pdf, h - 14, w);

      // Faint center watermark star (large)
      pdf.setDrawColor(goldR, goldG, goldB);
      pdf.setLineWidth(0.15);
      drawStar(pdf, w / 2, h / 2, 38, 0.25);

      // Couple names
      pdf.setTextColor(245, 236, 215); // ivory
      pdf.setFont("times", "italic");
      pdf.setFontSize(28);
      pdf.text(COUPLE, w / 2, 48, { align: "center" });

      // Divider
      pdf.setDrawColor(goldR, goldG, goldB);
      pdf.setLineWidth(0.3);
      pdf.line(w / 2 - 25, 56, w / 2 - 6, 56);
      pdf.line(w / 2 + 6, 56, w / 2 + 25, 56);
      drawStar(pdf, w / 2, 56, 2, 1);

      // Label
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8);
      pdf.setTextColor(212, 168, 67);
      pdf.text("INVITE YOU TO CELEBRATE THEIR WEDDING", w / 2, 68, { align: "center", charSpace: 1.4 });

      // Date
      pdf.setFont("times", "italic");
      pdf.setFontSize(13);
      pdf.setTextColor(245, 236, 215);
      pdf.text(DATE_STR, w / 2, 84, { align: "center", maxWidth: w - 40 });

      pdf.setFontSize(11);
      pdf.text(VENUE, w / 2, 100, { align: "center" });

      // Verse
      pdf.setTextColor(212, 168, 67);
      pdf.setFontSize(10);
      pdf.setFont("times", "italic");
      const verseLines = pdf.splitTextToSize(VERSE, w - 36);
      pdf.text(verseLines, w / 2, 124, { align: "center" });

      // QR code in arch frame
      const qrUrl = typeof window !== "undefined" ? window.location.href : "https://example.com";
      const qrDataUrl = await QRCode.toDataURL(qrUrl, {
        margin: 0,
        color: { dark: "#F5ECD7", light: "#2C181000" },
        width: 400,
      });
      const qrSize = 28;
      const qrX = (w - qrSize) / 2;
      const qrY = 148;
      // Arch frame around QR
      pdf.setDrawColor(goldR, goldG, goldB);
      pdf.setLineWidth(0.4);
      pdf.roundedRect(qrX - 4, qrY - 4, qrSize + 8, qrSize + 8, 2, 2);
      pdf.addImage(qrDataUrl, "PNG", qrX, qrY, qrSize, qrSize);

      // Footer
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(7);
      pdf.setTextColor(245, 236, 215);
      pdf.text("BEHIND THE HIDDEN DOOR", w / 2, h - 18, { align: "center", charSpace: 2 });

      pdf.save("wedding-invitation.pdf");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-gold/70 bg-amber-deep/90 px-5 py-3 backdrop-blur transition-all hover:bg-amber-wall hover:scale-[1.03] glow-gold"
    >
      <span aria-hidden>🏮</span>
      <span className="font-label text-[0.65rem] text-ivory">
        {loading ? "Preparing..." : "Save Invitation"}
      </span>
    </button>
  );
}

function drawStar(
  pdf: jsPDF,
  cx: number,
  cy: number,
  radius: number,
  opacity = 1,
) {
  const points = 8;
  const inner = radius * 0.45;
  const goldR = 200, goldG = 151, goldB = 58;
  // Approximate opacity by blending with background (amber wall: 44,24,16)
  const bg = [44, 24, 16];
  const r = Math.round(goldR * opacity + bg[0] * (1 - opacity));
  const g = Math.round(goldG * opacity + bg[1] * (1 - opacity));
  const b = Math.round(goldB * opacity + bg[2] * (1 - opacity));
  pdf.setDrawColor(r, g, b);
  pdf.setLineWidth(0.2);

  const pts: [number, number][] = [];
  for (let i = 0; i < points * 2; i++) {
    const rr = i % 2 === 0 ? radius : inner;
    const a = (Math.PI / points) * i - Math.PI / 2;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    pdf.line(x1, y1, x2, y2);
  }
  // Restore gold
  pdf.setDrawColor(goldR, goldG, goldB);
}

function drawStarRow(pdf: jsPDF, y: number, w: number) {
  const count = 11;
  const spacing = (w - 30) / (count - 1);
  for (let i = 0; i < count; i++) {
    drawStar(pdf, 15 + i * spacing, y, 1.6, 1);
  }
}
