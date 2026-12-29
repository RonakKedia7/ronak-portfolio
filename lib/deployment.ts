/** Set to true at launch. Until then, search engines are asked not to list the site. */
export const launched = false;

/** NEXT_PUBLIC_SITE_URL once there is a domain; Vercel's own address until then. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
