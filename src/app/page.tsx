import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import LedgerRule from "@/components/LedgerRule";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import {
  services,
  certifications,
  site,
  softwareStack,
  showcases,
  offerings,
  howIWork,
  qboVideoDemos,
  seabreezeVideos,
  pacificRidgeVideos,
  seabreezeDocs,
  pacificRidgeDocs,
  rollForwardDocs,
  itemizedDocs,
} from "@/lib/data";

export default function Home() {
  const totalVideos = qboVideoDemos.length + seabreezeVideos.length + pacificRidgeVideos.length;
  const totalDownloads = seabreezeDocs.length + pacificRidgeDocs.length + rollForwardDocs.length + itemizedDocs.length;
  const proof = [
    { value: String(totalVideos), label: "Demo videos you can watch" },
    { value: "2", label: "Full mock tax cases, 1120-S and 1065" },
    { value: "3", label: "Tax programs: ProConnect, Drake, and CCH Axcess (internship)" },
    { value: String(totalDownloads), label: "Workpapers and masked returns to download" },
  ];

  return (
    <>
      {/* HERO — styled as a statement header: ledger-lined background, */}
      {/* mono meta line standing in for a statement's reference row. */}
      <section className="relative overflow-hidden border-b border-stone-200 bg-navy-950">
        <div className="absolute inset-0 bg-ledger-lines opacity-40" aria-hidden="true" />
        <Container className="relative py-20 md:py-28">
          <div className="grid items-center gap-14 md:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="ledger-rule mb-6 max-w-md">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-gold-300 whitespace-nowrap">
                  Statement of Services · {new Date().getFullYear()}
                </span>
              </div>
              <h1 className="font-display text-hero text-paper-50">
                {site.name}
              </h1>
              <p className="mt-5 font-mono text-sm uppercase tracking-wide text-gold-300 md:text-base">
                {site.title}
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper-50/75">
                {site.headline}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Button href="/portfolio#tax-preparation" variant="primary" className="!bg-gold-500 !border-gold-500 !text-navy-950 hover:!bg-gold-400">
                  Watch the Demos
                </Button>
                <Button href={site.resumeHref} variant="secondary" external className="!border-paper-50/30 !text-paper-50 hover:!bg-paper-50/10 hover:!border-paper-50">
                  Download CV
                </Button>
                <Button href={site.calendly} variant="ghost" external className="!border-paper-50/30 !text-gold-300 hover:!bg-paper-50/10">
                  Book a Call
                </Button>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xs md:max-w-sm">
              <div className="absolute -inset-4 border border-gold-400/25" aria-hidden="true" />
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-paper-50/10 bg-navy-900 shadow-lift">
                <Image
                  src="/images/profile.jpg"
                  alt={`${site.name}, ${site.title}`}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(min-width: 768px) 384px, 320px"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* PROOF STRIP */}
      <section className="border-b border-stone-200 bg-white">
        <Container>
          <dl className="grid grid-cols-2 divide-stone-200 md:grid-cols-4 md:divide-x">
            {proof.map((p) => (
              <div key={p.label} className="px-4 py-8 text-center md:px-6">
                <dt className="font-display text-4xl text-navy-900">{p.value}</dt>
                <dd className="mt-2 font-mono text-[11px] uppercase tracking-wider text-ink-500">
                  {p.label}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* SHOWCASE: the demo videos are the proof */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Watch me work"
            title="Don't take my word for it. Watch the returns get prepared."
            description="Each case is a complete, fictional client taken from raw books to finished returns, screen-recorded in the same software your firm uses. Use them to check how I navigate the programs, how I document, and how I catch my own mistakes."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {showcases.map((c) => (
              <div key={c.title} className="card-lift flex h-full flex-col border border-stone-200 bg-white p-7">
                <span className="font-mono text-[11px] uppercase tracking-wider text-gold-600">{c.kicker}</span>
                <h3 className="mt-3 font-display text-xl text-navy-900">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{c.summary}</p>
                <ul className="mt-5 flex flex-1 flex-col gap-2 border-t border-stone-100 pt-5">
                  {c.proves.map((line) => (
                    <li key={line} className="flex items-start gap-2 text-sm text-ink-700">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-gold-500" />
                      {line}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-wider text-ink-500">{c.stat}</p>
                <Link
                  href={c.href}
                  className="mt-3 inline-flex w-fit items-center gap-2 text-sm font-medium text-navy-900 hover:text-gold-600"
                >
                  {c.cta} <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* SOFTWARE STACK */}
      <section className="border-y border-stone-200 bg-stone-100/60 py-16 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Software"
            title="Where I already work, and what is coming next"
            description="Tools shown on video are marked as demos. The rest come from internship training on mock returns and from corporate experience."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {softwareStack.map((t) => (
              <li key={t.name} className="border border-stone-200 bg-white p-4">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-sm font-medium text-navy-900">{t.name}</span>
                  <span
                    className={`flex-shrink-0 font-mono text-[10px] uppercase tracking-wider ${
                      t.status === "demo" ? "text-gold-600" : "text-ink-500"
                    }`}
                  >
                    {t.status === "demo" ? "On video" : t.status === "next" ? "Coming next" : "Experience"}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-ink-500">{t.note}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="grid gap-12 md:grid-cols-2">
            <SectionHeading
              eyebrow="About"
              title="Real bookkeeping experience, plus tax preparation you can watch"
              description="A Management Accounting graduate with hands-on experience in accounting support, QuickBooks Online, and Microsoft Dynamics 365 Business Central, now preparing mock US returns in ProConnect and Drake with every step on video."
            />
            <div className="flex flex-col justify-between gap-6">
              <p className="text-base leading-relaxed text-ink-500">
                Every engagement is approached the same way: organize the records first,
                document the workflow, then support accurate reporting. My tax work so
                far is on mock returns, built as review-ready support: I prepare and tie out,
                and your CPA or preparer signs off.
              </p>
              <Link
                href="/about"
                className="inline-flex w-fit items-center gap-2 text-sm font-medium text-navy-900 hover:text-gold-600"
              >
                Read the full profile <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="border-y border-stone-200 bg-stone-100/60 py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="What I can take on"
            title="Extra hands for month-end and for tax season"
            description="Scoped as support work under your firm's review. Pick the pieces that clear your backlog."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {offerings.map((o) => (
              <div key={o.title} className="border border-navy-900 bg-navy-950 p-7">
                <h3 className="font-display text-xl text-paper-50">{o.title}</h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {o.items.map((line) => (
                    <li key={line} className="flex items-start gap-2 text-sm text-paper-50/80">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-gold-400" />
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.code} service={service} />
            ))}
          </div>
        </Container>
      </section>

      {/* HOW I WORK */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="How I work"
              title="A repeatable process, documented at every step"
              description="The same four steps run through every case on this site, so you can see exactly what you would get on a real file."
            />
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-medium text-navy-900 hover:text-gold-600"
            >
              View all case studies <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howIWork.map((st) => (
              <li key={st.n} className="border border-stone-200 bg-white p-6">
                <span className="font-mono text-xs tabular text-gold-600">{st.n}</span>
                <h3 className="mt-3 font-display text-lg text-navy-900">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{st.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 border border-dashed border-gold-500/60 bg-gold-500/5 p-7">
            <span className="font-mono text-[11px] uppercase tracking-wider text-gold-600">In progress</span>
            <h3 className="mt-2 font-display text-xl text-navy-900">More 1040 walkthroughs and Xero demos on the way</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-500">
              Screen-recorded walkthroughs of the two individual Form 1040 cases and a Xero series (I am
              Xero Advisor certified) are being recorded now and will be added to the portfolio as
              they are finished. If there is a
              return type or workflow you want to see, tell me and I will build it next.
            </p>
            <div className="mt-5">
              <Button href="/contact" variant="secondary">
                Request a demo
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* CERTIFICATIONS STRIP */}
      <section className="border-y border-stone-200 bg-navy-950 py-16">
        <Container>
          <LedgerRule label="Certifications on file" />
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {certifications.map((cert) => (
              <div key={cert.title} className="flex items-baseline gap-3">
                <span className="font-mono text-xs tabular text-gold-300/70">{cert.year}</span>
                <span className="text-sm text-paper-50/80">{cert.title}</span>
              </div>
            ))}
          </div>
          <Link
            href="/certifications"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-gold-300 hover:text-gold-400"
          >
            View certificates <span aria-hidden="true">→</span>
          </Link>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <Container className="text-center">
          <h2 className="font-display text-display-lg text-navy-900">
            Need extra hands for month-end or tax season?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-500">
            Watch a demo, then tell me what is piling up. I will suggest a small first project so you can judge the work.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href={site.calendly} variant="primary" external>
              Book a Call
            </Button>
            <Button href="/contact" variant="secondary">
              Send a Message
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
