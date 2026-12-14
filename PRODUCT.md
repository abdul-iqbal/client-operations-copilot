# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated from the approved implementation direction: Next.js and TypeScript, deployed on Vercel, while preserving the existing TypeScript MCP server and npm package.

## Users

- Primary: an interviewer, recruiter, or technical evaluator reviewing Abdul Iqbal's applied-AI and forward-deployed engineering work.
- Secondary: an operations lead evaluating how an AI-assisted workflow can investigate a delayed customer implementation while keeping consequential actions under human control.

## Product Purpose

Client Operations Copilot makes a synthetic customer-operations investigation visible and reviewable. A user selects a fictional customer, inspects CRM and service-desk context, reviews approved knowledge and evidence, edits a customer follow-up draft, proposes an engineering ticket, provides exact human approval, and sees the resulting synthetic audit events.

Success means a reviewer can understand the MCP workflow, evidence boundaries, approval gate, and audit behavior without installing the server, while the existing MCP implementation remains the canonical integration artifact.

## Positioning

This is an evidence-first review console for a controlled MCP workflow—not a generic chatbot. It exposes what was retrieved, what remains untrusted, what is only a draft, and exactly where human approval is required.

## Operating Context

- Fictional CRM, service-desk, and approved-knowledge records.
- A delayed implementation investigation with contradictory or untrusted content visible as risk signals.
- Review-only customer communication.
- Proposal-bound human approval before synthetic ticket creation.
- Session-scoped audit history and evidence provenance.
- Public portfolio evaluation on desktop and mobile.

## Capabilities and Constraints

- Preserve all eight existing MCP tools and the `customer-request-triage` Skill.
- Reuse the existing synthetic records and policy semantics.
- The public web console is a demonstration adapter; it does not connect to a real CRM, send customer communication, or create a real engineering ticket.
- Approval identity is not authenticated enterprise identity.
- Web demo state may be session-scoped and must not be presented as durable production storage.
- The existing npm package and official MCP Registry entry remain the canonical MCP distribution.
- No customer, production, security-certification, performance, or model-quality claims may be invented.

## Brand Commitments

- Product name: Client Operations Copilot.
- Creator: Abdul Iqbal.
- Public title when needed: Forward Deployed Engineer | Applied AI Engineer | AI Solutions Engineer | Founder, AI with Abdul.
- Public website: AIwithAbdul.com.
- Preserve the AI with Abdul dark navy visual foundation with restrained orange-to-gold and teal-to-cyan accents.
- For this console, the user supplied the Vercel dashboard as the binding interface reference: light neutral canvas, crisp gray borders, black and gray typography, a compact navigation rail, standard controls, generous whitespace, and minimal decoration. Product-specific status colors remain semantic and restrained.
- Voice: precise, calm, evidence-first, and candid about limitations.

## Evidence on Hand

- Working TypeScript MCP server with eight tools in `src/server.ts`.
- Business-policy core and synthetic fixtures in `src/copilot.ts` and `src/data.ts`.
- Nine policy tests and twelve deterministic evaluation contracts.
- Reusable Skill in `.claude/skills/customer-request-triage/SKILL.md`.
- Published npm package, official MCP Registry record, protected GitHub CI, and release artifact.
- No real customer data, production integration, authenticated approval system, model benchmark, or production reliability evidence exists for this prototype.

## Product Principles

1. Show evidence before conclusions.
2. Separate investigation, drafting, proposal, approval, and execution states.
3. Make untrusted content and missing information visible.
4. Keep consequential actions explicit, proposal-bound, and auditable.
5. Demonstrate capability without overstating production readiness.

## Accessibility & Inclusion

The console must support keyboard navigation, visible focus, semantic status messaging, reduced motion, responsive layouts, sufficient color contrast, and readable dense information at desktop and mobile sizes.
