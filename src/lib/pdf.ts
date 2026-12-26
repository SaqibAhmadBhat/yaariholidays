import type { GeneratedItinerary, TourPackage } from "@/types";
import { BUSINESS_INFO } from "@/data/business";

export async function downloadPackagePdf(pkg: TourPackage) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 44;
  const maxWidth = 507;
  let y = 52;

  const ensureSpace = (needed = 48) => {
    if (y + needed > 780) {
      doc.addPage();
      y = 52;
    }
  };

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(20, 56, 124);
  doc.text(BUSINESS_INFO.name, margin, y);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(82, 96, 113);
  y += 16;
  doc.text(BUSINESS_INFO.address.full, margin, y);
  y += 13;
  doc.text(
    `${BUSINESS_INFO.founder.name}: ${BUSINESS_INFO.founder.phone}  |  ${BUSINESS_INFO.salesManager.name}: ${BUSINESS_INFO.salesManager.phones[0]}`,
    margin,
    y
  );

  y += 24;
  doc.setDrawColor(216, 56, 44);
  doc.setLineWidth(1.5);
  doc.line(margin, y, margin + 80, y);

  y += 22;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(28, 36, 48);
  const titleLines = doc.splitTextToSize(pkg.title, maxWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 19;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(31, 81, 63);
  doc.text(`${pkg.subtitle} • ${pkg.routeStops.join(" -> ")}`, margin, y);
  y += 18;

  doc.setTextColor(28, 36, 48);
  doc.setFontSize(10);
  const overviewLines = doc.splitTextToSize(pkg.overview, maxWidth);
  doc.text(overviewLines, margin, y);
  y += overviewLines.length * 14 + 12;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(`Pricing: ${BUSINESS_INFO.priceDisclaimer} (Suggested Itinerary Subject to Confirmation)`, margin, y);
  y += 20;

  doc.setFontSize(12);
  doc.setTextColor(20, 56, 124);
  doc.text("Day-by-Day Suggested Itinerary", margin, y);
  y += 16;

  for (const day of pkg.itinerary) {
    ensureSpace(80);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(28, 36, 48);
    doc.text(`Day ${day.day}: ${day.title}`, margin, y);
    y += 14;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(82, 96, 113);
    doc.text(`Overnight: ${day.overnight}  |  Drive: ${day.driveSummary}`, margin, y);
    y += 14;

    doc.setTextColor(28, 36, 48);
    for (const h of day.highlights) {
      const lines = doc.splitTextToSize(`• ${h}`, maxWidth - 12);
      ensureSpace(lines.length * 13 + 8);
      doc.text(lines, margin + 10, y);
      y += lines.length * 13;
    }
    y += 8;
  }

  ensureSpace(90);
  y += 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(20, 56, 124);
  doc.text("Important Local Advisories", margin, y);
  y += 14;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(28, 36, 48);
  for (const note of [...pkg.importantNotes, ...pkg.exclusions.slice(0, 3)]) {
    const lines = doc.splitTextToSize(`• ${note}`, maxWidth);
    ensureSpace(lines.length * 13 + 6);
    doc.text(lines, margin, y);
    y += lines.length * 13;
  }

  doc.save(`${pkg.slug}-yaari-holidays-itinerary.pdf`);
}

export async function downloadCustomPlanPdf(plan: GeneratedItinerary) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 44;
  const maxWidth = 507;
  let y = 52;

  const ensureSpace = (needed = 48) => {
    if (y + needed > 780) {
      doc.addPage();
      y = 52;
    }
  };

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(20, 56, 124);
  doc.text("Yaari Holidays — Customised Kashmir Itinerary", margin, y);
  y += 18;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(82, 96, 113);
  doc.text(
    `${BUSINESS_INFO.address.full} | ${BUSINESS_INFO.founder.phone} / ${BUSINESS_INFO.salesManager.phones[0]}`,
    margin,
    y
  );

  y += 24;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(28, 36, 48);
  doc.text(plan.title, margin, y);
  y += 16;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(
    `Route: ${plan.routeSummary.join(" -> ")}  |  Quotation Status: ${BUSINESS_INFO.priceDisclaimer}`,
    margin,
    y
  );
  y += 22;

  for (const day of plan.days) {
    ensureSpace(75);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(20, 56, 124);
    doc.text(`${day.dateLabel}: ${day.title}`, margin, y);
    y += 14;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(82, 96, 113);
    doc.text(`Overnight: ${day.overnightStay}  |  Transit: ${day.estimatedDrive}`, margin, y);
    y += 14;
    doc.setTextColor(28, 36, 48);
    for (const act of day.activities) {
      const lines = doc.splitTextToSize(`• ${act}`, maxWidth - 10);
      ensureSpace(lines.length * 13 + 6);
      doc.text(lines, margin + 10, y);
      y += lines.length * 13;
    }
    y += 8;
  }

  doc.save(`${plan.id}-yaari-holidays.pdf`);
}
