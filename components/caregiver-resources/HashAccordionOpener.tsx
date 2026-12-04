"use client";

import { useEffect } from "react";

// Lets a link elsewhere on the site (Program Details' "Explore ride
// options" link, in particular) jump straight to a specific resource
// category and have it already open, rather than landing on a closed
// accordion the visitor then has to click again. Same pattern as
// HomeFAQ.tsx's own hash-opening effect, pulled out as its own
// no-markup component here since this page is a server component and
// can't hold the effect itself.
export default function HashAccordionOpener() {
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

  return null;
}
