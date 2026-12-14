"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Check, Lock, Mail, Newspaper, RotateCcw } from "lucide-react";
import clsx from "clsx";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getWorkTask, WorkTask } from "@/lib/tasks";

const STEP_INTERVAL_MS = 1100;

export function OutreachTaskClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const taskId = searchParams.get("task") ?? "outreach";
  const task = getWorkTask(taskId);
  const [replayCount, setReplayCount] = useState(0);

  return (
    <AppShell title="Outreach cricket" subtitle="Watch a cricket work a task end to end, with every step visible.">
      <Link href="/crickets/team-room" className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy/45 hover:text-uc-blue">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to the team room
      </Link>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <TaskTab
          active={taskId === "outreach"}
          icon={<Mail className="h-3.5 w-3.5" />}
          label="Doctor outreach emails"
          onClick={() => router.push("/crickets/outreach-task?task=outreach")}
        />
        <TaskTab
          active={taskId === "article"}
          icon={<Newspaper className="h-3.5 w-3.5" />}
          label="Patient education article"
          onClick={() => router.push("/crickets/outreach-task?task=article")}
        />
        <Button variant="secondary" size="sm" onClick={() => setReplayCount((r) => r + 1)} className="ml-auto">
          <RotateCcw className="h-3.5 w-3.5" />
          Replay
        </Button>
      </div>

      <TaskRunner key={`${taskId}-${replayCount}`} task={task} />
    </AppShell>
  );
}

function TaskRunner({ task }: { task: WorkTask }) {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (stepIndex >= task.steps.length) return;
    const t = setTimeout(() => setStepIndex((s) => s + 1), STEP_INTERVAL_MS);
    return () => clearTimeout(t);
  }, [stepIndex, task.steps.length]);

  const done = stepIndex >= task.steps.length;

  return (
    <>
      <Card className="mb-6 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-heading text-lg font-bold text-navy">{task.title}</p>
            <p className="mt-0.5 text-xs text-navy/50">{task.subtitle}</p>
          </div>
          <Badge tone={done ? "green" : "blue"}>{done ? "Draft ready" : "In progress"}</Badge>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_1fr]">
        <Card className="h-fit p-5">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-wide text-navy/40">Steps</p>
          <ol className="space-y-5">
            {task.steps.map((step, i) => {
              const state = i < stepIndex ? "done" : i === stepIndex ? "active" : "pending";
              return (
                <li key={step} className="flex gap-3">
                  <span
                    className={clsx(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-[11px] font-bold",
                      state === "done" && "border-uc-blue bg-uc-blue text-white",
                      state === "active" && "border-uc-blue text-uc-blue animate-pulse-dot",
                      state === "pending" && "border-navy/15 text-navy/25"
                    )}
                  >
                    {state === "done" ? <Check className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  <p
                    className={clsx(
                      "text-sm leading-snug",
                      state === "pending" ? "text-navy/35" : "font-semibold text-navy"
                    )}
                  >
                    {step}
                  </p>
                </li>
              );
            })}
          </ol>
        </Card>

        <div>
          {task.type === "outreach" ? (
            <OutreachResult drafts={task.drafts} revealCount={Math.max(0, stepIndex - 1)} done={done} />
          ) : (
            <ArticleResult article={task.article} revealCount={stepIndex} done={done} />
          )}
        </div>
      </div>
    </>
  );
}

function TaskTab({
  active,
  icon,
  label,
  onClick,
}: {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
        active ? "border-navy bg-navy text-white" : "border-navy/15 text-navy/60 hover:border-uc-blue hover:text-uc-blue"
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function OutreachResult({
  drafts,
  revealCount,
  done,
}: {
  drafts: { clinic: string; doctor: string; subject: string; body: string }[];
  revealCount: number;
  done: boolean;
}) {
  return (
    <div className="space-y-4">
      {drafts.slice(0, Math.max(revealCount, done ? drafts.length : 0)).map((draft, i) => (
        <Card key={draft.clinic} className="animate-fade-up p-5" style={{ animationDelay: `${i * 80}ms` }}>
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <p className="font-heading text-sm font-bold text-navy">{draft.clinic}</p>
              <p className="text-xs text-navy/50">{draft.doctor}</p>
            </div>
            <Badge tone="amber">Needs approval to send</Badge>
          </div>
          <p className="mb-1.5 text-xs font-semibold text-navy/70">Subject: {draft.subject}</p>
          <p className="whitespace-pre-line rounded-xl bg-cream/70 p-3.5 text-[13px] leading-relaxed text-navy/80">
            {draft.body}
          </p>
        </Card>
      ))}
      {revealCount === 0 && !done ? (
        <Card className="flex items-center gap-3 p-6 text-navy/40">
          <span className="h-2 w-2 animate-pulse-dot rounded-full bg-uc-blue" />
          Gathering context on each clinic before drafting…
        </Card>
      ) : null}
      {done ? (
        <Card className="flex items-center gap-2 border-uc-gold/30 bg-uc-gold-light/40 p-4 text-xs font-semibold text-uc-gold">
          <Lock className="h-3.5 w-3.5" />
          All 3 drafts are parked for Jess&apos;s review. Nothing sends automatically.
        </Card>
      ) : null}
    </div>
  );
}

function ArticleResult({
  article,
  revealCount,
  done,
}: {
  article: { headline: string; meta: string; paragraphs: string[]; sources: string[] };
  revealCount: number;
  done: boolean;
}) {
  const visibleParagraphs = article.paragraphs.slice(0, Math.max(0, revealCount - 1));
  return (
    <Card className="p-6">
      <Badge tone="gold" className="mb-3">
        Patient education draft
      </Badge>
      <h2 className="font-heading text-2xl font-bold text-navy">{article.headline}</h2>
      <p className="mb-4 mt-1 text-[11px] text-navy/45" dangerouslySetInnerHTML={{ __html: article.meta }} />
      <div className="space-y-3.5 text-[14px] leading-relaxed text-navy/80">
        {visibleParagraphs.map((p, i) => (
          <p key={i} className="animate-fade-up">
            {p}
          </p>
        ))}
        {!done && revealCount <= 1 ? (
          <p className="flex items-center gap-2 text-navy/35">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-uc-blue" /> Drafting…
          </p>
        ) : null}
      </div>
      {done ? (
        <div className="mt-6 border-t border-navy/8 pt-4">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-navy/40">Checked against</p>
          <ul className="space-y-1.5">
            {article.sources.map((s) => (
              <li key={s} className="flex items-start gap-2 text-xs text-navy/60">
                <Check className="mt-0.5 h-3 w-3 shrink-0 text-uc-blue" />
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-uc-gold-light/40 p-3 text-xs font-semibold text-uc-gold">
            <Lock className="h-3.5 w-3.5" />
            Ready for review. Nothing publishes without approval.
          </div>
        </div>
      ) : null}
    </Card>
  );
}
