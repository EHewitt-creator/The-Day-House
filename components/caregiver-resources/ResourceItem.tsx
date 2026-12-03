import Link from "next/link";
import type { ResourceItem as ResourceItemData } from "@/lib/caregiverResources";

// One row inside a "What do you need help with?" accordion. Either `org`
// (the organization name itself becomes the link) or `linkLabel` (a
// standalone CTA used when there's no org name to attach a link to, like
// the NIA guide) is set on the data — see lib/caregiverResources.ts.
export default function ResourceItem({ item }: { item: ResourceItemData }) {
  const { org, linkLabel, description, url, extraLines, secondaryAction } = item;

  return (
    <li className="py-5 first:pt-0 last:pb-0">
      {org && url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-base font-semibold text-terracotta-700 underline decoration-terracotta-300 underline-offset-4 hover:decoration-terracotta-600 sm:text-lg"
        >
          {org}
        </a>
      ) : org ? (
        <p className="text-base font-semibold text-ink sm:text-lg">{org}</p>
      ) : null}

      <p className={org ? "mt-1.5 text-base text-ink-700" : "text-base text-ink-700"}>
        {description}
      </p>

      {extraLines && extraLines.length > 0 && (
        <div className="mt-2 space-y-0.5">
          {extraLines.map((line) => (
            <p key={line} className="text-sm font-medium text-ink-700">
              {line}
            </p>
          ))}
        </div>
      )}

      {linkLabel && url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block text-base font-semibold text-terracotta-700 underline decoration-terracotta-300 underline-offset-4 hover:decoration-terracotta-600"
        >
          {linkLabel}
        </a>
      )}

      {secondaryAction && (
        <Link
          href={secondaryAction.href}
          className="mt-2 inline-block text-sm font-medium text-sage-700 underline decoration-sage-300 underline-offset-4 hover:decoration-sage-600"
        >
          {secondaryAction.label}
        </Link>
      )}
    </li>
  );
}
