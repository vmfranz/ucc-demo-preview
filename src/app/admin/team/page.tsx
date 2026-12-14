"use client";

import { useState } from "react";
import { Lock, MessageSquare, Send, Share2, Users2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useSession } from "@/lib/session";
import { TEAM_MEMBERS } from "@/lib/data";

export default function AdminTeamPage() {
  const { userId, sharedItem, shareItemToTeam, addComment } = useSession();
  const currentUser = TEAM_MEMBERS.find((m) => m.id === userId) ?? TEAM_MEMBERS[0];
  const [comment, setComment] = useState("");

  function submitComment() {
    const text = comment.trim();
    if (!text) return;
    addComment(currentUser.name, text);
    setComment("");
  }

  return (
    <AppShell title="Team" subtitle="Who's signed in to this UpperCervicalCare.com workspace, and what they've shared.">
      <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-navy/35">Members</p>
      <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {TEAM_MEMBERS.map((member) => (
          <Card key={member.id} className="flex items-center gap-3 p-4">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
              style={{ backgroundColor: member.color }}
            >
              {member.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate font-heading text-sm font-bold text-navy">{member.name}</p>
              <p className="truncate text-[11px] text-navy/50">{member.role}</p>
            </div>
            {member.id === currentUser.id ? <Badge tone="blue" className="ml-auto shrink-0">You</Badge> : null}
          </Card>
        ))}
      </div>

      <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-navy/35">Sharing</p>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section>
          <p className="mb-3 flex items-center gap-2 text-xs font-bold text-navy/55">
            <Lock className="h-3.5 w-3.5 text-uc-blue" /> {currentUser.name}&apos;s private space
          </p>
          <Card className="p-5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <Badge tone="mist">Draft analysis</Badge>
              {sharedItem.shared ? <Badge tone="green">Shared to team</Badge> : null}
            </div>
            <p className="font-heading text-sm font-bold text-navy">{sharedItem.title}</p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-navy/55">{sharedItem.description}</p>
            {!sharedItem.shared ? (
              <Button size="sm" className="mt-4" onClick={() => shareItemToTeam(currentUser.name)}>
                <Share2 className="h-3.5 w-3.5" /> Share to team space
              </Button>
            ) : (
              <p className="mt-4 text-[11px] font-semibold text-uc-blue">
                Shared by {sharedItem.sharedBy} &middot; {sharedItem.sharedAt}
              </p>
            )}
          </Card>
        </section>

        <section>
          <p className="mb-3 flex items-center gap-2 text-xs font-bold text-navy/55">
            <Users2 className="h-3.5 w-3.5 text-uc-gold" /> UpperCervicalCare.com team space
          </p>
          {sharedItem.shared ? (
            <Card className="p-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <Badge tone="mist">Draft analysis</Badge>
                <Badge tone="green">Visible to Aaron, Billy &amp; Jess</Badge>
              </div>
              <p className="font-heading text-sm font-bold text-navy">{sharedItem.title}</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-navy/55">{sharedItem.description}</p>
              <p className="mt-2 text-[11px] text-navy/40">Shared by {sharedItem.sharedBy} &middot; {sharedItem.sharedAt}</p>

              <div className="mt-5 border-t border-navy/8 pt-4">
                <p className="mb-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-navy/40">
                  <MessageSquare className="h-3 w-3" /> Comments
                </p>
                <div className="space-y-3">
                  {sharedItem.comments.map((c) => {
                    const member = TEAM_MEMBERS.find((m) => m.name === c.author);
                    return (
                      <div key={c.id} className="flex gap-2.5">
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                          style={{ backgroundColor: member?.color ?? "#10334C" }}
                        >
                          {member?.initials ?? c.author[0]}
                        </span>
                        <div className="flex-1 rounded-xl bg-cream/70 px-3.5 py-2.5">
                          <p className="text-[12px] font-bold text-navy">
                            {c.author} <span className="font-normal text-navy/40">&middot; {c.createdAt}</span>
                          </p>
                          <p className="mt-0.5 text-[13px] leading-relaxed text-navy/70">{c.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitComment();
                  }}
                  className="mt-4 flex items-center gap-2"
                >
                  <input
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={`Comment as ${currentUser.name}…`}
                    className="flex-1 rounded-full border border-navy/15 bg-cream/60 px-4 py-2.5 text-sm text-navy focus:outline-none"
                  />
                  <Button size="md" type="submit" disabled={!comment.trim()}>
                    <Send className="h-3.5 w-3.5" />
                  </Button>
                </form>
              </div>
            </Card>
          ) : (
            <Card className="flex flex-col items-center justify-center gap-2 p-10 text-center">
              <Users2 className="h-6 w-6 text-navy/20" />
              <p className="text-sm font-semibold text-navy/50">Nothing shared here yet</p>
              <p className="max-w-xs text-xs text-navy/40">
                Share the draft analysis from the private space on the left to see it appear here, with comments.
              </p>
            </Card>
          )}
        </section>
      </div>
    </AppShell>
  );
}
