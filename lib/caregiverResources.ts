// Data for the /caregiver-resources page (components/caregiver-resources +
// app/caregiver-resources/page.tsx). Kept as one editable module, separate
// from the components that render it, so updating a phone number, price,
// or link later never means touching JSX.
//
// REVIEWED is the date every URL, phone number, and published detail below
// was checked against the organization's own site (see the verification
// notes in each section's comments for specifics, and the engineering
// report delivered with this page for what could and couldn't be
// confirmed). Update this whenever the data below is re-verified.
export const REVIEWED = "December 3, 2026";

export type PhoneLink = {
  /** What's shown on the page, e.g. "211" or "208-426-5899". */
  display: string;
  /** Actual tel: URI, e.g. "tel:211" or "tel:+12084265899". */
  href: string;
};

export type WebsiteLink = {
  label: string;
  url: string;
};

/**
 * The three fixed "Start Here" entries — always visible, never inside an
 * accordion. Each needs both a tap-to-call number and a descriptive
 * website link.
 */
export type StartHereEntry = {
  question: string;
  org: string;
  description: string;
  phone: PhoneLink;
  website: WebsiteLink;
};

export const START_HERE: StartHereEntry[] = [
  {
    question: "I don’t know who to call.",
    org: "Idaho 211 CareLine",
    description: "Helps people find local services.",
    // Verified 2026-12-03: 211.idaho.gov redirects to
    // healthandwelfare.idaho.gov/services-programs/211, which confirms the
    // dial code and describes the service as a free statewide
    // information-and-referral line (an 800 number, 800-926-2588, is also
    // listed there as an alternate way to reach it — not used here since
    // the brief asks for one tap-to-call action, "Call 211").
    phone: { display: "211", href: "tel:211" },
    website: { label: "Website", url: "https://211.idaho.gov/" },
  },
  {
    question: "I need help making a caregiving plan.",
    org: "Family Caregiver Navigator",
    description: "Offers free guidance to family and friend caregivers.",
    // Verified 2026-12-03: caregivernavigator.org confirms the name and
    // this exact phone number. The word "free" isn't on the org's own
    // page, though it's consistent with how partner materials (Idaho
    // Caregiver Alliance / Boise State) describe this service — flagged in
    // the delivery report as the one line not independently confirmable
    // from the org's own site.
    phone: { display: "208-426-5899", href: "tel:+12084265899" },
    website: { label: "Website", url: "https://caregivernavigator.org/" },
  },
  {
    question: "I have questions about memory loss.",
    org: "The Alzheimer’s Association 24/7 Helpline",
    description:
      "Offers dementia and caregiving guidance, day or night.",
    // Verified 2026-12-03: alz.org/idaho confirms the number and labels it
    // only "24/7 Helpline" — no emergency/crisis framing on the page, so
    // the "do not describe as an emergency line" instruction is already
    // satisfied by this copy.
    phone: { display: "800-272-3900", href: "tel:+18002723900" },
    website: { label: "Website", url: "https://www.alz.org/idaho" },
  },
];

/** The "Need urgent help?" note shown right under Start Here, outside any accordion. */
export const URGENT_HELP = {
  heading: "Need urgent help?",
  // Rendered with three separate tappable spans in the component: "call
  // 911" (tel:911), "call 988" (tel:988), and "text 988" (sms:988) — see
  // UrgentHelpNote in app/caregiver-resources/page.tsx.
  intro: "If someone is in immediate danger, call 911. For a mental health crisis, suicidal thoughts, or emotional distress, call or text 988.",
};

/**
 * One row inside a "What do you need help with?" accordion. Either `org`
 * (the organization name becomes the link text) or `linkLabel` (a
 * standalone CTA, used when there's no org name to link, like a guide or a
 * downloadable workbook) is set — never both.
 */
export type ResourceItem = {
  org?: string;
  linkLabel?: string;
  description: string;
  url?: string;
  /** Extra standalone lines under the description — used only for The Day House's hours. */
  extraLines?: string[];
  /** A second, quieter action alongside the main link — used only for The Day House's interest-list link. */
  secondaryAction?: { label: string; href: string };
};

export type ResourceSection = {
  id: string;
  question: string;
  items: ResourceItem[];
};

