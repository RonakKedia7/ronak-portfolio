import type { Metadata, Viewport } from "next";
import { Archivo, Martian_Mono } from "next/font/google";
import { Pointer } from "@/components/ui/Pointer";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/deployment";
import "@/styles/globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const martianMono = Martian_Mono({ subsets: ["latin"], weight: "400", variable: "--font-martian-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: `%s | ${site.title}` },
  description: site.description,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  // The code from Google Search Console, which proves who owns the site.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  openGraph: {
    type: "website",
    siteName: site.title,
    title: site.title,
    description: site.description,
    url: "/",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0b10",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // React drops the fade between pages unless the root is named here.
    <html lang="en" suppressHydrationWarning style={{ viewTransitionName: "root" }} className={`${archivo.variable} ${martianMono.variable}`}>
      <body>
        {children}
        <Pointer />
      </body>
    </html>
  );
}
