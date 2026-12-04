import type { ReactNode } from "react";

// Same native <details>/<summary> pattern as
// caregiver-resources/ResourceAccordion.tsx (fully keyboard-operable, no JS
// needed to open or close, no extra ARIA wiring). That component's children
// slot is shaped for a <ul> of linked resource items; this one instead
// renders a single prose answer under each question, which is the shape a
// homepage FAQ actually needs.
//
// Accepts an optional `id` so a specific row can be a deep-link target
// (see HomeFAQ.tsx's hash-opening effect, for the "Payment and coverage
// details" link in Program Details). scroll-mt-28 is on every row, not
// just the linkable one — harmless when it's not the target, and one less
// thing to remember if another row becomes a deep-link target later.
export default function FaqAccordion({
  id,
  question,
  children,
}: {
  id?: string;
  question: string;
  children: ReactNode;
}) {
  return (
    <details id={id} className="group scroll-mt-28 border-b border-ink/10 py-5 first:border-t">
      <summary
        className="flex cursor-pointer list-none items-center justify-between gap-4 rounded text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600"
      >
        <span>{question}</span>
        <svg
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-sage-600 transition-transform duration-200 group-open:rotate-180"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </summary>
      <div className="mt-3 max-w-2xl text-base text-ink-700">{children}</div>
    </details>
  );
}
