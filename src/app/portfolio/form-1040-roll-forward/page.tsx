import type { Metadata } from "next";
import Container from "@/components/Container";
import CaseStudyHeader from "@/components/CaseStudyHeader";
import Button from "@/components/Button";
import DocDownloads from "@/components/DocDownloads";
import { rollForwardDocs, rollForwardResults } from "@/lib/data";

export const metadata: Metadata = {
  title: "Form 1040 Roll-Forward Case: 2024 to 2025",
  description:
    "A mock repeat-client Form 1040 rolled forward from 2024 to 2025 in ProConnect: capital loss carryover, head of household, and the child tax credit. Masked PDFs and a one-page review sheet.",
  openGraph: {
    title: "Form 1040 Roll-Forward Case: 2024 to 2025",
    description:
      "A mock repeat-client Form 1040 rolled forward from 2024 to 2025 in ProConnect: capital loss carryover, head of household, and the child tax credit. Masked PDFs and a one-page review sheet.",
    images: [{ url: "/og/og-1040-rollforward.png", width: 1200, height: 630 }],
  },
};

const covered = [
  "Rolling the 2024 return forward and checking what carried over against the new organizer",
  "A capital loss carryover: $5,200 in, a $1,150 gain absorbed, $3,000 deducted, $1,050 out to 2026",
  "Forms 8949 and Schedule D, the $3,000 loss limit, and the 2025 standard deduction",
  "Head of household and the child tax credit, with the Form 8867 due diligence checklist",
  "Changes between years: new address, a closed bank account, a new credit union, and a new job title",
];

const reviewPoints = [
  "A rolled-forward return is not the same as a correct return. Address, bank, payers and dependents copy over, so each one is compared with the new organizer.",
  "The carryover has to tie across years: the 2024 Schedule D, the 2025 carryover worksheet, and the amount carried to 2026.",
  "Amounts that change every year, like the standard deduction and the credit amount, are confirmed in the software.",
];

export default function Form1040RollForwardCase() {
  return (
    <>
      <CaseStudyHeader
        category="US Tax Preparation Training"
        title="Form 1040 Roll-Forward: 2024 to 2025"
        meta="Individual Return · Mock Case · ProConnect · Drake version coming"
      />

      <section className="py-16 md:py-20">
        <Container className="max-w-5xl">
          <div className="max-w-3xl">
            <p className="text-base leading-relaxed text-ink-700">
              This is a training case with a fictional taxpayer, Nadia Farrow, a head of household
              with one child. She is a repeat client, so the work starts from her prior-year
              return. I prepared the 2024 return and the 2025 return in Intuit ProConnect Tax,
              then compared the 2025 return with the 2024 one and with the new organizer.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {covered.map((line) => (
                <li key={line} className="flex items-start gap-2 text-sm text-ink-700">
                  <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-gold-500" />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16 border-t border-stone-200 pt-10">
            <h2 className="font-display text-2xl text-navy-900">What changed from 2024 to 2025</h2>
            <div className="mt-6 overflow-x-auto border border-stone-200">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-navy-950 text-paper-50">
                  <tr>
                    <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wider">Item</th>
                    <th className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider">2024</th>
                    <th className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider">2025</th>
                  </tr>
                </thead>
                <tbody>
                  {rollForwardResults.map((r) => (
                    <tr key={r.item} className="border-t border-stone-200 bg-white">
                      <td className="px-4 py-3 text-ink-700">{r.item}</td>
                      <td className="px-4 py-3 text-right font-mono text-navy-900">{r.y24}</td>
                      <td className="px-4 py-3 text-right font-mono text-navy-900">{r.y25}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-16 border-t border-stone-200 pt-10">
            <h2 className="font-display text-2xl text-navy-900">What I check on a roll-forward</h2>
            <ul className="mt-6 flex max-w-3xl flex-col gap-3">
              {reviewPoints.map((line) => (
                <li key={line} className="flex items-start gap-2 text-sm leading-relaxed text-ink-700">
                  <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-gold-500" />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16 border-t border-stone-200 pt-10">
            <h2 className="font-display text-2xl text-navy-900">Downloads</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-500">
              Social Security numbers, bank details and other identifiers are masked, and each
              page is marked as a training sample. The same return in Drake Tax is coming next.
            </p>
            <div className="mt-6">
              <DocDownloads docs={rollForwardDocs} />
            </div>
          </div>

          <p className="mt-14 border-t border-stone-200 pt-8 text-sm leading-relaxed text-ink-500">
            This is a training exercise built on a fictional taxpayer, not an independently filed
            return. Actual client tax preparation is performed under professional guidance.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/portfolio#tax-preparation" variant="secondary">
              Back to Portfolio
            </Button>
            <Button href="/portfolio/form-1040" variant="ghost">
              See the shareholder Form 1040 case
            </Button>
            <Button href="/portfolio/form-1040-itemized" variant="ghost">
              See the itemized deductions and credits case
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
