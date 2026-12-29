import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Header } from "@/components/Header";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="section min-h-svh justify-center">
        <p className="label">404</p>
        <h1 className="section-heading">Lost ball.</h1>
        <p className="lead">There is no page at this address. It may have moved, or the link may have a typo.</p>
        <ButtonLink href="/" className="mt-10 self-start">
          Back to the start
        </ButtonLink>
      </main>
    </>
  );
}
