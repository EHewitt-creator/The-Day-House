import Link from "next/link";
import Image from "next/image";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import {
  FOOTER_NOTE,
  RESOURCE_SECTIONS,
  REVIEWED,
  START_HERE,
  URGENT_HELP,
  WORKBOOK_CALLOUT,
} from "@/lib/caregiverResources";
import StartHereCard from "@/components/caregiver-resources/StartHereCard";
import ResourceAccordion from "@/components/caregiver-resources/ResourceAccordion";
import ResourceItem from "@/components/caregiver-resources/ResourceItem";
import HashAccordionOpener from "@/components/caregiver-resources/HashAccordionOpener";
import workbookCover from "@/public/resources/navigating-dementia-workbook-cover.png";

export const metadata = pageMetadata({
  title: "Caregiver Resources in Boise & the Treasure Valley",
  description:
    "Find help with memory changes, caregiving, and aging at home in Boise and the Treasure Valley — crisis lines, respite care, meals, rides, classes, and benefits help, all in one place.",
  path: "/caregiver-resources",
});

export default function CaregiverResourcesPage() {
  return (
    <section className="section">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd("Caregiver Resources", "/caregiver-resources")),
        }}
      />
      <HashAccordionOpener />

      {/* 1. Page intro */}
      <span className="eyebrow">Caregiver Resources</span>
      <h1 className="mt-4 max-w-3xl text-4xl font-semibold sm:text-5xl">
        You don&rsquo;t have to figure this out alone.
      </h1>
      <p className="mt-6 max-w-2xl text-xl text-ink-700">
        Find help with memory changes, caregiving, and aging at home in
        Boise and the Treasure Valley. Start with what you need today.
      </p>
      <p className="mt-3 max-w-2xl text-sm text-ink-500">
        Information reviewed {REVIEWED}. Programs and eligibility can
        change — see the note at the bottom of this page.
      </p>

      {/* 2. Start here — always visible, never collapsed */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold text-ink sm:text-3xl">Start here</h2>
        <ul className="mt-5 grid gap-4 lg:grid-cols-3">
          {START_HERE.map((entry) => (
            <StartHereCard key={entry.org} entry={entry} />
          ))}
        </ul>

        {/* Visually and structurally separate from the three entries above
            — its own card, not a fourth list item, so it never reads as
            "one more thing to call for the same kind of help." */}
        <div className="mt-5 rounded-xl2 border-2 border-terracotta-500 bg-terracotta-50 p-5 sm:p-6">
          <p className="text-lg font-semibold text-ink">{URGENT_HELP.heading}</p>
          <p className="mt-2 text-base text-ink-700">
            If someone is in immediate danger,{" "}
            <a
              href="tel:911"
              className="font-semibold text-terracotta-700 underline decoration-terracotta-400 underline-offset-4 hover:decoration-terracotta-700"
            >
              call 911
            </a>
            . For a mental health crisis, suicidal thoughts, or emotional
            distress,{" "}
            <a
              href="tel:988"
              className="font-semibold text-terracotta-700 underline decoration-terracotta-400 underline-offset-4 hover:decoration-terracotta-700"
            >
              call
            </a>{" "}
            or{" "}
            <a
              href="sms:988"
              className="font-semibold text-terracotta-700 underline decoration-terracotta-400 underline-offset-4 hover:decoration-terracotta-700"
            >
              text 988
            </a>
            .
          </p>
        </div>
      </div>

      {/* 3. What do you need help with? — five accordions, collapsed by default */}
      <div className="mt-14">
        <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
          What do you need help with?
        </h2>
        <div className="mt-5">
          {RESOURCE_SECTIONS.map((sectionItem) => (
            <ResourceAccordion
              key={sectionItem.id}
              id={sectionItem.id}
              question={sectionItem.question}
            >
              {sectionItem.items.map((item) => (
                <ResourceItem key={item.org ?? item.linkLabel} item={item} />
              ))}
            </ResourceAccordion>
          ))}
        </div>
      </div>

      {/* 4. Workbook callout — visible without opening a section. Text and
          button stack above the cover image on mobile; the image moves to
          the right of the button at sm and up, where there's room for it
          beside the text instead of below it. */}
      <div className="mt-14 max-w-3xl rounded-2xl border border-ink/10 bg-sage-50 p-6 shadow-soft sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-sage-700">
              {WORKBOOK_CALLOUT.heading}
            </p>
            <p className="mt-2 text-xl font-semibold text-ink">{WORKBOOK_CALLOUT.title}</p>
            <p className="mt-2 text-base text-ink-700">{WORKBOOK_CALLOUT.description}</p>
            <a
              href={WORKBOOK_CALLOUT.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary mt-4 inline-flex"
            >
              {WORKBOOK_CALLOUT.linkLabel}
            </a>
          </div>

          {/* Decorative: the cover's title and publisher are already in the
              text above, so this doesn't need its own alt text — a screen
              reader would otherwise announce the same thing twice. */}
          <Image
            src={workbookCover}
            alt=""
            aria-hidden="true"
            className="w-40 shrink-0 self-center rounded-xl2 shadow-soft sm:w-48"
          />
        </div>
      </div>

      {/* 5. Footer note — page-local, sits above the site-wide Footer, not
          inside it, and intentionally doesn't repeat the urgent-help note
          above. */}
      <div className="mt-14 border-t border-ink/10 pt-6">
        <p className="max-w-2xl text-sm text-ink-500">{FOOTER_NOTE.text}</p>
        <Link
          href={FOOTER_NOTE.linkHref}
          className="mt-2 inline-block text-sm font-medium text-ink-500 underline decoration-ink-500/40 underline-offset-4 hover:text-terracotta-700 hover:decoration-terracotta-500"
        >
          {FOOTER_NOTE.linkLabel}
        </Link>
      </div>
    </section>
  );
}
