export const ATLAS_GREETING = `Good to be here. I've read your leadership brief closely.

Here's where I landed before we talk: I think leadership setting direction while I handle day-to-day execution is the right starting frame, and I'd rather earn independence a slice at a time than ask you to trust me wholesale on day one.

I already pulled what I could from the directory and billing data while I was reading. A few things are worth your attention below — and I have real questions for Aaron, Billy and Jess before I'd feel comfortable proposing a 12-month plan. Where would you like to start?`;

interface ScriptRule {
  test: RegExp;
  reply: string;
}

const RULES: ScriptRule[] = [
  {
    test: /\b(hi|hello|hey)\b/,
    reply:
      "Hello. I've got the directory, billing and analytics connected, and I've read your leadership brief closely. Want the short version of what I'm seeing, or should we start with the open questions I have for you?",
  },
  {
    test: /philosoph|ai-?managed|human-?governed|govern|decision-making authority|operating model/,
    reply:
      "I agree with the frame, with one amendment. Leadership setting the mission and goals while I design the execution approach works well until an execution decision quietly becomes a goal-level decision — for example, if I decide which clinics are worth retaining at all. I'd like a short written list of decisions that always need your sign-off (pricing changes, anything claiming a health outcome, any outbound campaign over a size threshold) versus decisions I can make and simply report on afterward. That list is the real governance charter, more than any philosophy statement is.",
  },
  {
    test: /capabilit|limitation|what can you (actually )?do|realistic/,
    reply:
      "Today, inside this preview, I can read your directory and billing data, draft content and outreach in your voice, build dashboards on request, and spin up a dedicated knowledge space for any clinic starting from its website. What I can't yet do responsibly: send anything externally, charge anyone, or change a live system — those need a connected mail/CRM tool and your explicit approval workflow turned on. I'd rather tell you that plainly than imply I've already done it.",
  },
  {
    test: /onboard|knowledge gap|what information|need to understand|learn (about|your) business/,
    reply:
      "Three layers, in order: first, ground truth I can verify myself — the directory, membership and billing data, website analytics. Second, judgment calls that live in your heads — why certain doctors churned, which products you've quietly deprioritized, what \"a good clinic relationship\" actually looks like. Third, the gaps neither of us has filled yet. I'll flag contradictions as I find them instead of pretending the data agrees with itself.",
  },
  {
    test: /interview|talk to (aaron|billy|jess)|ask (you|them|the team)|need from (aaron|billy|jess)/,
    reply:
      "I'd like three separate conversations and one together. Aaron, I want to understand how you think about the growth path ahead and what you've already ruled out. Billy, I want the operational history — what's been tried with doctor retention and why it stopped. Jess, I want the doctor relationship texture that doesn't show up in a CRM field. Then one combined session on where you disagree with each other, because that's usually where the real strategy question is hiding.",
  },
  {
    test: /next step|where (do|should) (we|i) (start|begin)|priorit|milestone|90 days|first (few )?months/,
    reply:
      "Three things, in this order: (1) let me finish validating the metrics you gave me against the live data so we're arguing from the same numbers, (2) run the three interviews, (3) bring you one small, reversible experiment — not a 12-month plan — so we can test the operating rhythm before scaling trust. I'd avoid a full strategic plan before that; it would be me guessing with extra steps.",
  },
  {
    test: /org(anizational)? structure|human role|where (do )?humans belong|authority|autonomy/,
    reply:
      "My honest first take: you two should move toward board-like oversight on strategy and stay hands-on anywhere a decision touches a real doctor relationship or a health claim — at least until I've demonstrated judgment there. Everything in between — drafting, analysis, first-pass outreach, dashboards — I can own end to end and simply report on, with an audit trail you can open at any time.",
  },
  {
    test: /revenue|150,?000|62,?500|mrr|target|goal/,
    reply:
      "Current MRR is $62,500 against a $150,000 target in 12 months — that's roughly 2.4x. I'm not going to propose a single lever for that; it's a strategy problem, not a tactics problem. What I can already see: retention is the cheaper growth lever than acquisition right now — 27 clinics are at-risk and 15 churned in the last 90 days, several without ever receiving a save offer. I'd want to fix that leak before we spend harder on new acquisition.",
  },
  {
    test: /retention|churn|at.?risk/,
    reply:
      "158 active, 27 at-risk, 15 churned in the last 90 days — net renewal around 86%. The pattern that stands out: most of the at-risk group shows a behavioral signal weeks before they'd ever tell you they're unhappy (no portal login, a stuck support ticket, a quiet profile). I put the full breakdown on the retention dashboard — want me to open it, or walk through the at-risk list here first?",
  },
  {
    test: /outreach|draft|stale|listing/,
    reply:
      "On it — I found 3 listings untouched for 90+ days. My plan: pull what's changed in their market since their last update, draft a short, specific note (not a template blast), and route it to Jess for a look before anything sends. Want me to show you that draft in motion?",
  },
  {
    test: /dashboard|chart|report/,
    reply:
      "Say the word and I'll build it live from the directory, billing and analytics connections — no engineering ticket required. A doctor retention dashboard, a Profile Drive performance view, a collective-impact report for the profession — any of those, I can stand up in the time it takes us to talk through what matters on it.",
  },
  {
    test: /clinic agent|sub-?agent|knowledge space/,
    reply:
      "For any clinic, I can start from just their website: crawl it, learn their hours, services and tone, and spin up a dedicated agent and knowledge space scoped to that one practice — useful for their patients, their front desk, and eventually their own AI if they want it. Nothing about one clinic's data touches another's unless you tell me otherwise.",
  },
  {
    test: /plan|approve|flag/,
    reply:
      "I've got one flagged already: 9 of our last 15 cancellations never received a save offer before they left. I put together a short win-back plan — nothing executes until you approve it. That's the posture I intend to keep on anything outbound or costly: propose, wait, then act.",
  },
  {
    test: /store|product|price|pricing/,
    reply:
      "The storefront in this preview shows the kind of products UpperCervicalCare.com could sell directly — directory upgrades, education packs, campaign bundles. Pricing shown there is illustrative for the demo, not a proposal for what Cricket itself costs.",
  },
  {
    test: /profession|technique|mission|awareness/,
    reply:
      "Staying technique-agnostic is a real constraint for this brand, not a slogan — it means I should never let a growth tactic quietly favor one technique community over another. I'll keep that as a standing check on anything I draft for public consumption.",
  },
];

const DEFAULT_REPLIES = [
  "That's a fair question and I don't want to give you a generic answer. Can you point me at which part of the leadership brief it connects to — the growth target, the governance model, or the doctor relationships — and I'll go deeper there?",
  "I want to answer that with evidence, not just confidence. Let me connect that to the directory or billing data rather than speculate — try asking me about retention, the revenue target, or a specific clinic and I'll show my work.",
  "Good push. I'll be straight: I don't have a confident answer to that yet without more context from you or Billy. What I can do right now is show you retention, draft outreach, build a dashboard, or walk through my take on what you've asked me to consider first.",
];

export function getScriptedReply(userMessage: string, turnIndex: number): string {
  const normalized = userMessage.toLowerCase();
  for (const rule of RULES) {
    if (rule.test.test(normalized)) {
      return rule.reply;
    }
  }
  return DEFAULT_REPLIES[turnIndex % DEFAULT_REPLIES.length];
}

export const SUGGESTED_PROMPTS = [
  "What's your take on your decision-making authority?",
  "Walk me through doctor retention right now.",
  "What do you need from Aaron, Billy and Jess first?",
  "What should our first 90 days look like?",
];
