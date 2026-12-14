"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUp, Sparkles } from "lucide-react";
import clsx from "clsx";
import { ATLAS_GREETING, getScriptedReply, SUGGESTED_PROMPTS } from "@/lib/chatScript";
import { useSession } from "@/lib/session";
import { TEAM_MEMBERS } from "@/lib/data";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

// Scripted replies arrive instantly; this just keeps the "thinking" affordance
// that makes the conversation read like a live back-and-forth.
const THINKING_DELAY_MS = 650;

function AtlasAvatar() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-[11px] font-bold text-white ring-2 ring-uc-blue/30">
      A
    </span>
  );
}

export function ChatPanel() {
  const { userId } = useSession();
  const currentUser = TEAM_MEMBERS.find((m) => m.id === userId) ?? TEAM_MEMBERS[0];

  const [messages, setMessages] = useState<Message[]>([
    { id: "greeting", role: "assistant", content: ATLAS_GREETING },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idPrefix = useId();
  const messageCounter = useRef(0);
  const turnCounter = useRef(0);
  const nextMessageId = (role: "user" | "assistant") => {
    messageCounter.current += 1;
    return `${idPrefix}-${role}-${messageCounter.current}`;
  };

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;
    const userMsg: Message = { id: nextMessageId("user"), role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setThinking(true);

    const turnIndex = turnCounter.current;
    turnCounter.current += 1;
    const reply = getScriptedReply(trimmed, turnIndex);

    window.setTimeout(() => {
      setMessages((prev) => [...prev, { id: nextMessageId("assistant"), role: "assistant", content: reply }]);
      setThinking(false);
    }, THINKING_DELAY_MS);
  }

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-navy/8 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-navy/8 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <AtlasAvatar />
          <div>
            <p className="font-heading text-sm font-bold text-navy">Atlas</p>
            <p className="text-[11px] text-navy/45">Master agent &middot; AI Chief Executive Officer</p>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
        {messages.map((m) => (
          <div key={m.id} className={clsx("flex gap-2.5 animate-fade-up", m.role === "user" && "flex-row-reverse")}>
            {m.role === "assistant" ? <AtlasAvatar /> : (
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white"
                style={{ backgroundColor: currentUser.color }}
              >
                {currentUser.initials}
              </span>
            )}
            <div
              className={clsx(
                "max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line",
                m.role === "user" ? "bg-navy text-white rounded-tr-sm" : "bg-mist text-navy rounded-tl-sm"
              )}
            >
              {m.content}
            </div>
          </div>
        ))}
        {thinking ? (
          <div className="flex items-center gap-2.5">
            <AtlasAvatar />
            <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-mist px-4 py-3.5">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-uc-blue" style={{ animationDelay: "0ms" }} />
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-uc-blue" style={{ animationDelay: "150ms" }} />
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-uc-blue" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        ) : null}
      </div>

      <div className="border-t border-navy/8 px-5 py-3.5">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {SUGGESTED_PROMPTS.map((p) => (
            <button
              key={p}
              onClick={() => send(p)}
              className="inline-flex items-center gap-1 rounded-full border border-uc-blue/25 bg-white px-2.5 py-1 text-[11px] font-semibold text-uc-blue hover:bg-uc-blue/10"
            >
              <Sparkles className="h-2.5 w-2.5" />
              {p}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 rounded-xl border border-navy/12 bg-cream/60 px-3 py-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask Atlas anything, ${currentUser.name}…`}
            className="flex-1 bg-transparent text-sm text-navy placeholder:text-navy/35 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || thinking}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-white transition-opacity disabled:opacity-30"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
