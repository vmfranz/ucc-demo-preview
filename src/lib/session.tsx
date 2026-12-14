"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ClinicAgent, UserId, Workspace } from "./types";
import { INITIAL_CLINIC_AGENTS } from "./data";

const STORAGE_KEY = "cricket-ucc-demo-v1";

interface PlanApproval {
  approved: boolean;
  approvedBy?: string;
  approvedAt?: string;
}

export interface SharedComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface SharedItem {
  id: string;
  title: string;
  description: string;
  shared: boolean;
  sharedBy?: string;
  sharedAt?: string;
  comments: SharedComment[];
}

interface PersistedState {
  userId: UserId | null;
  workspace: Workspace;
  clinicAgents: ClinicAgent[];
  plan: PlanApproval;
  sharedItem: SharedItem;
}

const DEFAULT_SHARED_ITEM: SharedItem = {
  id: "churn-analysis",
  title: "Why 9 of our last 15 cancellations never saw a save offer",
  description:
    "A draft analysis of churned clinics in the last 90 days, grouped by churn reason, with a proposed win-back sequence attached.",
  shared: false,
  comments: [
    {
      id: "c1",
      author: "Atlas",
      text: "Flagging this for review before it goes to the team space — the pattern held across all three membership tiers, not just Essentials.",
      createdAt: "Yesterday, 4:12 PM",
    },
  ],
};

const DEFAULT_STATE: PersistedState = {
  userId: null,
  workspace: "private",
  clinicAgents: INITIAL_CLINIC_AGENTS,
  plan: { approved: false },
  sharedItem: DEFAULT_SHARED_ITEM,
};

interface SessionContextValue extends PersistedState {
  ready: boolean;
  setUserId: (id: UserId | null) => void;
  setWorkspace: (w: Workspace) => void;
  addClinicAgent: (agent: ClinicAgent) => void;
  approvePlan: (approverName: string) => void;
  resetPlan: () => void;
  shareItemToTeam: (name: string) => void;
  addComment: (author: string, text: string) => void;
  signOut: () => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [ready, setReady] = useState(false);
  const commentCounter = useRef(0);

  useEffect(() => {
    // Hydrating from localStorage after mount is intentional: it keeps the
    // server-rendered markup and the client's first paint identical, which
    // avoids a hydration mismatch. This one-time setState is safe.
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // ignore corrupt storage in the demo
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors in the demo
    }
  }, [state, ready]);

  const setUserId = useCallback((id: UserId | null) => {
    setState((prev) => ({ ...prev, userId: id, workspace: "private" }));
  }, []);

  const setWorkspace = useCallback((w: Workspace) => {
    setState((prev) => ({ ...prev, workspace: w }));
  }, []);

  const addClinicAgent = useCallback((agent: ClinicAgent) => {
    setState((prev) => ({ ...prev, clinicAgents: [agent, ...prev.clinicAgents] }));
  }, []);

  const approvePlan = useCallback((approverName: string) => {
    setState((prev) => ({
      ...prev,
      plan: {
        approved: true,
        approvedBy: approverName,
        approvedAt: new Date().toLocaleString("en-US", {
          weekday: "short",
          hour: "numeric",
          minute: "2-digit",
        }),
      },
    }));
  }, []);

  const resetPlan = useCallback(() => {
    setState((prev) => ({ ...prev, plan: { approved: false } }));
  }, []);

  const shareItemToTeam = useCallback((name: string) => {
    setState((prev) => ({
      ...prev,
      sharedItem: {
        ...prev.sharedItem,
        shared: true,
        sharedBy: name,
        sharedAt: "Just now",
      },
    }));
  }, []);

  const addComment = useCallback((author: string, text: string) => {
    commentCounter.current += 1;
    const commentId = `comment-${commentCounter.current}`;
    setState((prev) => ({
      ...prev,
      sharedItem: {
        ...prev.sharedItem,
        comments: [
          ...prev.sharedItem.comments,
          {
            id: commentId,
            author,
            text,
            createdAt: "Just now",
          },
        ],
      },
    }));
  }, []);

  const signOut = useCallback(() => {
    setState((prev) => ({ ...prev, userId: null, workspace: "private" }));
  }, []);

  const value = useMemo<SessionContextValue>(
    () => ({
      ...state,
      ready,
      setUserId,
      setWorkspace,
      addClinicAgent,
      approvePlan,
      resetPlan,
      shareItemToTeam,
      addComment,
      signOut,
    }),
    [state, ready, setUserId, setWorkspace, addClinicAgent, approvePlan, resetPlan, shareItemToTeam, addComment, signOut]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used within SessionProvider");
  return ctx;
}
