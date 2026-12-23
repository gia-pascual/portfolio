import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import CaseStudyHeader from "@/components/CaseStudyHeader";
import Button from "@/components/Button";
import SeabreezeGallery from "@/components/SeabreezeGallery";
import DocDownloads from "@/components/DocDownloads";
import {
  seabreezeVideos,
  seabreezeDocs,
  seabreezeTieOut,
  seabreezeReturns,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Form 1120-S Case Study: Seabreeze Creative Studio LLC",
  description:
    "A connected mock tax case: Excel workpaper and adjusting entries, a Form 1120-S in ProConnect and Drake, and two shareholder 1040s, with 7 video walkthroughs and masked PDFs.",
  openGraph: {
    title: "Form 1120-S Case Study: Seabreeze Creative Studio LLC",
    description:
      "A connected mock tax case: Excel workpaper and adjusting entries, a Form 1120-S in ProConnect and Drake, and two shareholder 1040s, with 7 video walkthroughs and masked PDFs.",
    images: [{ url: "/og/og-1120s.png", width: 1200, height: 630 }],
  },
};

const steps = [
  "Build the Excel workpaper and record the adjusting entries",
  "Key the workpaper into the Form 1120-S in ProConnect, then Drake",
  "Flow the Schedule K-1s into each shareholder's Form 1040",
  "Tie every number back to the workpaper and across both programs",
];

export default function Form1120SCaseStudy() {
  const docs = seabreezeDocs.filter((d) => d.group !== "1040");
  return (
    <>
      <CaseStudyHeader
        category="US Tax Preparation Training"
        title="Seabreeze Creative Studio LLC"
        meta="Form 1120-S · Mock Case · Tax Year 2025 · ProConnect and Drake"
      />

      <section className="py-16 md:py-20">
        <Container className="max-w-5xl">
          <div className="max-w-3xl">
            <p className="text-base leading-relaxed text-ink-700">
              One fictional graphic-design company, taken from raw books to filed-ready returns.
              Seabreeze Creative Studio LLC is an S corporation owned by Madison Parker (60%) and
              Ethan Mitchell (40%). I prepared the Excel workpaper and adjusting entries, built
              the Form 1120-S in both Intuit ProConnect Tax and Drake Tax, then carried the
              Schedule K-1s into two shareholder Form 1040s. The seven videos below walk through
              each step. Start with the overview.
            </p>
            <ul className="mt-6 flex flex-col gap-2">
              {steps.map((line, i) => (
                <li key={line} className="flex items-start gap-3 text-sm text-ink-700">
                  <span className="mt-0.5 font-mono text-xs text-gold-600">0{i + 1}</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 border-t border-stone-200 pt-10">
            <SeabreezeGallery videos={seabreezeVideos} initialN={7} startHereN={7} />
          </div>

          <div className="mt-16 border-t border-stone-200 pt-10">
            <h2 className="font-display text-2xl text-navy-900">Tie-out</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-500">
              The same numbers, traced from the workpaper to the return. Each program-level figure
              below is identical in ProConnect and Drake.
            </p>
            <div className="mt-6 overflow-x-auto border border-stone-200">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-navy-950 text-paper-50">
                  <tr>
                    <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wider">Item</th>
                    <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wider">Where it lives</th>
                    <th className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider">Amount</th>
                    <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wider">Agrees</th>
                  </tr>
                </thead>
                <tbody>
                  {seabreezeTieOut.map((r) => (
                    <tr key={r.item} className="border-t border-stone-200 bg-white">
                      <td className="px-4 py-3 text-ink-700">{r.item}</td>
                      <td className="px-4 py-3 text-ink-500">{r.ref}</td>
                      <td className="px-4 py-3 text-right font-mono text-navy-900">{r.value}</td>
                      <td className="px-4 py-3 text-xs text-gold-600">{r.match}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-10 font-display text-lg text-navy-900">Shareholder returns</h3>
            <div className="mt-4 overflow-x-auto border border-stone-200">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-stone-100">
                  <tr>
                    <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wider text-ink-500">Shareholder</th>
                    <th className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider text-ink-500">AGI</th>
                    <th className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider text-ink-500">QBI deduction</th>
                    <th className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider text-ink-500">Taxable income</th>
                    <th className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider text-ink-500">Total tax</th>
                  </tr>
                </thead>
                <tbody>
                  {seabreezeReturns.map((r) => (
                    <tr key={r.name} className="border-t border-stone-200 bg-white">
                      <td className="px-4 py-3 text-ink-700">
                        {r.name}
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-500">{r.role}</span>
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-navy-900">{r.agi}</td>
                      <td className="px-4 py-3 text-right font-mono text-navy-900">{r.qbi}</td>
                      <td className="px-4 py-3 text-right font-mono text-navy-900">{r.taxable}</td>
                      <td className="px-4 py-3 text-right font-mono text-navy-900">{r.tax}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-16 border-t border-stone-200 pt-10">
            <h2 className="font-display text-2xl text-navy-900">Downloads</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-500">
              Identifying numbers are masked and each return page is marked as a training sample.
              The two shareholder returns are on the{" "}
              <Link href="/portfolio/form-1040" className="text-navy-900 underline underline-offset-2">
                Form 1040 page
              </Link>
              .
            </p>
            <div className="mt-6">
              <DocDownloads docs={docs} />
            </div>
          </div>

          <p className="mt-14 border-t border-stone-200 pt-8 text-sm leading-relaxed text-ink-500">
            This is a training exercise built on fictional taxpayers, not an independently filed
            return. Actual client tax preparation is performed under professional guidance.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/portfolio#tax-preparation" variant="secondary">
              Back to Portfolio
            </Button>
            <Button href="/portfolio/form-1040" variant="ghost">
              See the shareholder 1040s
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
