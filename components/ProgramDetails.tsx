import type { ReactNode } from "react";

// 2026-12 homepage shorten: this section was rebuilt around the three
// things a family actually needs to find without opening anything —
// who it's for, what it costs, and whether their situation fits — instead
// of a long definition list. Everything else that used to live here in
// full paragraph form (payment/LTC insurance detail, the hourly extension
// rule, medication support, transportation, the longer personal-care
// description) moved into HomeFAQ.tsx below. Nothing was deleted, only
// shortened on this page and kept in full one click away.
//
// 2026-12: rewritten from a single generic sentence ("Adults who need
// daytime support to continue living at home...") to concrete, recognizable
// signs, since the old version just restated the Hero's three facts in the
// same order and said nothing new — a family skimming both sections saw
// the same sentence twice. This version is meant to let someone recognize
// their own situation ("yes, that's my person") rather than describe the
// program from the outside. The four signs are drawn from NADSA's own
// "who adult day services are for" guidance (as summarized by AARP's adult
// day care overview) — paraphrased into our own wording, not copied, and
// chosen to cover routine/memory confusion, isolation, safety alone, and a
// general fit for structured activity, in that order.
// The diagnosis line stays a separate sentence/paragraph on purpose: it's
// a reassurance, not another sign, and risks getting lost if it's tacked
// onto the end of the signs sentence instead of given its own line.
// Location and Opening still aren't repeated here — Opening ("2027") and
// the general area ("Boise metro area") are already in the Hero eyebrow,
// so restating them here would be the exact kind of duplication this
// rewrite was meant to remove.
//
// The AARP "Learn more" link opens in a new tab (target="_blank" +
// rel="noopener noreferrer") since it leaves the site, matching the
// external-link convention already used for resource links in
// ResourceItem.tsx — unlike the Payment and Transportation links below,
// which stay in-tab since they only jump elsewhere on this same site.
const WHO_ITS_FOR: ReactNode = (
  <>
    <p>
      The Day House may be a good fit if your loved one has trouble keeping
      track of a routine or what day it is, seems isolated and could use
      regular company, isn&rsquo;t always safe left alone for long
      stretches, or would do well with structured activities that keep
      them engaged.
    </p>
    <p className="mt-3">
      The program is designed with memory loss and dementia in mind, but a
      diagnosis is not required.
    </p>
    <p className="mt-3">
      <a
        href="https://www.aarp.org/caregiving/home-care/adult-day-care/"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-sage-700 underline underline-offset-2"
      >
        Learn more about adult day care
      </a>{" "}
      from AARP.
    </p>
  </>
);

const SCHEDULE_OPTIONS: {
  label: string;
  hours: string;
  price: string;
  included: string;
}[] = [
  {
    label: "Full Day",
    hours: "8:30 AM–5:30 PM",
    price: "$200 per day",
    included: "Catered lunch and snacks included.",
  },
  {
    label: "Half Day",
    hours: "10:00 AM–2:00 PM",
    price: "$125 per day",
    included: "Catered lunch included.",
  },
];

// Three short decision points, each one or two sentences — these answer
// "can we actually use this" at a glance. The fuller version of Payment
// (LTC insurance detail) lives in the FAQ; Care fit's fuller version
// (plus medication and personal-care detail) also lives there. Payment
// links straight to its FAQ answer since that's the single most common
// follow-up question. Transportation links straight to the Caregiver
// Resources ride-options category instead of routing through the FAQ's
// own (more general) transportation answer, since that's the one most
// families will actually want next.
const DECISION_POINTS: { term: string; description: ReactNode }[] = [
  {
    term: "Payment",
    description: (
      <>
        Private pay. Medicaid is not accepted at launch.{" "}
        <a
          href="#faq-payment"
          className="font-semibold text-sage-700 underline underline-offset-2"
        >
          Payment and coverage details
        </a>
        .
      </>
    ),
  },
  {
    term: "Transportation",
    description: (
      <>
        Families arrange transportation at launch.{" "}
        <a
          href="/caregiver-resources#home-meals-rides"
          className="font-semibold text-sage-700 underline underline-offset-2"
        >
          Explore ride options
        </a>
        .
      </>
    ),
  },
  {
    term: "Care fit",
    description:
      "Members must be able to bear weight for supported transfers and participate safely in a shared setting. Medication reminders offered at launch, with assistance available on request.",
  },
];

function DetailRow({ term, description }: { term: string; description: ReactNode }) {
  return (
    <div className="grid gap-1 py-5 sm:grid-cols-[220px_1fr] sm:gap-6">
      <dt className="text-sm font-semibold uppercase tracking-wide text-sage-700">{term}</dt>
      <dd className="text-base text-ink-700 sm:text-lg">{description}</dd>
    </div>
  );
}

export default function ProgramDetails() {
  return (
    <section id="details" className="scroll-mt-28">
      {/* Top and bottom both trimmed from the default .section py —
          top because Hero's own bottom padding is already fairly tight and
          the two were stacking into a large gap; bottom because Our
          Approach's top is trimmed to match on its side of that boundary. */}
      <div className="section !pb-12 !pt-8 sm:!pb-16 sm:!pt-12">
        <span className="eyebrow">Hours &amp; Pricing</span>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
          Planned hours and pricing.
        </h2>
        <p className="mt-4 max-w-2xl text-base text-ink-500">
          These are our current plans, available Monday through Friday. The
          exact location will be announced before enrollment opens.
        </p>

        <dl className="mt-8 divide-y divide-ink/10 border-t border-ink/10">
          <DetailRow term="Who it's for" description={WHO_ITS_FOR} />
        </dl>

        <div className="border-t border-ink/10 py-8">
          <div className="grid gap-5 sm:grid-cols-2">
            {SCHEDULE_OPTIONS.map((option) => (
              <div key={option.label} className="rounded-xl2 border border-ink/10 p-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-sage-700">
                  {option.label}
                </p>
                <p className="mt-3 text-xl font-semibold text-ink sm:text-2xl">
                  {option.hours}
                </p>
                <p className="mt-1 text-xl font-semibold text-ink sm:text-2xl">
                  {option.price}
                </p>
                <p className="mt-3 text-sm text-ink-700">{option.included}</p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm font-medium text-ink-700">
            Both options include meaningful programming and individualized support.
          </p>
        </div>

        <dl className="divide-y divide-ink/10 border-t border-ink/10">
          {DECISION_POINTS.map((item) => (
            <DetailRow key={item.term} term={item.term} description={item.description} />
          ))}
        </dl>
      </div>
    </section>
  );
}
