import type { StartHereEntry } from "@/lib/caregiverResources";

// The three fixed "Start Here" entries — always visible, never collapsed
// behind an accordion, each with its own tap-to-call action and a
// separate, descriptive website link (not "org name as the only link",
// since this row needs two distinct actions rather than one).
export default function StartHereCard({ entry }: { entry: StartHereEntry }) {
  return (
    <li className="rounded-xl2 border border-ink/10 bg-cream-50 p-5 sm:p-6">
      <p className="text-lg font-semibold text-ink">{entry.question}</p>
      <p className="mt-2 text-base font-semibold text-sage-700">{entry.org}</p>
      <p className="mt-1 text-base text-ink-700">{entry.description}</p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <a href={entry.phone.href} className="btn-secondary">
          Call {entry.phone.display}
        </a>
        <a
          href={entry.website.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-base font-semibold text-terracotta-700 underline decoration-terracotta-300 underline-offset-4 hover:decoration-terracotta-600"
        >
          {entry.website.label}: {entry.org}
        </a>
      </div>
    </li>
  );
}
