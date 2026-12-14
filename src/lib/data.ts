import { ClinicAgent, TeamMember } from "./types";

export const TEAM_MEMBERS: TeamMember[] = [
  { id: "aaron", name: "Aaron", role: "Co-founder", initials: "A", color: "#2A7FC2" },
  { id: "billy", name: "Billy", role: "Co-founder", initials: "B", color: "#BC9B69" },
  { id: "jess", name: "Jess", role: "Marketing & doctor relations", initials: "J", color: "#1A4A6B" },
];

export const COMPANY_SNAPSHOT = {
  currentMRR: 62500,
  targetMRR: 150000,
  timeframeMonths: 12,
  listings: 640,
  payingClinics: 128,
  monthlyVisitors: 21400,
  doctorSpendRange: "$0–$275/mo",
};

export const PROACTIVE_SUGGESTIONS = [
  {
    id: "stale-listings",
    title: "3 directory listings haven't been updated in 90+ days",
    body: "Hours, bios or photos look stale on these profiles. Patients may be bouncing off out-of-date pages. Want me to draft personalized outreach to each clinic?",
    impact: "Patient trust",
    cta: "Draft outreach",
    href: "/crickets/outreach-task?task=outreach",
  },
  {
    id: "upgrade-candidates",
    title: "14 free-tier doctors show real patient inquiry activity",
    body: "They're getting discovered but can't convert on the free tier. I'd like to flag them as warm upgrade candidates for Jess's next outreach pass.",
    impact: "Revenue",
    cta: "See the list",
    href: "/dashboards/retention",
  },
  {
    id: "profile-drive-budget",
    title: "Profile Drive has unused budget in 4 markets this quarter",
    body: "Ashgrove, Thornwell, Prairie Hollow and Hollowcreek are under-spending their local-awareness budget. I can reallocate toward markets with doctor capacity to take new patients.",
    impact: "Growth",
    cta: "Review markets",
    href: "/crickets/team-room",
  },
  {
    id: "education-article",
    title: "Our top 5 educational articles are 2+ years old",
    body: "\"What is Upper Cervical Care?\" still drives a third of our organic traffic, but it hasn't been refreshed since the last site update. I can draft a revision that respects our evidence and claims guardrails.",
    impact: "Public awareness",
    cta: "Draft a refresh",
    href: "/crickets/outreach-task?task=article",
  },
];

export const RETENTION_SUMMARY = {
  active: 158,
  atRisk: 27,
  churned90d: 15,
  netRenewalRate: 0.86,
  avgTenureMonths: 14.2,
};

export const MRR_TREND = [
  { month: "Jan", mrr: 48000 },
  { month: "Feb", mrr: 49200 },
  { month: "Mar", mrr: 50800 },
  { month: "Apr", mrr: 52100 },
  { month: "May", mrr: 53600 },
  { month: "Jun", mrr: 54800 },
  { month: "Jul", mrr: 56100 },
  { month: "Aug", mrr: 57400 },
  { month: "Sep", mrr: 58900 },
  { month: "Oct", mrr: 60100 },
  { month: "Nov", mrr: 61300 },
  { month: "Dec", mrr: 62500 },
];

export const RETENTION_BREAKDOWN = [
  { name: "Active", value: RETENTION_SUMMARY.active, color: "#2A7FC2" },
  { name: "At-risk", value: RETENTION_SUMMARY.atRisk, color: "#BC9B69" },
  { name: "Churned (90d)", value: RETENTION_SUMMARY.churned90d, color: "#10334C" },
];

export const AT_RISK_DOCTORS = [
  { clinic: "Rivermist Upper Cervical", doctor: "Dr. Felix Dunmore", city: "Ashgrove, VT", tier: "Growth", reason: "No portal login in 63 days", riskScore: 82 },
  { clinic: "Wrenfield Spine Care", doctor: "Dr. Renee Oakhurst", city: "Prairie Hollow, ND", tier: "Essentials", reason: "Open support ticket, 11 days", riskScore: 76 },
  { clinic: "Stonegate Family Chiropractic", doctor: "Dr. Theo Marchetti", city: "Thornwell, NC", tier: "Growth", reason: "Profile 40% incomplete", riskScore: 69 },
  { clinic: "Thistledown Upper Cervical", doctor: "Dr. Lena Brennan", city: "Hollowcreek, ME", tier: "Essentials", reason: "Renewal in 14 days, no engagement", riskScore: 65 },
  { clinic: "Brightwater Upper Cervical", doctor: "Dr. Priya Vasan", city: "Mossgate, FL", tier: "Pro", reason: "Patient inquiries down 48% MoM", riskScore: 58 },
];

