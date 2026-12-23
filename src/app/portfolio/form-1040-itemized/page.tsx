import type { Metadata } from "next";
import Container from "@/components/Container";
import CaseStudyHeader from "@/components/CaseStudyHeader";
import Button from "@/components/Button";
import DocDownloads from "@/components/DocDownloads";
import { itemizedDocs, itemizedScheduleA, itemizedResults } from "@/lib/data";

export const metadata: Metadata = {
  title: "Form 1040 Case: Itemized Deductions and Credits",
  description:
    "A mock joint Form 1040 prepared in Drake Tax: Schedule A, a federal disaster casualty loss, noncash gifts on Form 8283, the child tax credit, and the adoption, education and energy credits. Masked federal return.",
  openGraph: {
    title: "Form 1040 Case: Itemized Deductions and Credits",
    description:
      "A mock joint Form 1040 prepared in Drake Tax: Schedule A, a federal disaster casualty loss, noncash gifts on Form 8283, and the adoption, education and energy credits. Masked federal return.",
    images: [{ url: "/og/og-1040-itemized.png", width: 1200, height: 630 }],
  },
};

const covered = [
  "Schedule A built from source documents, with the 2025 SALT cap and the medical floor applied",
  "A flood loss in a federally declared disaster worked on Form 4684, which floors to zero",
  "Cash and noncash gifts, with Form 8283 Section A for the shares and the clothing",
  "Gambling losses limited to winnings, and a car loan interest deduction on Schedule 1-A",
  "Three dependents split between the child tax credit and the credit for other dependents",
  "Adoption (special needs), education and energy credits, including carryforwards to 2026",
];

const reviewPoints = [
  "Noncash gifts over $500 need Form 8283. My first print had the right deduction but no form, so I added both gifts in Section A.",
  "Adding the form doubled the noncash line on Schedule A (4,080 instead of 2,040) because the gifts were entered in two places. The refund did not move, because the credits were capped by the tax, but the credit carryforwards did. I removed the duplicate and re-checked every line.",
  "A refund that matches is not proof the return is right. I check the lines that feed the carryforwards too.",
  "Keep Form 4684 in the print set even when the loss is nil. It answers the client's question about why a disaster gave no deduction.",
];

export default function Form1040ItemizedCase() {
  return (
    <>
      <CaseStudyHeader
        category="US Tax Preparation Training"
        title="Form 1040: Itemized Deductions and Credits"
        meta="Individual Return · Mock Case · Tax Year 2025 · Drake Tax"
      />

      <section className="py-16 md:py-20">
        <Container className="max-w-5xl">
          <div className="max-w-3xl">
            <p className="text-base leading-relaxed text-ink-700">
              This is a training case with fictional taxpayers: Gerald and Patrice Hollingsworth, a
              married couple filing jointly with three dependents. I worked from a prior-year
              return, a tax organizer and the year&apos;s tax documents, and prepared the federal
              return in Drake Tax. The case is built to test the details that are easy to miss on
              an itemizing client.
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
            <h2 className="font-display text-2xl text-navy-900">Schedule A</h2>
            <div className="mt-6 overflow-x-auto border border-stone-200">
              <table className="w-full min-w-[520px] text-left text-sm">
                <tbody>
                  {itemizedScheduleA.map((r, i) => (
                    <tr
                      key={r.item}
                      className={
                        "border-t border-stone-200 " +
                        (i === itemizedScheduleA.length - 1 ? "bg-navy-950 text-paper-50" : "bg-white")
                      }
                    >
                      <td className={"px-4 py-3 " + (i === itemizedScheduleA.length - 1 ? "" : "text-ink-700")}>{r.item}</td>
                      <td className={"px-4 py-3 text-right font-mono " + (i === itemizedScheduleA.length - 1 ? "" : "text-navy-900")}>{r.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-16 border-t border-stone-200 pt-10">
            <h2 className="font-display text-2xl text-navy-900">The federal return</h2>
            <div className="mt-6 overflow-x-auto border border-stone-200">
              <table className="w-full min-w-[520px] text-left text-sm">
                <tbody>
                  {itemizedResults.map((r) => (
                    <tr key={r.item} className="border-t border-stone-200 bg-white">
                      <td className="px-4 py-3 text-ink-700">{r.item}</td>
                      <td className="px-4 py-3 text-right font-mono text-navy-900">{r.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-16 border-t border-stone-200 pt-10">
            <h2 className="font-display text-2xl text-navy-900">What I caught on review</h2>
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
              The federal return only. Social Security numbers, addresses, bank details and
              preparer identifiers are masked, and each page is marked as a training sample. The
              print shows the software&apos;s trial watermark.
            </p>
            <div className="mt-6">
              <DocDownloads docs={itemizedDocs} />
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
            <Button href="/portfolio/form-1040-roll-forward" variant="ghost">
              See the 2024 to 2025 roll-forward case
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
