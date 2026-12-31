import { useEffect, useRef, useState } from "react";
import { CatHead } from "../Cat/Cat.jsx";
import Button from "../ui/Button.jsx";
import Icon from "../ui/Icon.jsx";
import { useDraggable } from "./useDraggable.js";
import "./Chat.css";

const SUGGESTIONS = ["Who is Jayson?", "What projects are live?", "What are Jayson's skills?", "How can I contact Jayson?"];
const ERRORS = {
  429: "Too many messages right now. Please try again in a minute.",
  other: "Sorry, I could not answer. Please try again, or use the Contact section.",
};
const LINK = /(https?:\/\/[^\s<>()]*[^\s<>().,;:!?'"]|[\w.+-]+@[\w-]+\.[\w.]*\w)/g;

/** Turns web and email addresses into links. */
function Text({ children }) {
  return children.replaceAll("**", "").split(LINK).map((part, i) => {
    if (i % 2 === 0) return part;
    const web = part.startsWith("http");
    return <a key={i} href={web ? part : `mailto:${part}`} {...(web && { target: "_blank", rel: "noopener noreferrer" })}>{part}</a>;
  });
}

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const launcherRef = useRef(null);
  const bubble = useDraggable(launcherRef);
  const inputRef = useRef(null);
  const logRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current.focus();
  }, [open]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, open]);

  const close = () => {
    setOpen(false);
    launcherRef.current.focus({ preventScroll: true });
  };

  const ask = async (question) => {
    const content = question.trim();
    if (!content || busy) return;
    // Error notes are only for the visitor, so the AI never sees them or the question that failed
    const history = messages.filter((message, i) => !message.error && !messages[i + 1]?.error);
    const sent = [...history, { role: "user", content }];
    const show = (reply) => setMessages([...sent, { role: "assistant", ...reply }]);

    setDraft("");
    setBusy(true);
    show({ content: "" });
    inputRef.current?.focus();
    let answer = "";
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: sent }),
      });
      if (!response.ok) throw Object.assign(new Error("Chat failed"), { status: response.status });
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      for (let part = await reader.read(); !part.done; part = await reader.read()) {
        answer += part.value;
        show({ content: answer });
      }
    } catch (error) {
      // Keep whatever arrived before the connection was lost
      if (!answer) show({ content: ERRORS[error.status] ?? ERRORS.other, error: true });
    }
    setBusy(false);
  };

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        className={`icon-btn chat-launcher theme-dark ${bubble.className}`}
        style={bubble.style}
        title="Hold and drag to move"
        {...bubble.handlers}
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-label="Ask AI about Jayson"
      >
        <Icon name="chat" size={22} />
      </button>

      {open && (
        <section
          className={`chat theme-light ${bubble.className}`}
          style={bubble.style}
          role="dialog"
          aria-label="Ask AI about Jayson"
          onKeyDown={(e) => e.key === "Escape" && close()}
        >
          <header>
            <CatHead />
            <div>
              <h2>Ask about Jayson</h2>
              <p>AI assistant</p>
            </div>
            <button type="button" className="icon-btn" onClick={close} aria-label="Close chat"><Icon name="close" /></button>
          </header>

          <div className="chat-log" ref={logRef} role="log" aria-busy={busy}>
            <p className="chat-reply">Hi! Ask me about Jayson's projects, skills or experience.</p>
            {messages.length === 0 && (
              <div className="chat-suggestions">
                {SUGGESTIONS.map((text) => <Button key={text} small onClick={() => ask(text)}>{text}</Button>)}
              </div>
            )}
            {messages.map(({ role, content }, i) => (
              <p key={i} className={role === "user" ? "chat-question" : "chat-reply"}>
                {content ? <Text>{content}</Text> : <span className="chat-dots" role="img" aria-label="Thinking"><i></i><i></i><i></i></span>}
              </p>
            ))}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); ask(draft); }}>
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a question"
              aria-label="Your question"
              maxLength={600}
              autoComplete="off"
              enterKeyHint="send"
            />
            <button type="submit" className="icon-btn" disabled={busy || !draft.trim()} aria-label="Send"><Icon name="up" /></button>
          </form>
          <p className="chat-note">AI can make mistakes. Please don't share private details.</p>
        </section>
      )}
    </>
  );
}
