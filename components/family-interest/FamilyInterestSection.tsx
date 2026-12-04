import dynamic from "next/dynamic";

// dynamic() (not a plain import) splits the form's JS — the two-step field
// set, its validation, and its submit/success states — into its own chunk
// instead of bundling it into the same JS the whole homepage has to parse
// and execute before the page is interactive. ssr stays on (the default),
// so the server-rendered HTML is unaffected: a visitor's first paint still
// shows the real form, not a placeholder, and there's nothing here for a
// crawler or a no-JS visitor to miss. Only the JS needed to make its fields
// interactive loads as a separate, deferred request.
const FamilyInterestForm = dynamic(() => import("@/components/family-interest/FamilyInterestForm"));

export default function FamilyInterestSection() {
  return (
    <section id="interest" className="scroll-mt-28 bg-cream-100">
      {/* Top trimmed to pair with the FAQ's own trimmed bottom on the
          other side of that boundary. Bottom left at the default — the
          boundary into the footer below wasn't flagged. */}
      <div className="section !pt-8 sm:!pt-12 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div>
          <span className="eyebrow">Interest List</span>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
            Interested in The Day House?
          </h2>
          <p className="mt-5 text-lg text-ink-700">
            Join the list for updates about the location, opening, tours,
            final hours, pricing, and enrollment availability.
          </p>
          <p className="mt-6 rounded-xl2 bg-sage-50 p-4 text-base font-medium text-sage-700">
            Joining the list does not commit you to enrollment. Your input
            helps shape a program that works for Boise-area families.
          </p>
          <p className="mt-4 text-base text-ink-700">
            Not ready to join the list yet?{" "}
            <a href="/survey" className="font-semibold text-terracotta-700 underline">
              Take our planning survey
            </a>{" "}
            instead &mdash; it&rsquo;s optional, anonymous-friendly, and
            still helps us plan hours and pricing.
          </p>
        </div>

        <div className="rounded-2xl border border-ink/5 bg-cream p-6 shadow-soft sm:p-10">
          <FamilyInterestForm />
        </div>
      </div>
    </section>
  );
}
