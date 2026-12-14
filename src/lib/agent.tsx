"use client";

import { createContext, useCallback, useContext, useId, useRef, useState } from "react";
import { ATLAS_GREETING, getScriptedReply } from "./chatScript";

export interface AgentMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface AgentContextValue {
  messages: AgentMessage[];
  thinking: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
  send: (text: string) => void;
}

const AgentContext = createContext<AgentContextValue | null>(null);

const THINKING_DELAY_MS = 650;

export function AgentProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<AgentMessage[]>([
    { id: "greeting", role: "assistant", content: ATLAS_GREETING },
  ]);
  const [thinking, setThinking] = useState(false);
  const [open, setOpen] = useState(false);
  const idPrefix = useId();
  const counter = useRef(0);
  const turnCounter = useRef(0);

  const nextId = useCallback(
    (role: "user" | "assistant") => {
      counter.current += 1;
      return `${idPrefix}-${role}-${counter.current}`;
    },
    [idPrefix]
  );

  const send = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || thinking) return;
      setMessages((prev) => [...prev, { id: nextId("user"), role: "user", content: trimmed }]);
      setThinking(true);
      const turnIndex = turnCounter.current;
      turnCounter.current += 1;
      const reply = getScriptedReply(trimmed, turnIndex);
      window.setTimeout(() => {
        setMessages((prev) => [...prev, { id: nextId("assistant"), role: "assistant", content: reply }]);
        setThinking(false);
      }, THINKING_DELAY_MS);
    },
    [thinking, nextId]
  );

  return (
    <AgentContext.Provider value={{ messages, thinking, open, setOpen, send }}>{children}</AgentContext.Provider>
  );
}

export function useAgent() {
  const ctx = useContext(AgentContext);
  if (!ctx) throw new Error("useAgent must be used within AgentProvider");
  return ctx;
}
