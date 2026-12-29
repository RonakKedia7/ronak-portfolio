import type { Metadata } from "next";
import { CaseSection, CaseStudy, Parts } from "@/components/CaseStudy";
import { ChatPreview } from "@/components/ChatPreview";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

const { rks, vybe } = projects;

export const metadata: Metadata = pageMetadata(vybe.name, vybe.description, vybe.page);

const rules = [
  { title: "Save first, then send", text: "Every message is stored through the API before it is pushed to anyone. If the live connection is down, the message is still there on the next load." },
  { title: "A reload isn’t leaving", text: "Someone who disconnects stays online for five more seconds. A page reload or a short network change never shows as going offline." },
  { title: "Every tab hears it", text: "Each person has one channel that all their tabs and devices join, so a message read on one is marked as read on the others." },
  { title: "Sent twice, stored once", text: "The browser gives each message its own ID. If the reply gets lost and the message is sent again, the server returns the first copy instead of making a second." },
];

const parts = [
  { title: "App", text: "React with TanStack Query. Likes, follows and messages show at once, and undo or retry themselves if the request fails." },
  { title: "Server", text: "Express and Socket.IO on one port, with more than 40 endpoints." },
  { title: "Database", text: "MongoDB for everything except media." },
  { title: "Media", text: "Cloudinary stores photos and videos, and serves them at the size each screen needs." },
];

export default function Vybe() {
  return (
    <CaseStudy
      title={vybe.name}
      morph="vybe-title"
      summary="A social app where the chat stays correct through reloads, extra tabs and lost replies."
      links={[
        { label: "Open the app", href: vybe.live },
        { label: "View the code", href: vybe.code },
      ]}
      facts={[
        { label: "Role", value: "Sole developer" },
        { label: "Type", value: "Personal project" },
        { label: "Built with", value: "React, Express, MongoDB, Socket.IO" },
        { label: "First visit", value: "Can take a minute while the server wakes" },
      ]}
      next={{ name: rks.name, href: rks.page }}
      media={
        <div className="case-chat">
          <ChatPreview />
        </div>
      }
    >
      <CaseSection title="The problem">
        <p>
          Sending a chat message is easy. Keeping both sides in agreement isn’t:
          pages reload, people open a second tab, and phones drop their
          connection just after pressing send.
        </p>
      </CaseSection>

      <CaseSection title="My part">
        <p>
          I designed and built all of it: photo and video posts, stories that
          disappear after 24 hours, short videos, follows, notifications and
          one-to-one chat.
        </p>
      </CaseSection>

      <CaseSection title="The hardest part">
        <p>Four rules keep the chat honest.</p>
        <Parts items={rules} />
      </CaseSection>

      <CaseSection title="How it works">
        <Parts items={parts} />
      </CaseSection>

      <CaseSection title="Where it stands">
        <p>Vybe is live, and its code is public. New accounts can sign up with an email address or Google.</p>
      </CaseSection>
    </CaseStudy>
  );
}
