import type { Metadata } from "next";
import Container from "@/components/Container";
import CaseStudyHeader from "@/components/CaseStudyHeader";
import Button from "@/components/Button";
import SeabreezeGallery from "@/components/SeabreezeGallery";
import DocDownloads from "@/components/DocDownloads";
import { seabreezeVideos, seabreezeDocs, seabreezeReturns } from "@/lib/data";

export const metadata: Metadata = {
  title: "Form 1040 Case Study: Shareholder Returns",
  description:
    "Two shareholder Form 1040s built from Form 1120-S Schedule K-1s in ProConnect and Drake: Schedule E, Form 7203 basis, and the QBI deduction. Video walkthroughs and masked PDFs.",
};

const covered = [
  "Schedule K-1 income carried to Schedule E",
  "Form 7203 stock and debt basis, including capital contributions and a shareholder loan",
  "W-2 officer wages and the QBI deduction (Form 8995)",
  "The same return prepared in two programs and compared line by line",
];

export default function Form1040CaseStudy() {
  const videos = seabreezeVideos.filter((v) => v.group === "1040");
  const docs = seabreezeDocs.filter((d) => d.group === "1040");
  return (
    <>
      <CaseStudyHeader
        category="US Tax Preparation Training"
        title="Shareholder Form 1040s"
        meta="Individual Returns · Mock Case · Tax Year 2025 · ProConnect and Drake"
      />

      <section className="py-16 md:py-20">
        <Container className="max-w-5xl">
          <div className="max-w-3xl">
            <p className="text-base leading-relaxed text-ink-700">
              These two individual returns belong to the owners of Seabreeze Creative Studio LLC,
              the fictional S corporation in the Form 1120-S case. Madison Parker owns 60% and is
              an investor only. Ethan Mitchell owns 40% and works full time as CEO. Each return
              starts from the Schedule K-1 and was prepared in both Intuit ProConnect Tax and
              Drake Tax.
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

          <div className="mt-12 border-t border-stone-200 pt-10">
            <SeabreezeGallery videos={videos} initialN={4} />
          </div>

          <div className="mt-16 border-t border-stone-200 pt-10">
            <h2 className="font-display text-2xl text-navy-900">Results</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-500">
              Both programs produce the same figures on every line shown.
            </p>
            <div className="mt-6 overflow-x-auto border border-stone-200">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-navy-950 text-paper-50">
                  <tr>
                    <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wider">Shareholder</th>
                    <th className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider">AGI</th>
                    <th className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider">QBI deduction</th>
                    <th className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider">Taxable income</th>
                    <th className="px-4 py-3 text-right font-mono text-[11px] font-medium uppercase tracking-wider">Total tax</th>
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
              Social Security numbers are masked and each page is marked as a training sample.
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
            <Button href="/portfolio/form-1120s" variant="ghost">
              See the full Form 1120-S case
            </Button>
            <Button href="/portfolio/form-1040-roll-forward" variant="ghost">
              See the 2024 to 2025 roll-forward case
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