export const DIRECTORY_SAMPLE_CLINICS = [
  { clinic: "Fernridge Chiropractic", doctor: "Dr. Mara Albrecht", city: "Pinehaven, OR", tier: "Pro" },
  { clinic: "Larkspur Crossing Chiropractic", doctor: "Dr. Owen Castellanos", city: "Mossvale, AZ", tier: "Growth" },
  { clinic: "Northridge Upper Cervical", doctor: "Dr. Jordan Everly", city: "Millhollow, WA", tier: "Essentials" },
  { clinic: "Brightwater Upper Cervical", doctor: "Dr. Priya Vasan", city: "Mossgate, FL", tier: "Pro" },
];

export const CONNECTIONS = [
  {
    id: "claude",
    name: "Claude",
    vendor: "Anthropic",
    category: "Model",
    description: "Reasoning model powering Atlas, your master agent, and every clinic sub-agent.",
    connected: true,
    color: "#BC9B69",
  },
  {
    id: "directory-db",
    name: "Directory & membership database",
    vendor: "UpperCervicalCare.com",
    category: "Core data",
    description: "~640 doctor listings, membership tiers and billing status.",
    connected: true,
    color: "#2A7FC2",
  },
  {
    id: "analytics",
    name: "Website analytics",
    vendor: "Google Analytics",
    category: "Traffic",
    description: "~21,400 monthly visitors, search performance and content engagement.",
    connected: true,
    color: "#2A7FC2",
  },
  {
    id: "billing",
    name: "Billing & payments",
    vendor: "Stripe",
    category: "Revenue",
    description: "Recurring revenue, invoices, failed payments and churn signals.",
    connected: true,
    color: "#10334C",
  },
  {
    id: "email",
    name: "Email & campaigns",
    vendor: "Mailchimp",
    category: "Marketing",
    description: "Doctor newsletters, webinar invitations and lifecycle sequences.",
    connected: false,
    color: "#2A7FC2",
  },
  {
    id: "drive",
    name: "Shared documents",
    vendor: "Google Drive",
    category: "Institutional knowledge",
    description: "Historical strategy docs, interview notes and brand assets.",
    connected: false,
    color: "#10334C",
  },
  {
    id: "zoom",
    name: "Webinars",
    vendor: "Zoom",
    category: "Education",
    description: "Recorded practice-growth and patient-education webinars.",
    connected: false,
    color: "#2A7FC2",
  },
  {
    id: "slack",
    name: "Team chat",
    vendor: "Slack",
    category: "Collaboration",
    description: "Notify the team and escalate when Atlas needs a human decision.",
    connected: false,
    color: "#BC9B69",
  },
];

export const BRAIN_SOURCES = [
  {
    id: "directory",
    name: "Directory & membership database",
    type: "Live data",
    visibility: "shared" as const,
    owner: "Team",
    description: "640 listings, 128 paying clinics, membership tier and billing history.",
  },
  {
    id: "relationship-history",
    name: "Doctor relationship history",
    type: "Live data",
    visibility: "shared" as const,
    owner: "Team",
    description: "Support tickets, cancellations, upgrade and downgrade events per clinic.",
  },
  {
    id: "financials",
    name: "Historical financials",
    type: "Document set",
    visibility: "private" as const,
    owner: "Aaron",
    description: "Revenue, expenses and margin history. Visible to Aaron only until shared.",
  },
  {
    id: "analytics",
    name: "Website & search analytics",
    type: "Live data",
    visibility: "shared" as const,
    owner: "Team",
    description: "Traffic, search performance and content engagement across the site.",
  },
  {
    id: "interviews",
    name: "Leadership interview notes",
    type: "Document set",
    visibility: "private" as const,
    owner: "Billy",
    description: "Atlas's working notes from early 1:1 interviews. Not yet shared to the team space.",
  },
  {
    id: "brand",
    name: "Brand & voice guide",
    type: "Document set",
    visibility: "shared" as const,
    owner: "Team",
    description: "Color, type and editorial voice standards used by every draft Atlas produces.",
  },
  {
    id: "claude-conversations",
    name: "Atlas conversation history",
    type: "Memory",
    visibility: "shared" as const,
    owner: "Team",
    description: "Persistent memory of decisions, approvals and commitments across sessions.",
  },
];

