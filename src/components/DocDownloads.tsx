import type { SeabreezeDoc } from "@/lib/data";

export default function DocDownloads({ docs }: { docs: SeabreezeDoc[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {docs.map((d) => (
        <li key={d.href}>
          <a
            href={d.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-4 border border-stone-200 bg-white p-4 transition-colors hover:border-navy-900/40"
          >
            <span>
              <span className="block text-sm font-medium text-navy-900">{d.label}</span>
              <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-ink-500">
                {d.detail}
              </span>
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-gold-600">PDF ↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
