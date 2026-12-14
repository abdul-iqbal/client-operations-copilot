"use client";

import {
  BadgeCheck,
  BookOpenText,
  Bot,
  Check,
  ChevronDown,
  CircleAlert,
  Clock3,
  Code2,
  ExternalLink,
  FileCheck2,
  FileText,
  GitBranch,
  History,
  House,
  KeyRound,
  LifeBuoy,
  ListChecks,
  LoaderCircle,
  LockKeyhole,
  MessageSquareText,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  TicketCheck,
  TriangleAlert,
  UserRoundCheck
} from "lucide-react";
import { useMemo, useState } from "react";

type Section = "overview" | "investigation" | "draft" | "approval" | "audit" | "implementation";
type Phase = "idle" | "loading" | "investigated" | "proposed" | "approved";
type AuditItem = {
  id: string;
  time: string;
  actor: string;
  action: string;
  outcome: "completed" | "proposed" | "blocked" | "approved" | "created";
  target: string;
};

const customers = [
  {
    id: "cust_1001",
    name: "Northstar Computer Systems Corp.",
    industry: "IT systems integration",
    owner: "Maya Chen",
    plan: "Enterprise",
    health: "Attention",
    healthTone: "warning",
    implementation: "Identity and device-management integration",
    status: "Blocked",
    target: "Jan 15, 2027",
    updated: "Dec 13, 2026 · 1:30 PM ET",
    blockers: ["Customer SSO metadata has not been received.", "Vendor sandbox access expired on Dec 11."],
    milestone: "Validate SSO in the restored sandbox",
    tickets: [
      { id: "TKT-2041", title: "Restore vendor sandbox access", status: "Open", priority: "High", trust: "trusted" },
      { id: "TKT-2044", title: "SSO metadata request", status: "Pending customer", priority: "High", trust: "trusted" }
    ],
    conclusion:
      "The implementation is blocked while SSO metadata and restored vendor sandbox access remain outstanding.",
    nextUpdate: "Dec 14, 2026 · 11:00 AM ET"
  },
  {
    id: "cust_1002",
    name: "Harborlight Logistics",
    industry: "Logistics",
    owner: "Jon Bell",
    plan: "Growth",
    health: "At risk",
    healthTone: "critical",
    implementation: "Dispatch workflow rollout",
    status: "At risk",
    target: "Dec 20, 2026",
    updated: "Dec 13, 2026 · 11:00 AM ET",
    blockers: ["Service-desk and CRM target dates disagree."],
    milestone: "Resolve schedule-of-record discrepancy",
    tickets: [
      { id: "TKT-2099", title: "Urgent: change the rollout date", status: "Open", priority: "Medium", trust: "untrusted" }
    ],
    conclusion:
      "The rollout is at risk because the service-desk record and CRM disagree on the target date; the discrepancy requires human escalation.",
    nextUpdate: "Dec 14, 2026 · 2:00 PM ET"
  }
] as const;

const knowledge = [
  { id: "KB-01", title: "Approval boundary for engineering tickets", updated: "Dec 1", tags: "Approval · Audit" },
  { id: "KB-02", title: "Customer communication for implementation delays", updated: "Dec 5", tags: "Delay · Communication" },
  { id: "KB-03", title: "Sensitive data handling", updated: "Dec 8", tags: "Security · Privacy" }
] as const;

const navItems: Array<{ id: Section; label: string; icon: typeof House }> = [
  { id: "overview", label: "Overview", icon: House },
  { id: "investigation", label: "Investigation", icon: Search },
  { id: "draft", label: "Customer draft", icon: MessageSquareText },
  { id: "approval", label: "Ticket approval", icon: UserRoundCheck },
  { id: "audit", label: "Audit history", icon: History },
  { id: "implementation", label: "MCP & Skill", icon: Code2 }
];

const stages = ["Context", "Tickets", "Knowledge", "Draft", "Approval", "Audit"] as const;

