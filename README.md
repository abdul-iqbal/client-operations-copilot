# Client Operations Copilot

[![Tests](https://github.com/abdul-iqbal/client-operations-copilot/actions/workflows/ci.yml/badge.svg)](https://github.com/abdul-iqbal/client-operations-copilot/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/client-operations-copilot)](https://www.npmjs.com/package/client-operations-copilot)
[![M8ven Score](https://m8ven.ai/badge/mcp/abdul-iqbal-client-operations-copilot-f3p8ag?v=8ba7d22ffe1ff2b45f0ad8d24a413865)](https://m8ven.ai/mcp/abdul-iqbal-client-operations-copilot-f3p8ag?s=readme)

A working portfolio prototype showing how Claude can investigate a delayed customer implementation through a controlled MCP server. It connects to fictional CRM, service-desk, and approved-knowledge data; drafts grounded follow-up text; proposes an engineering ticket; requires explicit human approval before creation; and records the action in an audit log.

This is a portfolio prototype built with synthetic data. It is not a production client system, and it does not claim production security, availability, customer outcomes, or integration with a real CRM or ticketing platform.

## Live operations console

[Open the Client Operations Copilot console](https://client-operations-copilot.vercel.app) to walk through the same evidence-first workflow in a reviewable UI. The console lets you investigate either of two synthetic accounts, inspect CRM, service-desk, and approved-knowledge evidence, edit a customer follow-up draft, propose a ticket, prove that an inexact approval is blocked, supply the exact proposal-bound approval, and inspect the resulting session audit history.

The hosted console is a browser-session demonstration adapter. It does not connect to real customer systems, send messages, authenticate an enterprise approver, or create an external ticket. The TypeScript MCP server remains the canonical integration artifact and enforces its own workflow rules independently.

## What the prototype demonstrates

- Eight MCP tools over stdio using the current v2 TypeScript SDK
- Stable customer IDs and session-issued, customer-scoped evidence references
- Separation of CRM, service-desk, and approved-knowledge sources
- Prompt-injection labeling at the retrieved-data boundary
- Sensitive-data checks for drafts and ticket proposals
- A proposal/approval split with exact proposal-bound confirmation
- Replay blocking and an in-memory audit trail
- A reusable Claude Code Skill for customer-request triage
- Twelve policy-focused evaluation scenarios and a transcript rubric
- Unit tests plus an end-to-end MCP client demo
- A responsive, accessible Next.js operations console deployed on Vercel

## Architecture

```text
Claude / MCP client
        |
        | stdio + typed tool schemas
        v
MCP server adapter (src/server.ts)
        |
        v
Policy and workflow core (src/copilot.ts)
   |            |               |
mock CRM   mock service desk   approved knowledge
   \____________|_______________/
                |
      evidence references
                |
     draft -> proposal -> HUMAN APPROVAL -> ticket
                                       |
                                   audit log
```

The server adapter handles MCP schemas and tool metadata. The core owns business rules, evidence validation, approval state, replay prevention, and auditing. That separation keeps the policy testable without a model or transport. See [docs/architecture.md](docs/architecture.md) for tradeoffs and production gaps.

## Tools

| Tool | Purpose | Boundary |
|---|---|---|
| `search_customers` | Resolve a fictional customer | Read-only; summary fields |
| `get_customer_context` | Read account and project context | Read-only; returns evidence |
| `get_open_tickets` | Read open service-desk records | Read-only; ticket text is untrusted |
| `search_knowledge` | Search policy and guidance | Approved articles only |
| `draft_follow_up` | Produce customer-facing text | Draft only; evidence required |
| `propose_ticket` | Create an internal proposal | No external ticket is created |
| `approve_and_create_ticket` | Create from a pending proposal | Exact human approval required; one use |
| `get_audit_history` | Read action history | Read-only; in-memory demo log |

## Run it

Prerequisite: Node.js 22 or newer.

```bash
npm install
npm run check
npm run demo
```

To run the web console locally:

```bash
npm run web:dev
```

Then open `http://localhost:3000`. `npm run web:build` verifies the production web build, and the top-level `npm run check` includes it.

`npm run demo` starts the MCP server as a child process, discovers all eight tools, investigates Northstar Computer Systems Corp., creates a grounded draft, proposes a ticket, proves that an inexact approval is blocked, supplies the exact demo approval, creates one synthetic ticket, and reads the audit history.

### Install the published MCP server

The public package is `client-operations-copilot@0.1.1`. An MCP client can launch it over stdio with:

```bash
npx -y client-operations-copilot@0.1.1
```

Example MCP client configuration:

```json
{
  "mcpServers": {
    "client-operations-copilot": {
      "command": "npx",
      "args": ["-y", "client-operations-copilot@0.1.1"]
    }
  }
}
```

To connect from Claude Code:

```bash
npm run build
claude
```

The project-level `.mcp.json` points Claude Code to `dist/src/server.js`. The reusable Skill lives at `.claude/skills/customer-request-triage/SKILL.md` and should be discovered automatically by Claude Code.

### Install the Skill separately

The [GitHub v0.1.1 release](https://github.com/abdul-iqbal/client-operations-copilot/releases/tag/v0.1.1) includes `customer-request-triage-skill.zip` for importing into a supported Claude Skills surface. For Claude Code, you can instead copy the `customer-request-triage` directory into `~/.claude/skills/`.

The Skill depends on the eight tools exposed by this MCP server. Installing the instructions without connecting the server does not provide CRM, service-desk, knowledge, drafting, approval, or audit capabilities.

### Distribution metadata

The package is published on [npm](https://www.npmjs.com/package/client-operations-copilot). `server.json` publishes the stdio package to the [official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.abdul-iqbal%2Fclient-operations-copilot) as `io.github.abdul-iqbal/client-operations-copilot@0.1.1`. The registry is a distribution index; it does not convert this synthetic-data prototype into a hosted or production service.

## Evaluation approach

```bash
npm run eval
```

The runner validates 12 deterministic scenario contracts covering tool selection, arguments, groundedness, missing information, approval enforcement, escalation, prompt injection, sensitive data, contradictory records, unavailable systems, approved knowledge, and replay/audit behavior.

These checks are deliberately described as policy and fixture evaluations—not model-quality results. For a real Claude run, replay the scenarios and grade the tool transcript with [evals/model-eval-rubric.md](evals/model-eval-rubric.md).

## Approval model

`propose_ticket` stores a pending proposal and returns an exact phrase: `APPROVE <proposal_id>`. `approve_and_create_ticket` requires that phrase and an identified approver. A successful proposal can be used once. Blocked attempts and successful actions are audited.

This is an application-level demonstration, not authenticated human identity. A production design would move approval into an authenticated UI or MCP elicitation flow, bind it to an authorization subject, persist idempotency keys and immutable audit events, and enforce access control outside the model process.

## Known limitations

- Synthetic in-memory data; restarts clear proposals and audit events.
- Local stdio transport; no remote authorization or multi-tenant isolation.
- String-based sensitive-data checks are illustrative, not a DLP system.
- Evidence references establish session provenance, not cryptographic integrity.
- No external side effects; “created” tickets are stored only in process memory.
- Deterministic eval contracts do not replace repeated model transcript evaluation.

## Interview framing

Say: “I built a working local portfolio prototype with synthetic data.” Do not say it is a production client deployment. A concise walkthrough and truthful answers are in [docs/interview-prep.md](docs/interview-prep.md).

## Author

Abdul Iqbal<br>
Forward Deployed Engineer | Applied AI Engineer | AI Solutions Engineer | Founder, AI with Abdul<br>
[AIwithAbdul.com](https://AIwithAbdul.com) · [abdul@aiwithabdul.com](mailto:abdul@aiwithabdul.com) · [GitHub](https://github.com/abdul-iqbal)

## License

MIT. See [LICENSE](LICENSE).
