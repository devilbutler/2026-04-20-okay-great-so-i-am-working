import { useState } from "react";

const suggestions = [
  "Can I still afford the trip?",
  "What changed this month?",
  "How is my debt plan doing?",
];

function getReply(input: string): string {
  const normalized = input.toLowerCase();

  if (normalized.includes("trip")) {
    return "The trip still works, but only if dining and shopping move back toward target next month.";
  }

  if (normalized.includes("debt")) {
    return "The debt chart says your current plan beats minimum payments and saves meaningful interest.";
  }

  if (normalized.includes("changed")) {
    return "This month dining rose, transport also ticked up, and the tree scaled down slightly because actual spend drifted above target.";
  }

  if (normalized.includes("retirement")) {
    return "At your current contribution, the retirement line is solid, but even a small increase changes the ending value a lot.";
  }

  return "Lumo would use linked accounts, goals, and spending memory to answer that in context.";
}

export function AssistantGolem() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "ai"; text: string }>>([
    {
      role: "ai",
      text: "Hi. Ask about spending, debt, retirement, or the credit garden.",
    },
  ]);

  function sendMessage(text: string) {
    if (!text.trim()) {
      return;
    }

    setMessages((current) => [
      ...current,
      { role: "user", text },
      { role: "ai", text: getReply(text) },
    ]);
    setInput("");
  }

  return (
    <>
      <button
        className="assistant-fab"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="golem-avatar" aria-hidden="true">
          <span className="golem-head">
            <span className="golem-eye" />
            <span className="golem-eye" />
          </span>
          <span className="golem-arm left" />
          <span className="golem-body" />
          <span className="golem-arm right wave" />
          <span className="golem-leg left" />
          <span className="golem-leg right" />
        </span>
        <span>Ask Lumo</span>
      </button>

      <aside className={`assistant-drawer${open ? " open" : ""}`} aria-hidden={!open}>
        <div className="assistant-drawer-header">
          <div>
            <strong>Lumo Assistant</strong>
            <p>Demo chat window</p>
          </div>
          <button className="control-pill" type="button" onClick={() => setOpen(false)}>
            Close
          </button>
        </div>

        <div className="assistant-suggestions">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              className="control-pill"
              type="button"
              onClick={() => sendMessage(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>

        <div className="assistant-thread">
          {messages.map((message, index) => (
            <div key={`${message.role}-${index}`} className={`assistant-bubble ${message.role}`}>
              {message.text}
            </div>
          ))}
        </div>

        <form
          className="assistant-form"
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage(input);
          }}
        >
          <input
            className="assistant-input"
            type="text"
            value={input}
            placeholder="Ask about a chart or goal..."
            onChange={(event) => setInput(event.target.value)}
          />
          <button className="control-pill active" type="submit">
            Send
          </button>
        </form>
      </aside>
    </>
  );
}