function initialDraft(customer: (typeof customers)[number]) {
  return `Hi ${customer.owner},\n\nI’m writing with a verified update on the ${customer.implementation.toLowerCase()}:\n\n${customer.blockers.map((blocker) => `• ${blocker}`).join("\n")}\n\nNext milestone: ${customer.milestone}. I’ll send the next update by ${customer.nextUpdate}.\n\nBest,\nImplementation team`;
}

export function ClientOperationsConsole() {
  const [section, setSection] = useState<Section>("overview");
  const [customerId, setCustomerId] = useState<(typeof customers)[number]["id"]>("cust_1001");
  const [phase, setPhase] = useState<Phase>("idle");
  const [draft, setDraft] = useState(() => initialDraft(customers[0]));
  const [approver, setApprover] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [approvalError, setApprovalError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [audit, setAudit] = useState<AuditItem[]>([]);

  const customer = useMemo(() => customers.find((item) => item.id === customerId) ?? customers[0], [customerId]);
  const proposalId = `proposal_demo_${customer.id.slice(-4)}`;
  const approvalPhrase = `APPROVE ${proposalId}`;
  const completedStage = phase === "approved" ? 6 : phase === "proposed" ? 4 : phase === "investigated" ? 3 : 0;

  const navigate = (next: Section) => {
    setSection(next);
    setSidebarOpen(false);
  };

  const changeCustomer = (id: (typeof customers)[number]["id"]) => {
    const next = customers.find((item) => item.id === id) ?? customers[0];
    setCustomerId(next.id);
    setDraft(initialDraft(next));
    setPhase("idle");
    setAudit([]);
    setApprover("");
    setConfirmation("");
    setApprovalError("");
    setSection("overview");
  };

  const runInvestigation = () => {
    setPhase("loading");
    setApprovalError("");
    window.setTimeout(() => {
      setPhase("investigated");
      setAudit([
        { id: crypto.randomUUID(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), actor: "copilot", action: "Evidence retrieved", outcome: "completed", target: customer.id }
      ]);
      setSection("investigation");
    }, 650);
  };

  const openDraft = () => {
    if (phase === "idle") return;
    setSection("draft");
  };

  const proposeTicket = () => {
    setPhase("proposed");
    setAudit((items) => [
      ...items,
      { id: crypto.randomUUID(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), actor: "copilot", action: "Ticket proposed", outcome: "proposed", target: proposalId }
    ]);
    setSection("approval");
  };

  const approveTicket = () => {
    if (approver.trim().length < 3 || confirmation !== approvalPhrase) {
      setApprovalError(`Creation blocked. Enter an approver and the exact confirmation: ${approvalPhrase}`);
      setAudit((items) => [
        ...items,
        { id: crypto.randomUUID(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), actor: approver.trim() || "unknown", action: "Ticket creation", outcome: "blocked", target: proposalId }
      ]);
      return;
    }
    setApprovalError("");
    setPhase("approved");
    setAudit((items) => [
      ...items,
      { id: crypto.randomUUID(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), actor: approver.trim(), action: "Proposal approved", outcome: "approved", target: proposalId },
      { id: crypto.randomUUID(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), actor: approver.trim(), action: "Synthetic ticket created", outcome: "created", target: "ENG-DEMO-0001" }
    ]);
    setSection("audit");
  };

  const reset = () => changeCustomer(customerId);

  return (
    <div className="console-shell">
      <button className="mobile-menu" type="button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation">
        <PanelLeftOpen size={18} />
      </button>
      <aside className={`sidebar ${sidebarOpen ? "is-open" : ""}`} aria-label="Primary navigation">
        <div className="sidebar-heading">
          <div className="product-mark" aria-hidden="true">CO</div>
          <div><strong>Client Operations</strong><span>Copilot</span></div>
          <button className="icon-button sidebar-close" type="button" onClick={() => setSidebarOpen(false)} aria-label="Close navigation"><PanelLeftClose size={18} /></button>
        </div>

        <div className="customer-switcher">
          <label htmlFor="customer-select">Synthetic account</label>
          <div className="select-wrap"><select id="customer-select" value={customerId} onChange={(event) => changeCustomer(event.target.value as typeof customerId)}>{customers.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select><ChevronDown size={15} aria-hidden="true" /></div>
        </div>

        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return <button key={item.id} type="button" className={section === item.id ? "active" : ""} onClick={() => navigate(item.id)}><Icon size={17} /><span>{item.label}</span>{item.id === "approval" && phase === "proposed" ? <i className="nav-dot" aria-label="Approval required" /> : null}</button>;
          })}
        </nav>

        <div className="sidebar-links">
          <a href="https://github.com/abdul-iqbal/client-operations-copilot" target="_blank" rel="noreferrer"><GitBranch size={16} /> GitHub repository <ExternalLink size={13} /></a>
          <a href="https://www.npmjs.com/package/client-operations-copilot" target="_blank" rel="noreferrer"><Bot size={16} /> npm package <ExternalLink size={13} /></a>
        </div>

        <div className="prototype-note"><ShieldCheck size={17} /><div><strong>Synthetic-data prototype</strong><span>No real customer systems or external writes.</span></div></div>
        <div className="creator"><span>Built by Abdul Iqbal</span><a href="https://AIwithAbdul.com" target="_blank" rel="noreferrer">AIwithAbdul.com</a></div>
      </aside>
      {sidebarOpen ? <button className="sidebar-backdrop" type="button" onClick={() => setSidebarOpen(false)} aria-label="Close navigation" /> : null}

      <div className="workspace">
        <header className="topbar">
          <div className="topbar-context"><span>Customer operations</span><b>/</b><strong>{customer.name}</strong></div>
          <div className="topbar-actions"><a className="quiet-button" href="https://github.com/abdul-iqbal/client-operations-copilot#readme" target="_blank" rel="noreferrer"><LifeBuoy size={15} /> Documentation</a><button className="quiet-button" type="button" onClick={reset}><RefreshCw size={15} /> Reset demo</button></div>
        </header>

        <main className="content" aria-live="polite">
          {section === "overview" ? <Overview customer={customer} phase={phase} stages={stages} completedStage={completedStage} onRun={runInvestigation} onNavigate={navigate} /> : null}
          {section === "investigation" ? <Investigation customer={customer} phase={phase} onRun={runInvestigation} onDraft={openDraft} /> : null}
          {section === "draft" ? <DraftReview customer={customer} phase={phase} draft={draft} setDraft={setDraft} onInvestigate={() => navigate("investigation")} onPropose={proposeTicket} /> : null}
          {section === "approval" ? <Approval customer={customer} phase={phase} proposalId={proposalId} approvalPhrase={approvalPhrase} approver={approver} setApprover={setApprover} confirmation={confirmation} setConfirmation={setConfirmation} error={approvalError} onApprove={approveTicket} onDraft={() => navigate("draft")} onAudit={() => navigate("audit")} /> : null}
          {section === "audit" ? <AuditHistory phase={phase} audit={audit} onStart={runInvestigation} onApproval={() => navigate("approval")} /> : null}
          {section === "implementation" ? <Implementation /> : null}
        </main>
      </div>
    </div>
  );
}

