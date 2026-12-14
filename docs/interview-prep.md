# Applied AI Engineer interview prep

Keep each first answer to about 60–90 seconds. Offer the demo or deeper architecture only after the interviewer signals interest.

## 1. Walk me through an MCP server you built

> I built a local portfolio prototype called Client Operations Copilot using TypeScript and the MCP v2 SDK. It uses synthetic CRM, service-desk, and approved-knowledge data to investigate why an implementation is delayed. Claude can resolve the customer, retrieve project context and open tickets, search approved policy, draft a grounded follow-up, and propose an engineering ticket.
>
> The main design choice was separating read, draft, proposal, and execution boundaries. Read tools return session-scoped evidence references. Drafting and proposal tools reject unknown references, so the model cannot present an invented citation as retrieved evidence. Ticket creation is a separate tool that requires an identified human and the exact approval phrase bound to the pending proposal; it blocks replay and writes audit events.
>
> I also included an injected instruction inside a synthetic ticket to prove that retrieved text is treated as data, not authority. The project has unit tests, an end-to-end MCP client demo, a reusable triage Skill, and 12 policy-focused eval scenarios. I describe it as a working synthetic-data prototype, not a production client system. For production I would add authenticated identity, RBAC, durable idempotency and audit storage, Streamable HTTP authorization, observability, and a real approval UI or protocol-native elicitation.

If asked what Claude can do, answer with the exact sequence: retrieve customer context, retrieve tickets, search approved knowledge, explain with evidence, draft a follow-up, propose a ticket, stop for human approval, create once, and show the audit record.

## 2. How do you use Claude Code day to day? Have you built Skills?

> I use Claude Code as an engineering collaborator across repository discovery, implementation, tests, documentation, and review. I start by giving it the project’s source-of-truth instructions and evidence boundaries, then I keep work on a focused branch, ask it to inspect before editing, and require relevant tests and a diff review. I treat generated code like any other contribution: the human still owns architecture, security, business intent, and release decisions.
>
> For repeatable work, I use project Skills instead of re-explaining the workflow in every conversation. In this prototype I built a `customer-request-triage` Skill. It defines the investigation sequence, which MCP tools are permitted at each stage, evidence requirements, prompt-injection handling, sensitive-data rules, escalation conditions, and the exact approval boundary. It also standardizes the response format so findings, evidence, gaps, next actions, drafts, proposals, and audit results stay separate.
>
> The practical value is consistency: the Skill guides model behavior, while the server still enforces consequential rules in code. I do not rely on the Skill alone for authorization.

Evidence you can point to: `.claude/skills/customer-request-triage/SKILL.md`, `CLAUDE.md`, tests, and the demo client.

## 3. Tell me about a client project where you had to learn their stack quickly and ship

Use the GCC Marketing platform as the evidence-backed example, but do not claim that WordPress/PHP was new to you or that private artifacts are public.

> One strong example is the GCC Marketing enterprise web platform. I had to understand a large WordPress, PHP, JavaScript, and MySQL content and conversion system quickly enough to make safe changes across shared templates, lead workflows, calculators, technical SEO, responsive behavior, and deployment coordination. The project-reported scale was more than 2,350 pages delivered in roughly two months.
>
> I approached it by mapping the system before changing it: reusable templates and content structures, conversion paths, metadata and schema behavior, redirects and sitemaps, responsive patterns, and the blast radius of shared code. Then I worked in representative slices rather than checking only the homepage—service, industry, article, and landing templates; form and calculator boundaries; mobile behavior; SEO output; and post-release verification.
>
> I used AI-assisted development with Codex to accelerate implementation and review, but I kept production decisions and validation human-controlled. The result I can defend publicly is the live platform plus a sanitized architecture and delivery case study. I keep the production source, credentials, customer data, and runbooks private.

If “learn their stack” means a technology you had never used before, do not force this story. Say: “The fast-learning challenge here was the client’s system and operating constraints, not WordPress itself.” Then describe your repeatable method: inventory, trace one critical workflow end to end, reproduce locally/staging, make a narrow change, validate representative paths, ship with rollback, and verify after release.

## Five-minute demo script

1. Run `npm run demo`.
2. Point out that the client discovers eight MCP tools rather than calling internal functions directly.
3. Show evidence gathered from CRM, tickets, and approved knowledge.
4. Show the review-only draft and proposal ID.
5. Emphasize that `yes` is blocked.
6. Show the exact proposal-bound approval, one synthetic created ticket, and audit count.
7. Close with limitations and the production hardening plan.

## Likely follow-ups

**Why MCP instead of direct function calling?**

It gives the host a discoverable, typed, reusable boundary between Claude and business capabilities. The workflow core remains independent of the protocol.

**Is the approval secure?**

It demonstrates state transition, proposal binding, exact confirmation, auditing, and replay prevention. It does not authenticate human identity; production needs SSO/RBAC and approval outside the model process.

**How do you evaluate it?**

Unit tests verify enforced policy, the MCP demo verifies transport and tool discovery, and 12 scenario contracts cover model-behavior risks. Live Claude transcripts should be graded repeatedly with the included rubric. I have not claimed a model pass rate without running that experiment.

**What would you build next?**

Authenticated approval/elicitation, durable storage and idempotency, real adapters behind interfaces, outage behavior, structured observability, and repeated model evals in CI.

## Final rehearsal checklist

- Say “working portfolio prototype with synthetic data” early.
- Name the eight tools without reading them mechanically.
- Explain one enforceable control in code and one behavioral control in the Skill.
- Admit the approval identity limitation before the interviewer finds it.
- Keep the GCC figures labeled as project-reported context.
- End every story with the engineering decision and what you learned, not a tool list.
