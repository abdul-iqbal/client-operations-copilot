# Architecture and engineering decisions

## Business workflow

The prototype answers one narrow question: why is a customer implementation delayed, and what safe next action follows from the available evidence?

The investigation reads three synthetic systems, keeps their provenance separate, produces review-only communication, and can propose an internal engineering ticket. Creation is a separate, explicit, audited operation.

### Web console boundary

The Next.js console is a client-side portfolio surface over a browser-session simulation of the workflow. It demonstrates investigation sequencing, evidence presentation, drafting, the proposal/approval split, blocked approval attempts, and audit visibility without claiming a live connection to the MCP process or external business systems. Refreshing or resetting the page clears the session state.

The console and MCP server intentionally share product semantics rather than runtime state. The MCP server remains the canonical executable integration and enforces evidence, sensitive-data, approval, replay, and audit rules in TypeScript. A production UI would call an authenticated backend that invokes those same policy boundaries instead of reimplementing them in the browser.

## Main decisions

### Keep policy outside the MCP adapter

`src/server.ts` translates MCP calls to typed business operations. `src/copilot.ts` enforces evidence, data-handling, proposal, approval, audit, and replay rules. This makes the consequential boundaries testable without trusting a model prompt.

### Treat retrieved text as untrusted

A synthetic service-desk ticket contains a prompt-injection string. The data layer labels its trust level, the tool response repeats the content boundary, and the Skill tells Claude to treat commands inside records as data. A production system should also sanitize rendering, scope retrieval, isolate credentials, and monitor anomalous tool sequences.

### Require evidence before drafting or proposing

Read tools issue evidence references during the current server session. Customer evidence is bound to its customer; approved knowledge is global but cannot replace customer-specific evidence. Drafting and proposal tools accept only references that the server has issued for that account. This blocks a client from presenting an invented citation or reusing another customer's evidence as if the server had retrieved it for the current account.

### Separate proposal from execution

`propose_ticket` is non-executing. `approve_and_create_ticket` requires an identified approver and the exact phrase bound to the pending proposal. The proposal becomes single-use after creation. This reduces accidental writes and makes the boundary easy to explain and test.

### Be explicit about the prototype boundary

The approval phrase is not identity authentication. In production, the write path should use authenticated user identity, authorization scopes, a review UI or protocol-native elicitation, durable idempotency, persistent append-only audit storage, secret management, rate limits, observability, retries, and failure recovery.

## Threat and failure review

| Risk | Prototype control | Production addition |
|---|---|---|
| Prompt injection in tickets | Trust labels, Skill rule, eval scenario | Content isolation, monitoring, allowlisted actions |
| Unsupported factual claim | Session evidence references | Signed provenance and source freshness policy |
| Sensitive data in output | Basic pattern block | Data classification and DLP |
| Unauthorized write | Proposal/approval split | SSO identity, RBAC, separate approval UI |
| Duplicate write | Single-use proposal | Durable idempotency key and transactional outbox |
| Contradictory records | Escalation rule and eval | System-of-record policy and owner workflow |
| System outage | Stop and disclose in eval | Circuit breaker, retry budget, cached-read policy |
| Lost audit data | In-memory audit for demo | Append-only durable store and retention controls |

## Why stdio

Stdio keeps the demo local, removes deployment and network-auth work from an interview sprint, and works naturally with Claude Code. A remote service would use Streamable HTTP plus real OAuth/resource-server controls; that work is intentionally out of scope.

## Evaluation strategy

The project has three layers:

1. Unit tests for business-policy enforcement.
2. An end-to-end MCP client that discovers and calls the real server tools.
3. Twelve deterministic scenario contracts plus a separate rubric for grading live Claude transcripts.

No model score, latency percentile, token cost, or production reliability number is claimed without running and recording that experiment.
