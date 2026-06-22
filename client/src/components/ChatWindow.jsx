import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble.jsx";

export default function ChatWindow({ messages, onSend, loading }) {
  const [value, setValue] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function submit(event) {
    event.preventDefault();
    if (!value.trim() || loading) return;
    onSend(value.trim());
    setValue("");
  }

  return (
    <section className="flex h-[calc(100vh-8.5rem)] flex-col rounded-lg border border-white/10 bg-slate-950/40">
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="mx-auto mt-20 max-w-xl text-center">
            <p className="text-3xl font-semibold">What career move are we making today?</p>
            <p className="mt-3 text-slate-400">
              Ask about resumes, interviews, coding, internships, projects, roadmaps, or general topics.
            </p>
          </div>
        )}
        {messages.map((message, index) => (
          <MessageBubble key={index} message={message} />
        ))}
        {loading && (
          <div className="glass inline-flex gap-2 rounded-lg px-4 py-3 text-sm text-slate-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary delay-100" />
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary delay-200" />
          </div>
        )}
        <div ref={endRef} />
      </div>
      <form onSubmit={submit} className="border-t border-white/10 p-4">
        <div className="flex gap-3">
          <textarea
            value={value}
            onChange={(event) => setValue(event.target.value)}
            rows="2"
            placeholder="Ask anything about careers, coding, internships, resumes, interviews, learning, or general topics..."
            className="min-h-12 flex-1 resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-primary"
          />
          <button className="rounded-lg bg-primary px-5 font-semibold text-slate-950 transition hover:scale-[1.02] disabled:opacity-60" disabled={loading}>
            Send
          </button>
        </div>
      </form>
    </section>
  );
}
