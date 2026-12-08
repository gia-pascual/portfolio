"use client";

import { useState } from "react";
import VideoEmbed from "./VideoEmbed";
import type { SeabreezeVideo } from "@/lib/data";

export default function SeabreezeGallery({
  videos,
  initialN,
  startHereN,
}: {
  videos: SeabreezeVideo[];
  initialN: number;
  startHereN?: number;
}) {
  const [activeN, setActiveN] = useState(initialN);
  const active = videos.find((v) => v.n === activeN) ?? videos[0];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl text-navy-900">
          Video {active.n} of 7: {active.title}
        </h3>
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-500">
          {active.software}
        </span>
      </div>
      <VideoEmbed key={active.youtubeId} youtubeId={active.youtubeId} title={active.title} />
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-700">{active.description}</p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v) => {
          const isActive = v.n === active.n;
          return (
            <li key={v.n}>
              <button
                type="button"
                onClick={() => setActiveN(v.n)}
                aria-pressed={isActive}
                className={`group flex w-full items-start gap-3 border p-4 text-left transition-colors ${
                  isActive
                    ? "border-navy-900 bg-navy-900 text-paper-50"
                    : "border-stone-200 bg-white hover:border-navy-900/40"
                }`}
              >
                <span
                  className={`flex h-8 w-8 flex-shrink-0 items-center justify-center font-mono text-xs ${
                    isActive ? "bg-gold-400 text-navy-950" : "bg-stone-100 text-navy-900"
                  }`}
                >
                  {v.n}
                </span>
                <span>
                  <span className="block text-sm font-medium leading-snug">{v.title}</span>
                  <span
                    className={`mt-1 block font-mono text-[10px] uppercase tracking-wider ${
                      isActive ? "text-gold-300" : "text-ink-500"
                    }`}
                  >
                    {v.short}
                    {startHereN === v.n ? " · Start here" : ""}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
