import type { ReactNode } from "react";

// Native <details>/<summary> rather than a hand-built widget — fully
// keyboard-operable (Tab to the trigger, Enter/Space to toggle) and
// screen-reader-friendly with no extra ARIA wiring needed, and no
// JavaScript required to open or close. `list-none` plus the
// marker/::-webkit-details-marker resets remove the browser's default
// triangle so the custom chevron below is the only indicator.
//
// focus-visible styling is set directly here (rather than added to
// globals.css's shared a/button/input/... focus-visible rule) since
// <summary> isn't in that shared list and this page is the only place a
// <details> trigger exists today — contained to this component instead of
// widening a global rule for one new use.
export default function ResourceAccordion({
  id,
  question,
  children,
}: {
  id?: string;
  question: string;
  children: ReactNode;
}) {
  return (
    <details
      id={id}
      className="group scroll-mt-28 border-b border-ink/10 py-5 first:border-t"
    >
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
      <ul className="mt-3 divide-y divide-ink/10">{children}</ul>
    </details>
  );
}
