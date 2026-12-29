import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Header } from "@/components/layout/Header";
import { LostBall } from "@/components/cricket/LostBall";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Header clear />
      <main id="main" tabIndex={-1} className="lost">
        <LostBall />
        <div className="lost-text">
          <p className="label section-number">404</p>
          <h1 className="section-heading">Lost ball.</h1>
          <p className="lead">There is no page at this address. It may have moved, or the link may have a typo.</p>
          <ButtonLink href="/" className="mt-10">
            Back to the start
          </ButtonLink>
        </div>
      </main>
    </>
  );
}
