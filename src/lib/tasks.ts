export interface EmailDraft {
  clinic: string;
  doctor: string;
  subject: string;
  body: string;
}

export interface OutreachTask {
  type: "outreach";
  id: "outreach";
  title: string;
  subtitle: string;
  steps: string[];
  drafts: EmailDraft[];
}

export interface ArticleTask {
  type: "article";
  id: "article";
  title: string;
  subtitle: string;
  steps: string[];
  article: {
    headline: string;
    meta: string;
    paragraphs: string[];
    sources: string[];
  };
}

export type WorkTask = OutreachTask | ArticleTask;

export const WORK_TASKS: Record<string, WorkTask> = {
  outreach: {
    type: "outreach",
    id: "outreach",
    title: "Draft outreach to 3 clinics with stale profiles",
    subtitle: "Triggered from Atlas's proactive suggestion on Home",
    steps: [
      "Reviewing the 3 profiles untouched for 90+ days",
      "Pulling recent activity and local market context for each clinic",
      "Drafting a personalized note per clinic — not a template blast",
      "Checking tone and claims against the UC brand & voice guide",
      "Ready for Jess to review — nothing sends without approval",
    ],
    drafts: [
      {
        clinic: "Rivermist Upper Cervical",
        doctor: "Dr. Felix Dunmore",
        subject: "Quick check on your UpperCervicalCare.com profile",
        body: "Hi Dr. Dunmore,\n\nYour profile has been getting steady search traffic from Ashgrove patients, but the hours and intake photos haven't changed since early spring. A few prospective patients may be seeing outdated information before they ever call.\n\nWant me to pull your current hours from your site and update the profile for you, or would you rather review the change first?\n\n— Atlas, on behalf of the UpperCervicalCare.com team",
      },
      {
        clinic: "Wrenfield Spine Care",
        doctor: "Dr. Renee Oakhurst",
        subject: "A small profile update that could help new patients find you",
        body: "Hi Dr. Oakhurst,\n\nI noticed your profile photos and bio haven't been refreshed in a while, even though Prairie Hollow-area searches for upper cervical care are up this quarter. I'd like to suggest two specific updates — nothing goes live without your okay.\n\nCan I send over a draft for your review this week?\n\n— Atlas, on behalf of the UpperCervicalCare.com team",
      },
      {
        clinic: "Stonegate Family Chiropractic",
        doctor: "Dr. Theo Marchetti",
        subject: "Your profile is about 40% complete — want help finishing it?",
        body: "Hi Dr. Marchetti,\n\nYour listing is missing a current bio and office hours, which tends to lower how often patients reach out after finding you. I can draft the missing sections using the same voice as your current site copy, for your review before anything changes.\n\nShould I go ahead and put a draft together?\n\n— Atlas, on behalf of the UpperCervicalCare.com team",
      },
    ],
  },
  article: {
    type: "article",
    id: "article",
    title: "Refresh \"What is Upper Cervical Care?\"",
    subtitle: "Triggered from Atlas's proactive suggestion on Home",
    steps: [
      "Reviewing current article performance and last update date",
      "Re-checking every claim against current evidence and claims guardrails",
      "Drafting a sentence-case, patient-friendly revision",
      "Running the draft against the brand voice checklist",
      "Ready for review — nothing publishes without approval",
    ],
    article: {
      headline: "What is upper cervical care?",
      meta: "Patient education &middot; drafted for review &middot; respects evidence & claims guardrails",
      paragraphs: [
        "Upper cervical care is a focused approach within chiropractic care that looks closely at the alignment of the top two bones in your neck — the atlas and axis. Because of where they sit, doctors trained in this approach believe this area can have an outsized effect on overall nervous system function.",
        "If you're considering a visit, most upper cervical doctors start with a detailed consultation and imaging before any adjustment, so they can see exactly what they're working with. A typical first visit runs 60–90 minutes and focuses on understanding your history, not just your symptoms.",
        "Techniques vary by doctor and training — some use hands-on adjustments, others use gentle, instrument-assisted methods. No single technique is \"the\" upper cervical technique, and a good first conversation with any doctor should explain which approach they use and why.",
        "As with any care decision, ask your doctor what evidence supports your specific situation, what a realistic timeline looks like, and what a first visit will cost before you book. Upper cervical care is not a guaranteed fix for any condition, and a trustworthy practice will never promise one.",
      ],
      sources: [
        "Existing UpperCervicalCare.com editorial and claims guardrails",
        "Current article analytics — organic traffic and time-on-page",
        "UC Brand Guide voice & claims checklist",
      ],
    },
  },
};

export function getWorkTask(id?: string | null): WorkTask {
  if (id && WORK_TASKS[id]) return WORK_TASKS[id];
  return WORK_TASKS.outreach;
}
