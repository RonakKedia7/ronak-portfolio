import type { ReactNode } from "react";

const messages = [
  { text: "Did you push the fix?" },
  { text: "Just now. Refresh?", own: true },
  { text: "No need, it’s already here" },
  { text: "Good. Shipping it", own: true },
];

/**
 * A drawing of a Vybe chat. The last message has not been sent until the
 * travelling ball reaches it; then it goes through and is read.
 */
export function ChatPreview({ children }: { children?: ReactNode }) {
  return (
    <figure className="chat-preview">
      <div data-lit data-once className="chat-stage">
        <div aria-hidden="true" data-ball-light className="app-screen">
          <div className="chat">
            <div className="chat-person">
              <span className="chat-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <circle cx="12" cy="8.5" r="3.6" />
                  <path d="M5 20c.7-3.7 3.5-5.6 7-5.6s6.3 1.9 7 5.6" />
                </svg>
              </span>
              <p>
                Teammate <span className="chat-online">Online</span>
              </p>
            </div>
            <div className="chat-messages">
              {messages.map(({ text, own }) => (
                <p key={text} className={own ? "chat-own" : ""}>
                  {text}
                </p>
              ))}
              <div className="chat-status">
                <span className="chat-failed">
                  Not sent <b>Try again</b>
                </span>
                <span className="chat-read">
                  Read
                  <svg viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m1.5 6.5 4 4 8-9" />
                    <path d="m10.5 9 1.5 1.5 8-9" />
                  </svg>
                </span>
              </div>
            </div>
            <div className="chat-write">
              Message
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </div>
          </div>
        </div>
        {children}
      </div>
      <figcaption className="caption">
        A drawing of a Vybe chat. The last message fails, is tried again and arrives once.
      </figcaption>
    </figure>
  );
}
