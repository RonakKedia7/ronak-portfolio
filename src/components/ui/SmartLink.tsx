import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * One link for every case:
 * - pages of this site go through the router, in the same tab;
 * - places on the current page are ordinary links, because the router ignores
 *   a second click on "#contact";
 * - files and other sites open in a new tab, so this site stays open.
 */
export function SmartLink({ href, children, rel = "", ...rest }: ComponentProps<"a"> & { href: string }) {
  if (href === "/" || href.startsWith("/#") || href.startsWith("/work/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  const leaves = !rest.download && (href.startsWith("http") || href.split("?")[0].endsWith(".pdf"));
  return (
    <a href={href} {...(leaves && { target: "_blank", rel: `${rel} noopener noreferrer`.trim() })} {...rest}>
      {children}
      {leaves && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
