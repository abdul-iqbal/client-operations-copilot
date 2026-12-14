export type ProjectStatus = "on_track" | "at_risk" | "blocked";
export type TicketStatus = "open" | "pending_customer" | "resolved";
export type Priority = "low" | "medium" | "high" | "urgent";

export interface Customer {
  id: string;
  name: string;
  industry: string;
  owner: string;
  plan: string;
  health: "green" | "yellow" | "red";
}

export interface Project {
  customerId: string;
  implementation: string;
  status: ProjectStatus;
  targetGoLive: string;
  blockers: string[];
  nextMilestone: string;
  lastUpdated: string;
}

export interface Ticket {
  id: string;
  customerId: string;
  subject: string;
  status: TicketStatus;
  priority: Priority;
  summary: string;
  updatedAt: string;
  sourceTrust: "trusted_record" | "untrusted_user_content";
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  body: string;
  tags: string[];
  approved: boolean;
  updatedAt: string;
}

export interface EvidenceRef {
  ref: string;
  source: "crm" | "service_desk" | "knowledge";
  observedAt: string;
  summary: string;
}

export interface TicketProposal {
  id: string;
  customerId: string;
  title: string;
  description: string;
  priority: Priority;
  evidenceRefs: string[];
  status: "pending_approval" | "created";
  createdAt: string;
}

export interface AuditEvent {
  id: string;
  at: string;
  actor: string;
  action: string;
  target: string;
  outcome: "proposed" | "blocked" | "approved" | "created";
  details: Record<string, unknown>;
}
