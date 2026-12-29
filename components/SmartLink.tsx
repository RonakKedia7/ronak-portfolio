import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Pages go through the router. Places on the same page, files and outside
 * addresses are ordinary links: the router ignores a second click on "#contact".
 */
export function SmartLink({ href, ...rest }: ComponentProps<"a"> & { href: string }) {
  const isPage = href === "/" || href.startsWith("/#") || href.startsWith("/work/");
  return isPage ? <Link href={href} {...rest} /> : <a href={href} {...rest} />;
}