export const RESOURCE_SECTIONS: ResourceSection[] = [
  {
    id: "memory-changes",
    question: "I’m worried about memory changes.",
    items: [
      {
        // No org name here — NIA is a federal institute, not a local
        // service, so this follows the brief's own "Link label" framing
        // instead of linking an org name.
        linkLabel: "Read about memory changes",
        description:
          "Learn what memory changes can come with age and when to talk with a doctor.",
        // Verified 2026-12-03: the canonical URL given in the brief
        // (.../memory-forgetfulness-and-aging-whats-normal-and-whats-not)
        // 404s. The National Institute on Aging's current page on this
        // exact topic is titled "Memory Problems, Forgetfulness, and
        // Aging" — used here instead. Flagged in the delivery report as a
        // corrected URL, not the one originally given.
        url: "https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/memory-problems-forgetfulness-and-aging",
      },
    ],
  },
  {
    id: "daytime-support",
    question: "I need a break or daytime support.",
    items: [
      {
        org: "Care Collective at Cathedral of the Rockies",
        // Verified 2026-12-03 directly against
        // cathedraloftherockies.org/care-collective/: days, hours, and
        // lunch inclusion all confirmed as given. The page states the
        // price as "$55 per day" (not "per visit") — used that exact
        // wording here. No phone number specific to the program is listed
        // on the page (only a general church office number and an email),
        // so per the brief, no email link or separate "ask about openings"
        // prompt was added — the linked page itself is the only contact
        // point given.
        description:
          "Boise half-day respite for adults living with mild to moderate dementia. Wednesdays and Thursdays, 10 a.m. to 2 p.m., one day per week per participant. $55 per day, including lunch.",
        url: "https://www.cathedraloftherockies.org/care-collective/",
      },
      {
        org: "Southwest Idaho Area Agency on Aging",
        description:
          "A starting point if you need a different schedule or level of respite.",
        // Verified 2026-12-03: this directory page itself doesn't use the
        // words "schedule" or "respite" — it lists contact info for the
        // regional AAA offices. Respite and chore-type services are
        // assessed through those same offices (confirmed on
        // aging.idaho.gov/information-assistance/), so this is still the
        // right front door for that ask; flagged in the delivery report in
        // case a more specific respite page is preferred later.
        url: "https://aging.idaho.gov/area-agencies-on-aging/",
      },
      {
        org: "The Day House · Coming soon to the Boise area",
        description:
          "A dementia-informed adult day program with full- and half-day options.",
        extraLines: [
          "Planned hours: Monday through Friday",
          "Full day: 8:30 a.m. to 5:30 p.m.",
          "Half day: 10 a.m. to 2 p.m.",
        ],
        // No url/org link here on purpose — The Day House isn't open yet,
        // so there's nothing to send someone to except the interest list.
        secondaryAction: { label: "Join the interest list", href: "/#interest" },
      },
    ],
  },
  {
    id: "home-meals-rides",
    question: "I need help at home, with meals, or with rides.",
    items: [
      {
        org: "Meals on Wheels Metro Boise",
        description: "Find home-delivered meal options for older adults.",
        // Verified 2026-12-03: page describes homebound-senior meal
        // delivery in Ada County and nearby areas; "older adults" here is
        // a slightly broader framing than the page's own "homebound
        // seniors" — noted in the delivery report, kept as-is since it's
        // still accurate and matches the brief's wording.
        url: "https://www.metromealsonwheels.net/get-meals",
      },
      {
        org: "Valley Regional Transit accessible rides",
        description:
          "Explore ride options in Ada and Canyon counties for eligible older adults and people with disabilities.",
        // Verified 2026-12-03: matches the page (VRT Access + the free
        // Beyond Access door-to-door service) exactly.
        url: "https://www.valleyregionaltransit.org/accessibility/",
      },
      {
        org: "Area Agency on Aging",
        // Verified 2026-12-03: aging.idaho.gov/information-assistance/ is
        // the general intake page (eligibility, cost, what services you
        // may qualify for) — it doesn't itself mention household chores by
        // name; that's a separate "Home Maintenance & Repair Assistance"
        // (Chore) page. Since Information & Assistance is where chore
        // eligibility actually gets assessed, the copy below was adjusted
        // slightly ("home repairs" added) to stay accurate while keeping
        // this single link. Flagged in the delivery report.
        description:
          "Ask about help with household chores, home repairs, and what other services you may qualify for.",
        url: "https://aging.idaho.gov/information-assistance/",
      },
    ],
  },
  {
    id: "connect-and-learn",
    question: "I’d like to talk with other caregivers or take a class.",
    items: [
      {
        org: "Jannus Aging Strong",
        description: "Caregiver classes and Memory Café opportunities.",
        // Verified 2026-12-03: jannus.org's own homepage doesn't describe
        // caregiver classes or a Memory Café — it only names "Aging
        // Strong" and links out to agingstrong.org, which directly lists
        // both ("Powerful Tools for Caregivers" and "Memory Café").
        // Linked to agingstrong.org instead of jannus.org so the
        // destination actually matches the description — flagged as a
        // deliberate URL change in the delivery report.
        url: "https://www.agingstrong.org/",
      },
      {
        org: "Dementia Friends Idaho",
        description:
          "Introductory sessions about dementia and how to support people living with it.",
        // Verified 2026-12-03: matches
        // healthandwelfare.idaho.gov/dementia-friends exactly (a one-hour
        // information session, with examples of how to support someone
        // living with dementia).
        url: "https://healthandwelfare.idaho.gov/dementia-friends",
      },
    ],
  },
  {
    id: "costs-and-planning",
    question: "I need help with costs, benefits, or planning ahead.",
    items: [
      {
        org: "Idaho SHIBA",
        description: "A starting point for help understanding Medicare options.",
        // Verified 2026-12-03: doi.idaho.gov/shiba/ matches (Senior Health
        // Insurance Benefits Advisors — free Medicare counseling by phone
        // or online form).
        url: "https://doi.idaho.gov/shiba/",
      },
    ],
  },
];

export const WORKBOOK_CALLOUT = {
  heading: "Looking for a more in-depth guide?",
  title: "Navigating Dementia: A Workbook for Family Caregivers",
  description:
    "A free workbook from the Idaho Department of Health and Welfare, available in English and Spanish.",
  linkLabel: "Get the free workbook",
  // Verified 2026-12-03: loads directly, priced $0.00, and offers separate
  // English and Spanish download links (not a language-picker dropdown,
  // but the same practical result — a caregiver can get either language
  // from this one landing page).
  url: "https://healthtools.dhw.idaho.gov/collections/brain-health-alzheimer-s-and-dementias-cards/products/navigating-dementia-a-workbook-for-family-caregivers-download-only",
};

export const FOOTER_NOTE = {
  text: "Programs, hours, and eligibility can change. Please confirm current details directly with each provider.",
  linkLabel: "Questions about The Day House?",
  linkHref: "/contact",
};