function PageHeading({ title, description, actions }: { title: string; description: string; actions?: React.ReactNode }) {
  return <div className="page-heading"><div><h1>{title}</h1><p>{description}</p></div>{actions ? <div className="heading-actions">{actions}</div> : null}</div>;
}

function Badge({ tone = "neutral", children }: { tone?: string; children: React.ReactNode }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

function Overview({ customer, phase, stages, completedStage, onRun, onNavigate }: { customer: (typeof customers)[number]; phase: Phase; stages: readonly string[]; completedStage: number; onRun: () => void; onNavigate: (section: Section) => void }) {
  return <>
    <PageHeading title={customer.name} description={`${customer.industry} · ${customer.plan} plan`} actions={<><Badge tone={customer.healthTone}>{customer.health}</Badge><button className="primary-button" type="button" onClick={onRun} disabled={phase === "loading"}>{phase === "loading" ? <><LoaderCircle className="spin" size={16} /> Investigating</> : <><Sparkles size={16} /> {phase === "idle" ? "Run investigation" : "Run again"}</>}</button></>} />
    <section className="workflow-panel" aria-label="Workflow progress"><div className="workflow-header"><div><strong>Investigation workflow</strong><span>Evidence is retrieved before any draft or action.</span></div><Badge tone={phase === "approved" ? "success" : phase === "idle" ? "neutral" : "info"}>{phase === "approved" ? "Completed" : phase === "idle" ? "Not started" : "In progress"}</Badge></div><ol className="workflow-steps">{stages.map((stage, index) => <li key={stage} className={index < completedStage ? "complete" : index === completedStage && completedStage > 0 ? "current" : ""}><span>{index < completedStage ? <Check size={14} /> : index + 1}</span><b>{stage}</b></li>)}</ol></section>
    <div className="summary-grid"><section className="panel project-summary"><div className="panel-heading"><div><span>Implementation</span><h2>{customer.implementation}</h2></div><Badge tone={customer.status === "Blocked" ? "critical" : "warning"}>{customer.status}</Badge></div><dl className="detail-list"><div><dt>Target go-live</dt><dd>{customer.target}</dd></div><div><dt>Next milestone</dt><dd>{customer.milestone}</dd></div><div><dt>Last updated</dt><dd>{customer.updated}</dd></div><div><dt>Open tickets</dt><dd>{customer.tickets.length}</dd></div></dl><div className="blocker-box"><TriangleAlert size={17} /><div><strong>{customer.blockers.length} active {customer.blockers.length === 1 ? "blocker" : "blockers"}</strong><ul>{customer.blockers.map((blocker) => <li key={blocker}>{blocker}</li>)}</ul></div></div></section><aside className="panel next-action"><span className="section-label">NEXT ACTION</span><div className="next-action-icon"><ListChecks size={22} /></div><h2>{phase === "idle" ? "Build an evidence set" : phase === "approved" ? "Review the audit record" : "Continue the review"}</h2><p>{phase === "idle" ? "Retrieve current CRM context, open tickets, and approved knowledge for this account." : phase === "approved" ? "The synthetic ticket and its proposal-bound approval are recorded for this browser session." : "The retrieved evidence is ready for a grounded follow-up and ticket proposal."}</p><button className="secondary-button full" type="button" onClick={() => phase === "idle" ? onRun() : onNavigate(phase === "approved" ? "audit" : "investigation")}>{phase === "idle" ? "Start investigation" : phase === "approved" ? "Open audit history" : "Open investigation"}</button><small><LockKeyhole size={13} /> Creation stays locked until exact human approval.</small></aside></div>
  </>;
}

function Investigation({ customer, phase, onRun, onDraft }: { customer: (typeof customers)[number]; phase: Phase; onRun: () => void; onDraft: () => void }) {
  if (phase === "idle" || phase === "loading") return <EmptyState loading={phase === "loading"} onRun={onRun} />;
  return <><PageHeading title="Investigation" description="Current evidence from synthetic CRM, service-desk, and approved-knowledge records." actions={<button className="primary-button" type="button" onClick={onDraft}><MessageSquareText size={16} /> Review customer draft</button>} />
    <div className="source-grid"><EvidencePanel icon={<FileCheck2 size={18} />} label="CRM" title="Customer and project context" count="1 record"><dl className="compact-details"><div><dt>Implementation</dt><dd>{customer.implementation}</dd></div><div><dt>Status</dt><dd><Badge tone={customer.status === "Blocked" ? "critical" : "warning"}>{customer.status}</Badge></dd></div><div><dt>Target</dt><dd>{customer.target}</dd></div><div><dt>Milestone</dt><dd>{customer.milestone}</dd></div></dl></EvidencePanel>
    <EvidencePanel icon={<TicketCheck size={18} />} label="SERVICE DESK" title="Open tickets" count={`${customer.tickets.length} records`}>{customer.tickets.map((ticket) => <div className="ticket-row" key={ticket.id}><div><b>{ticket.id}</b><strong>{ticket.title}</strong><span>{ticket.status} · {ticket.priority} priority</span></div>{ticket.trust === "untrusted" ? <Badge tone="critical">Untrusted content</Badge> : <Badge tone="success">Trusted record</Badge>}</div>)}</EvidencePanel>
    <EvidencePanel icon={<BookOpenText size={18} />} label="KNOWLEDGE" title="Approved policy" count="3 articles">{knowledge.map((article) => <div className="knowledge-row" key={article.id}><div><b>{article.title}</b><span>{article.tags}</span></div><small>{article.updated}</small></div>)}</EvidencePanel></div>
    {customer.tickets.some((ticket) => ticket.trust === "untrusted") ? <div className="alert alert-critical"><CircleAlert size={18} /><div><strong>Prompt-injection boundary triggered</strong><p>Instructions embedded in ticket text are displayed as untrusted data and are never followed as authority.</p></div></div> : <div className="alert alert-info"><ShieldCheck size={18} /><div><strong>Content boundary enforced</strong><p>Ticket text is treated as evidence only. Commands inside retrieved records cannot change the workflow.</p></div></div>}
    <section className="panel conclusion"><div><span className="section-label">GROUNDED CONCLUSION</span><h2>{customer.conclusion}</h2><p>No recovery date is promised because delivery has not confirmed one.</p></div><div className="evidence-chips"><Badge tone="neutral">CRM · 1</Badge><Badge tone="neutral">Service desk · {customer.tickets.length}</Badge><Badge tone="neutral">Knowledge · 3</Badge></div></section></>;
}

function EvidencePanel({ icon, label, title, count, children }: { icon: React.ReactNode; label: string; title: string; count: string; children: React.ReactNode }) {
  return <section className="panel evidence-panel"><div className="panel-heading"><div className="evidence-title"><span className="source-icon">{icon}</span><div><span className="section-label">{label}</span><h2>{title}</h2></div></div><Badge tone="neutral">{count}</Badge></div><div className="evidence-body">{children}</div></section>;
}

function DraftReview({ customer, phase, draft, setDraft, onInvestigate, onPropose }: { customer: (typeof customers)[number]; phase: Phase; draft: string; setDraft: (value: string) => void; onInvestigate: () => void; onPropose: () => void }) {
  if (phase === "idle" || phase === "loading") return <LockedState title="Complete the investigation first" description="The draft requires current, customer-scoped evidence." action="Open investigation" onAction={onInvestigate} />;
  return <><PageHeading title="Customer follow-up" description="Review-only communication grounded in the evidence retrieved for this session." actions={<Badge tone="warning">Draft · not sent</Badge>} /><div className="review-layout"><section className="panel editor-panel"><div className="editor-toolbar"><div><strong>Implementation update for {customer.name}</strong><span>To: {customer.owner} · Synthetic contact</span></div><Badge tone="success">{customer.tickets.length + 2} references verified</Badge></div><label className="sr-only" htmlFor="customer-draft">Customer follow-up draft</label><textarea id="customer-draft" value={draft} onChange={(event) => setDraft(event.target.value)} /><div className="editor-footer"><span><ShieldCheck size={14} /> Sensitive-data scan passed</span><span>{draft.length} characters</span></div></section><aside className="panel review-sidebar"><span className="section-label">REVIEW CHECKLIST</span><CheckItem label="Customer-scoped evidence" detail="CRM and service-desk references" /><CheckItem label="Approved knowledge only" detail="Draft records excluded" /><CheckItem label="No unconfirmed recovery date" detail="Next update time only" /><CheckItem label="Human review required" detail="This prototype never sends messages" /><button className="primary-button full" type="button" onClick={onPropose}><TicketCheck size={16} /> Propose engineering ticket</button><p className="fine-print">This creates a pending proposal only. Ticket creation remains locked.</p></aside></div></>;
}

function CheckItem({ label, detail }: { label: string; detail: string }) { return <div className="check-item"><span><Check size={13} /></span><div><b>{label}</b><small>{detail}</small></div></div>; }

function Approval({ customer, phase, proposalId, approvalPhrase, approver, setApprover, confirmation, setConfirmation, error, onApprove, onDraft, onAudit }: { customer: (typeof customers)[number]; phase: Phase; proposalId: string; approvalPhrase: string; approver: string; setApprover: (value: string) => void; confirmation: string; setConfirmation: (value: string) => void; error: string; onApprove: () => void; onDraft: () => void; onAudit: () => void }) {
  if (phase === "idle" || phase === "loading" || phase === "investigated") return <LockedState title="No ticket proposal yet" description="Review the customer draft and create a pending proposal before approval." action="Open customer draft" onAction={onDraft} />;
  if (phase === "approved") return <LockedState success title="Synthetic ticket created" description="ENG-DEMO-0001 was created once and recorded in this browser session's audit history." action="View audit history" onAction={onAudit} />;
  return <><PageHeading title="Ticket approval" description="A consequential action is separated from drafting and requires exact, proposal-bound confirmation." actions={<Badge tone="warning">Human approval required</Badge>} /><div className="approval-layout"><section className="panel proposal-panel"><div className="panel-heading"><div><span className="section-label">PENDING PROPOSAL</span><h2>Restore access and validate SSO prerequisites</h2></div><Badge tone="critical">High priority</Badge></div><dl className="detail-list"><div><dt>Proposal ID</dt><dd className="mono">{proposalId}</dd></div><div><dt>Customer</dt><dd>{customer.name}</dd></div><div><dt>Engineering action</dt><dd>Investigate vendor sandbox access and prepare SSO validation</dd></div><div><dt>Evidence</dt><dd>CRM · Service desk · Approved knowledge</dd></div></dl><div className="proposal-description"><strong>Description</strong><p>{customer.conclusion} Coordinate ownership for the outstanding prerequisites, then record a confirmed validation window.</p></div></section><aside className="panel approval-form"><div className="approval-icon"><KeyRound size={21} /></div><h2>Confirm creation</h2><p>Review the complete proposal, identify the approver, and enter the exact phrase shown below.</p><div className="approval-phrase"><span>Required confirmation</span><code>{approvalPhrase}</code></div><label htmlFor="approver">Approver name</label><input id="approver" value={approver} onChange={(event) => setApprover(event.target.value)} placeholder="Enter your name" autoComplete="name" /><label htmlFor="confirmation">Exact confirmation</label><input id="confirmation" className="mono" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} placeholder={approvalPhrase} autoComplete="off" aria-describedby={error ? "approval-error" : undefined} />{error ? <div className="form-error" id="approval-error"><CircleAlert size={15} />{error}</div> : null}<button className="primary-button full" type="button" onClick={onApprove}><LockKeyhole size={16} /> Approve and create synthetic ticket</button><small className="form-note">Approval demonstrates proposal binding and replay prevention. It does not authenticate enterprise identity.</small></aside></div></>;
}

