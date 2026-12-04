import Image from "next/image";
import Link from "next/link";
import founderPhoto from "@/public/founders/elvina-and-robbin-home.jpg";

// The combined philosophy + founders section for the shortened pre-launch
// homepage. Previously these were two separate sections (this one, plus a
// standalone FounderLine.tsx) — 2026-12 homepage shorten folded the
// founder teaser into the bottom of this one instead, since both were
// short, both were about trust rather than logistics, and stacking them
// back to back read as two half-empty sections rather than one solid one.
// FounderLine.tsx itself is untouched and still exported; it's just no
// longer imported from page.tsx. Pillars.tsx and DayInLife.tsx remain
// unused here too, for /our-approach only, same as before this change.
//
// The pull-quote h2 is kept exactly as written — it's the one line of this
// section that was explicitly called out to preserve word-for-word. The
// body under it is new copy (a single concrete example) replacing the
// previous two paragraphs, which covered similar ground at greater length.
export default function OurApproach() {
  return (
    <section id="approach" className="scroll-mt-28 bg-sage-50">
      {/* Top trimmed to pair with Program Details' own trimmed bottom on
          the other side of that boundary. Bottom was already trimmed
          earlier (2026-12 wordiness audit) and is unrelated to this
          change — the Our Approach → FAQ boundary itself wasn't flagged. */}
      <div className="section !pb-12 !pt-8 sm:!pb-16 sm:!pt-12">
        <span className="eyebrow">Our Approach</span>

        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-16">
          <h2 className="text-2xl font-semibold leading-snug text-sage-700 sm:text-3xl lg:text-4xl">
            Support should help someone participate in life, not simply keep
            them occupied.
          </h2>

          <p className="text-lg text-ink-700">
            A day might start with coffee and conversation, followed by a
            walk, time in the garden, or a creative project. There&rsquo;s
            room to join in, choose something different, or take a quiet
            break.
          </p>
        </div>

        {/* Founder teaser, folded in from the former FounderLine.tsx.
            Photo first on mobile (stacked), photo at ~40% of the row from
            md: up — same proportions as before, now just living inside
            this section's own padding instead of a separate one. */}
        <div className="mt-12 grid items-center gap-8 border-t border-ink/10 pt-10 md:grid-cols-[2fr_3fr] md:gap-12">
          <Image
            src={founderPhoto}
            alt="Elvina and Robbin Hewitt, founders of The Day House"
            className="aspect-[4/3] w-full rounded-xl2 object-cover"
            placeholder="blur"
            sizes="(min-width: 768px) 40vw, 100vw"
          />
          <div>
            <p className="text-lg text-ink-700">
              The Day House was founded by Elvina Hewitt, RN, MBA, and
              Robbin Hewitt, after careers in emergency care, aging
              services, and healthcare operations.
            </p>
            <Link href="/about" className="btn-ghost mt-3">
              Meet the founders →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
