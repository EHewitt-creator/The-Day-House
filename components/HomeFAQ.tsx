"use client";

import { useEffect, type ReactNode } from "react";
import FaqAccordion from "@/components/FaqAccordion";

// Detail-level facts that used to live as full paragraphs in Program
// Details now live here instead — each answer below is the fuller version
// of a short line a visitor already saw in Hours & Pricing. Who it's for,
// the pricing cards, and the three short decision-point lines (payment,
// transportation, care fit) stay visible there; this is where a family
// goes for the rest of the detail once they've decided the basics fit.
//
// The payment item carries id="faq-payment" so Program Details' "Payment
// and coverage details" link can jump straight to it and open it — see
// the hash-opening effect below.
const FAQ_ITEMS: { id?: string; question: string; answer: ReactNode }[] = [
  {
    id: "faq-payment",
    question: "How does payment work?",
    answer: (
      <p>
        The Day House is private pay, and we don&rsquo;t currently accept
        Medicaid. If your family has long-term care insurance, we&rsquo;re
        glad to help you check with your insurer about coverage for adult
        day services — we can&rsquo;t promise reimbursement, but it&rsquo;s
        worth asking.
      </p>
    ),
  },
  {
    question: "Can we extend a half day?",
    answer: (
      <p>
        Additional time within regular operating hours may be arranged in
        advance for $25 per hour, billed in one-hour increments, up to a
        total daily charge of $200.
      </p>
    ),
  },
  {
    question: "What personal care and medication support will you offer?",
    answer: (
      <p>
        We&rsquo;ll provide gentle, respectful support with everyday needs,
        including meal setup and eating cues, toileting schedules, and
        bathroom assistance as needed. Medication reminders will be offered
        at launch, with additional assistance available if a family
        requests it, though we don&rsquo;t plan to offer medication
        administration at launch. Fit is assessed individually.
      </p>
    ),
  },
  {
    question: "Is transportation available?",
    answer: (
      <p>
        Families will arrange transportation at launch. Our{" "}
        <a
          href="/caregiver-resources"
          className="font-semibold text-sage-700 underline underline-offset-2"
        >
          Caregiver Resources
        </a>{" "}
        page lists ride options in the Treasure Valley in the meantime.
      </p>
    ),
  },
  {
    question: "What happens after I join the interest list?",
    answer: (
      <p>
        You&rsquo;ll receive updates about opening, tours, and enrollment
        as our plans are confirmed. Joining the list does not commit you to
        enrollment.
      </p>
    ),
  },
];

export default function HomeFAQ() {
  // Lets a link elsewhere on the page (Program Details' "Payment and
  // coverage details") jump straight to a specific FAQ row and have it
  // already open, rather than landing on a closed question the visitor
  // then has to click again. Runs on mount for a direct hash in the URL,
  // and again on every in-page hash change so clicking the link while
  // already on the homepage works the same way a fresh page load would.
  useEffect(() => {
    function openFromHash() {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      const el = document.getElementById(hash);
      if (el instanceof HTMLDetailsElement) el.open = true;
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <section id="faq" className="scroll-mt-28">
      {/* Bottom trimmed to pair with the Interest List section's own
          trimmed top on the other side of that boundary. Top left at the
          default — the Our Approach → FAQ boundary above wasn't flagged. */}
      <div className="section !pb-12 sm:!pb-16">
        <span className="eyebrow">Questions Families Ask</span>
        <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">A few more details.</h2>

        <div className="mt-8 max-w-2xl">
          {FAQ_ITEMS.map((item) => (
            <FaqAccordion key={item.question} id={item.id} question={item.question}>
              {item.answer}
            </FaqAccordion>
          ))}
        </div>
      </div>
    </section>
  );
}