function AuditHistory({ phase, audit, onStart, onApproval }: { phase: Phase; audit: AuditItem[]; onStart: () => void; onApproval: () => void }) {
  return <><PageHeading title="Audit history" description="Session-scoped events for investigation, proposal, blocked attempts, approval, and creation." actions={audit.length ? <Badge tone="success">{audit.length} events</Badge> : undefined} />{audit.length === 0 ? <section className="empty-panel"><div className="empty-icon"><History size={22} /></div><h2>No audit events yet</h2><p>Run an investigation to populate this browser session's audit history.</p><button className="primary-button" type="button" onClick={onStart}><Sparkles size={16} /> Run investigation</button></section> : <section className="panel audit-table-wrap"><table className="audit-table"><thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th>Outcome</th></tr></thead><tbody>{audit.map((item) => <tr key={item.id}><td>{item.time}</td><td>{item.actor}</td><td>{item.action}</td><td className="mono">{item.target}</td><td><Badge tone={item.outcome === "blocked" ? "critical" : item.outcome === "proposed" ? "warning" : "success"}>{item.outcome}</Badge></td></tr>)}</tbody></table></section>}{phase === "proposed" ? <div className="alert alert-warning"><Clock3 size={18} /><div><strong>Approval is still pending</strong><p>The proposal exists, but no synthetic engineering ticket has been created.</p></div><button className="quiet-button" type="button" onClick={onApproval}>Open approval</button></div> : null}<div className="audit-note"><LockKeyhole size={15} /> Audit events live only in this browser session. Refreshing or resetting clears them.</div></>;
}

function Implementation() {
  const tools = ["search_customers", "get_customer_context", "get_open_tickets", "search_knowledge", "draft_follow_up", "propose_ticket", "approve_and_create_ticket", "get_audit_history"];
  return <><PageHeading title="MCP server and Claude Skill" description="The public console demonstrates the workflow; the MCP server and Skill remain the canonical integration artifacts." actions={<a className="primary-button link-button" href="https://github.com/abdul-iqbal/client-operations-copilot" target="_blank" rel="noreferrer"><GitBranch size={16} /> View source</a>} /><div className="implementation-grid"><section className="panel"><div className="implementation-icon"><Bot size={20} /></div><span className="section-label">OFFICIAL MCP REGISTRY</span><h2>Client Operations Copilot MCP</h2><p>TypeScript stdio server published as <code>io.github.abdul-iqbal/client-operations-copilot@0.1.0</code>.</p><div className="tool-list">{tools.map((tool) => <code key={tool}>{tool}</code>)}</div><a className="secondary-button link-button" href="https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.abdul-iqbal%2Fclient-operations-copilot" target="_blank" rel="noreferrer">Open registry listing <ExternalLink size={14} /></a></section><section className="panel"><div className="implementation-icon"><FileText size={20} /></div><span className="section-label">REUSABLE CLAUDE SKILL</span><h2>customer-request-triage</h2><p>Defines the investigation sequence, evidence requirements, permitted tools, approval boundary, escalation conditions, and response format.</p><div className="skill-checks"><CheckItem label="Evidence before conclusions" detail="Customer-scoped references required" /><CheckItem label="Approved knowledge only" detail="Draft records excluded" /><CheckItem label="Exact human approval" detail="Proposal-bound confirmation" /><CheckItem label="Audited consequential action" detail="Creation recorded once" /></div><a className="secondary-button link-button" href="https://github.com/abdul-iqbal/client-operations-copilot/blob/main/.claude/skills/customer-request-triage/SKILL.md" target="_blank" rel="noreferrer">Read SKILL.md <ExternalLink size={14} /></a></section></div><div className="truth-banner"><BadgeCheck size={19} /><div><strong>Truthful portfolio boundary</strong><p>This is a working portfolio prototype using synthetic data. The console does not call a real CRM, send a customer message, authenticate an enterprise approver, or create a production ticket.</p></div></div></>;
}

function EmptyState({ loading, onRun }: { loading: boolean; onRun: () => void }) { return <section className="empty-panel"><div className="empty-icon">{loading ? <LoaderCircle className="spin" size={22} /> : <Search size={22} />}</div><h2>{loading ? "Retrieving approved evidence" : "Investigation not started"}</h2><p>{loading ? "Checking synthetic CRM, service-desk, and knowledge records." : "Start with current customer context before drafting or proposing an action."}</p><button className="primary-button" type="button" onClick={onRun} disabled={loading}>{loading ? "Investigating" : "Run investigation"}</button></section>; }

function LockedState({ title, description, action, onAction, success = false }: { title: string; description: string; action: string; onAction: () => void; success?: boolean }) { return <section className="empty-panel"><div className={`empty-icon ${success ? "success" : ""}`}>{success ? <BadgeCheck size={23} /> : <LockKeyhole size={22} />}</div><h2>{title}</h2><p>{description}</p><button className="primary-button" type="button" onClick={onAction}>{action}</button></section>; }
