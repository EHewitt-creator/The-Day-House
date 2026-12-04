// Not currently rendered on the homepage (2026-12 homepage shorten removed
// it from page.tsx to cut page length — its content largely duplicated
// Program Details' "Who it's for" and the new FAQ's care-fit answer).
// Kept here unused rather than deleted.
//
// A pre-launch "how it will work" explainer, sitting right after Program
// Details so a visitor who now knows what the program offers and costs
// gets an answer to the next question: how do I actually get my loved one
// in. Written entirely in future tense — "we'll invite you to visit," not
// "book your visit" — since there's no physical location yet (see
// LaunchRoadmap.tsx: tours and enrollment come after the space is secured
// and prepared). Every fact here already exists elsewhere on the site
// (Program Details' participant fit, the interest list itself); this just
// explains the process, it doesn't introduce new policy, apart from the
// 2-day attendance recommendation the user gave directly.
const STEPS: { step: string; title: string; description: string }[] = [
  {
    step: "Step 1",
    title: "Join our interest list",
    description:
      "Share a bit about your loved one’s needs. We’ll reach out as enrollment opens.",
  },
  {
    step: "Step 2",
    title: "Tour and conversation",
    description:
      "Once we’re open, we’ll invite you to visit, meet our team, and talk through whether The Day House is the right fit.",
  },
  {
    step: "Step 3",
    title: "Enrollment",
    description:
      "If it’s a good fit, we’ll walk you through scheduling, Full Day or Half Day, and getting started.",
  },
];

export default function GettingStarted() {
  return (
    <section id="getting-started" className="scroll-mt-28">
      {/* Reduced padding (matches LaunchRoadmap.tsx) rather than the
          default .section py-28 at the lg breakpoint — this section sits
          between two full-weight sections (Program Details and the
          founder line), and the default padding on both sides of it was
          stacking into roughly 224px of pure whitespace above and below,
          visibly more than the rest of the page. Top trimmed further than
          bottom (!pt-8 sm:!pt-12 vs !pb-12 sm:!pb-16) — even after the
          first pass the gap into Program Details still read as too much,
          so this side now matches FounderLine.tsx's bottom padding,
          bringing that boundary to the tightest already-accepted gap on
          the page (~112px) rather than inventing a new, smaller one. */}
      <div className="section !pt-8 !pb-12 sm:!pt-12 sm:!pb-16">
        <span className="eyebrow">Before We Open</span>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">How it will work</h2>
        <p className="mt-4 max-w-2xl text-base text-ink-500">
          We’re not open yet, but here’s what to expect once we are.
        </p>

        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {STEPS.map((item) => (
            <li key={item.step} className="rounded-xl2 border border-ink/10 p-6">
              <span className="text-sm font-semibold uppercase tracking-wide text-terracotta-700">
                {item.step}
              </span>
              <h3 className="mt-2 font-serif text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-base text-ink-700">{item.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 max-w-2xl rounded-xl2 border border-ink/10 bg-sage-50 p-6">
          <h3 className="text-base font-semibold text-ink">Who qualifies</h3>
          <p className="mt-2 text-base text-ink-700">
            See{" "}
            <a href="#details" className="font-semibold text-sage-700 underline underline-offset-2">
              Program Details
            </a>{" "}
            above for who the program is designed for. We recommend attending at least two
            days a week.
          </p>
        </div>
      </div>
    </section>
  );
}