export const STORE_PRODUCTS = [
  {
    id: "listing-pro",
    name: "Directory listing — Pro upgrade",
    category: "Directory upgrades",
    price: 149,
    cadence: "/mo",
    description: "Priority placement, unlimited photos, patient-review widget and verified badge.",
    tag: "Most popular",
  },
  {
    id: "profile-drive-local",
    name: "Profile Drive local awareness package",
    category: "Marketing campaigns",
    price: 295,
    cadence: "/mo",
    description: "Localized digital media that builds patient awareness in your service area.",
    tag: null,
  },
  {
    id: "education-brochures",
    name: "Patient education brochure pack",
    category: "Patient education",
    price: 89,
    cadence: "one-time",
    description: "250 condition-specific brochures, custom-printed with your clinic details.",
    tag: null,
  },
  {
    id: "webinar-in-a-box",
    name: "Webinar-in-a-box: new patient orientation",
    category: "Patient education",
    price: 249,
    cadence: "one-time",
    description: "A ready-to-host orientation webinar with slides, script and landing page.",
    tag: "New",
  },
  {
    id: "direct-mail-starter",
    name: "Direct mail starter campaign",
    category: "Marketing campaigns",
    price: 399,
    cadence: "one-time",
    description: "500 pre-designed postcards mailed to your highest-opportunity ZIP codes.",
    tag: null,
  },
  {
    id: "seo-geo-boost",
    name: "SEO/GEO visibility boost",
    category: "Directory upgrades",
    price: 199,
    cadence: "/mo",
    description: "Structured data, local citations and generative-search optimization for your profile.",
    tag: null,
  },
];

export const INITIAL_CLINIC_AGENTS: ClinicAgent[] = [
  {
    id: "fernridge-chiropractic",
    clinicName: "Fernridge Chiropractic",
    doctorName: "Dr. Mara Albrecht",
    url: "https://fernridge-chiropractic.example",
    city: "Pinehaven",
    state: "OR",
    status: "active",
    pagesIndexed: 18,
    faqsLearned: 34,
    servicesFound: ["Upper Cervical adjustments", "Posture assessment", "New patient orientation"],
    lastSynced: "2 days ago",
    summary:
      "Knows Fernridge's hours, insurance list, new-patient intake process and the three condition pages it ranks for locally.",
  },
  {
    id: "brightwater-upper-cervical",
    clinicName: "Brightwater Upper Cervical",
    doctorName: "Dr. Priya Vasan",
    url: "https://brightwater-upper-cervical.example",
    city: "Mossgate",
    state: "FL",
    status: "active",
    pagesIndexed: 11,
    faqsLearned: 21,
    servicesFound: ["Upper Cervical adjustments", "Pediatric care", "Migraine program"],
    lastSynced: "6 hours ago",
    summary:
      "Specializes in answering migraine- and pediatric-care questions the way Dr. Vasan's team actually talks to patients.",
  },
];

// Sample practice used only in this preview's "create a clinic agent" demo.
// Uses the reserved .example domain (RFC 2606) so it can never resolve to a real site.
export const NEW_CLINIC_TEMPLATE = {
  clinicName: "Northridge Upper Cervical",
  doctorName: "Dr. Jordan Everly",
  url: "https://northridge-upper-cervical.example",
  city: "Millhollow",
  state: "WA",
};

export function slugifyClinicName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const NEW_CLINIC_ID = slugifyClinicName(NEW_CLINIC_TEMPLATE.clinicName);

// Every clinic id this static site ever renders a detail page for: the two
// seeded agents plus the one the demo's "create a clinic agent" flow adds.
// Static export has no server, so /clinics/[clinicId] must pre-render all of
// these at build time (see generateStaticParams in that route).
export const ALL_CLINIC_IDS = [...INITIAL_CLINIC_AGENTS.map((agent) => agent.id), NEW_CLINIC_ID];
