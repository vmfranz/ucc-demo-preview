"use client";

import { useEffect, useRef } from "react";
import { useState } from "react";
import { ArrowUp, Mic, Paperclip, Sparkles, X } from "lucide-react";
import clsx from "clsx";
import { useAgent } from "@/lib/agent";
import { useSession } from "@/lib/session";
import { TEAM_MEMBERS } from "@/lib/data";
import { Mascot } from "./cricket/Mascot";

export function AgentPanel() {
  const { messages, thinking, open, setOpen, send } = useAgent();
  const { userId } = useSession();
  const currentUser = TEAM_MEMBERS.find((m) => m.id === userId) ?? TEAM_MEMBERS[0];
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [open, messages, thinking]);

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-navy px-5 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.03]"
      >
        <Mascot size={18} className="text-uc-gold" />
        Ask the agent
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 flex h-[560px] w-[380px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[22px] border border-navy/10 bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-navy/8 bg-navy px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
            <Mascot size={18} className="text-uc-gold" />
          </span>
          <div>
            <p className="font-heading text-sm font-bold text-white">Atlas</p>
            <p className="text-[10px] text-white/50">Master agent</p>
          </div>
        </div>
        <button onClick={() => setOpen(false)} className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
        {messages.map((m) => (
          <div key={m.id} className={clsx("flex gap-2 animate-fade-up", m.role === "user" && "flex-row-reverse")}>
            {m.role === "assistant" ? (
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                <Mascot size={13} className="text-uc-gold" />
              </span>
            ) : (
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                style={{ backgroundColor: currentUser.color }}
              >
                {currentUser.initials}
              </span>
            )}
            <div
              className={clsx(
                "max-w-[80%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line",
                m.role === "user" ? "bg-navy text-white rounded-tr-sm" : "bg-mist text-navy rounded-tl-sm"
              )}
            >
              {m.content}
            </div>
          </div>
        ))}
        {thinking ? (
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-white">
              <Mascot size={13} className="text-uc-gold" />
            </span>
            <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-mist px-3.5 py-3">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-uc-blue" />
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-uc-blue" style={{ animationDelay: "150ms" }} />
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-uc-blue" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        ) : null}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
          setInput("");
        }}
        className="flex items-center gap-1.5 border-t border-navy/8 p-3"
      >
        <Sparkles className="ml-1 h-3.5 w-3.5 shrink-0 text-uc-blue" />
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask the agent…"
          className="flex-1 bg-transparent text-[13px] text-navy placeholder:text-navy/35 focus:outline-none"
        />
        <button type="button" className="rounded-full p-1.5 text-navy/35 hover:bg-mist hover:text-navy" title="Attach">
          <Paperclip className="h-4 w-4" />
        </button>
        <button type="button" className="rounded-full p-1.5 text-navy/35 hover:bg-mist hover:text-navy" title="Voice">
          <Mic className="h-4 w-4" />
        </button>
        <button
          type="submit"
          disabled={!input.trim() || thinking}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-opacity disabled:opacity-30"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
