import Image from "next/image";
import Link from "next/link";
import { PortfolioItem } from "@/lib/data";

export default function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <Link
      href={item.href}
      className="card-lift group flex flex-col overflow-hidden border border-stone-200 bg-white"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
        {item.image && !item.flash ? (
          <Image
            src={item.image}
            alt={`${item.title} preview`}
            fill
            className={
              item.imageFit === "contain"
                ? "object-contain object-center p-4"
                : "object-cover object-top"
            }
            sizes="(min-width: 768px) 33vw, 100vw"
          />
        ) : item.flash ? (
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-navy-950 p-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(#E6D6AB 1px, transparent 1px), linear-gradient(90deg, #E6D6AB 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-gold-600 via-gold-300 to-gold-600" />
            <div className="relative flex items-start justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-300">
                {item.group}
              </span>
              <span
                className={
                  item.flash.status === "live"
                    ? "flex items-center gap-1.5 border border-gold-400/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-gold-300"
                    : "border border-paper-50/25 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-paper-50/50"
                }
              >
                {item.flash.status === "live" && !item.flash.badge && (
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-400" />
                )}
                {item.flash.badge ?? (item.flash.status === "live" ? "Live" : "Coming soon")}
              </span>
            </div>
            <div className="relative">
              <div className="flex items-end gap-3">
                <span
                  className={
                    "font-display text-6xl leading-none tracking-tight transition-transform duration-300 group-hover:scale-105 " +
                    (item.flash.status === "live" ? "text-gold-400" : "text-gold-400/40")
                  }
                >
                  {item.flash.formNo}
                </span>
                <span className="pb-1 font-mono text-[10px] uppercase leading-snug tracking-wider text-paper-50/55">
                  {item.flash.yearLabel ?? `Tax Year ${item.flash.taxYear}`}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[10px] uppercase tracking-wider">
                {item.flash.steps.map((st, i) => (
                  <span key={st.label} className="flex items-center gap-1.5">
                    {i > 0 && <span className="text-paper-50/30">→</span>}
                    <span className={st.done ? "text-paper-50" : "text-paper-50/40"}>
                      {st.done ? "✓ " : ""}
                      {st.label}
                    </span>
                  </span>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="h-px w-full bg-gold-400/30" />
              {item.flash.proof && (
                <p className="mt-2.5 font-mono text-[10px] uppercase tracking-wider text-paper-50/60">
                  {item.flash.proof.label}{" "}
                  <span className="text-gold-300">{item.flash.proof.value}</span>{" "}
                  <span className="text-paper-50/45">{item.flash.proof.note ?? "✓ ties in both"}</span>
                </p>
              )}
              <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-paper-50">
                {item.hasVideo && (
                  <svg viewBox="0 0 24 24" className="h-3 w-3 fill-gold-400">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
                {item.flash.stats}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-navy-950 p-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-300">
              {item.group}
            </span>
            <div>
              <div className="h-px w-full bg-gold-400/30" />
              <h4 className="mt-3 font-display text-base leading-snug text-paper-50">
                {item.title}
              </h4>
              <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider text-paper-50/50">
                {item.category}
              </span>
            </div>
          </div>
        )}

        {item.hasVideo && !item.flash && (
          <span className="absolute bottom-2 right-2 flex items-center gap-1.5 bg-navy-950/85 px-2.5 py-1 text-[11px] font-medium text-paper-50">
            <svg viewBox="0 0 24 24" className="h-3 w-3 fill-gold-400">
              <path d="M8 5v14l11-7z" />
            </svg>
            Video Demo
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="font-mono text-xs uppercase tracking-wider text-gold-600">
          {item.category}
        </span>
        <h3 className="mt-2 font-display text-lg text-navy-900">{item.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
          {item.description}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-navy-900 group-hover:text-gold-600">
          View Case Study
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
        </span>
      </div>
    </Link>
  );
}
