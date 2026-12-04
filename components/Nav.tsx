"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { track } from "@/lib/analytics";

// Careers remains reachable from the footer only — see Footer.tsx's
// "Explore" list — kept out of this primary nav to keep it focused on the
// site's main pages: Home, Resources, About, and Contact.
//
// 2026-12: dropped the "Our Approach" (/#approach) and "Hours & Pricing"
// (/#details) homepage-anchor links and added an explicit "Home" link in
// their place, trimming this nav to the site's four main pages. Both
// anchors still exist on the homepage itself (Program Details' "Payment
// and coverage details" link still jumps to #faq-payment, etc.) — only
// the nav entries were removed, so nothing else needs to change.
const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/caregiver-resources", label: "Resources" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4 sm:px-8">
        <Logo className="min-w-0" />

        <nav
          className="hidden items-center gap-6 lg:flex lg:gap-8"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base font-medium text-ink-700 transition hover:text-terracotta-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/#interest"
            className="btn-primary"
            onClick={() => track("hero_interest_click", { location: "nav" })}
          >
            Join Our Interest List
          </Link>
        </div>

        {/* Mobile-only: CTA and menu toggle grouped together so they stay
            anchored at the right edge as one unit, with the signup button
            always visible in the header bar itself — not just inside the
            menu — down to a 320px viewport. whitespace-nowrap and the
            shorter "Join Interest List" label (vs. the desktop button's
            "Join Our Interest List") are both there to keep this fitting
            next to the logo at that width; confirmed with a 320px
            Playwright check, see the 2026-12 homepage shorten notes. */}
        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
          <Link
            href="/#interest"
            className="btn-primary whitespace-nowrap px-2.5 py-1.5 text-sm"
            onClick={() => track("hero_interest_click", { location: "nav_mobile_compact" })}
          >
            Join Interest List
          </Link>
          <button
            type="button"
            className="inline-flex shrink-0 items-center justify-center rounded-full p-1.5"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-ink/5 bg-cream px-6 pb-6 pt-2 lg:hidden"
        >
          {/* No CTA button repeated here — the header's own compact CTA
              above stays visible and reachable even while this menu is
              open, so a second one here would just be noise. */}
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-lg px-3 py-3 text-lg font-medium text-ink-700 hover:bg-sage-50"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
