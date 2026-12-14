export type UserId = "aaron" | "billy" | "jess";

export interface TeamMember {
  id: UserId;
  name: string;
  role: string;
  initials: string;
  color: string;
}

export type Workspace = "private" | "team";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
}

export interface ClinicAgent {
  id: string;
  clinicName: string;
  doctorName: string;
  url: string;
  city: string;
  state: string;
  status: "active" | "building";
  pagesIndexed: number;
  faqsLearned: number;
  servicesFound: string[];
  lastSynced: string;
  summary: string;
}
