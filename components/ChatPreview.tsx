const messages = [
  { mine: false, text: "Did you push the fix?" },
  { mine: true, text: "Just now. Refresh?" },
  { mine: false, text: "No need, it’s already here" },
  { mine: true, text: "Good. Shipping it" },
];

function Phone({ title, own, className = "" }: { title: string; own: boolean; className?: string }) {
  return (
    <div className={`chat ${className}`}>
      <p className="chat-title">{title}</p>
      {messages.map(({ mine, text }, index) => (
        <p key={text} className={`chat-message ${mine === own ? "chat-sent" : ""}`} data-order={index}>
          {text}
        </p>
      ))}
    </div>
  );
}

/** The same drawn conversation from both ends. */
export function ChatPreview({ children }: { children?: React.ReactNode }) {
  return (
    <figure className="chats">
      <div aria-hidden="true" data-lit data-once className="chats-pair">
        {/* One message crosses each way as the ball passes between the screens. */}
        <span className="signal signal-in" />
        <span className="signal signal-out" />
        <Phone title="Your screen" own />
        <Phone title="Their screen" own={false} className="chat-lower" />
        {children}
      </div>
      <figcaption className="caption">A drawing of one conversation seen from both sides.</figcaption>
    </figure>
  );
}
