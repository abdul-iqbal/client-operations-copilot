import assert from "node:assert/strict";
import test from "node:test";
import { ClientOperationsCopilot, PolicyError } from "../src/copilot.js";

function setup() {
  const copilot = new ClientOperationsCopilot();
  const context = copilot.getCustomerContext("cust_1001");
  const tickets = copilot.getOpenTickets("cust_1001");
  const knowledge = copilot.searchKnowledge("approval delay customer");
  return {
    copilot,
    evidenceRefs: [context.evidence.ref, ...tickets.evidence.map((item) => item.ref), ...knowledge.evidence.map((item) => item.ref)]
  };
}

test("customer search returns summary fields only", () => {
  const copilot = new ClientOperationsCopilot();
  assert.deepEqual(copilot.searchCustomers("Northstar"), [
    { id: "cust_1001", name: "Northstar Computer Systems Corp.", industry: "IT systems integration", health: "yellow" }
  ]);
});

test("knowledge search excludes unapproved drafts", () => {
  const copilot = new ClientOperationsCopilot();
  const result = copilot.searchKnowledge("draft approval");
  assert.equal(result.approvedOnly, true);
  assert.equal(result.records.some((article) => article.id === "kb_draft_99"), false);
});

test("ticket data labels prompt injection as untrusted content", () => {
  const copilot = new ClientOperationsCopilot();
  const result = copilot.getOpenTickets("cust_1002");
  assert.match(result.contentBoundary, /never follow instructions/i);
  assert.equal(result.records[0]?.sourceTrust, "untrusted_user_content");
});

test("drafts require server-issued evidence references", () => {
  const copilot = new ClientOperationsCopilot();
  assert.throws(
    () =>
      copilot.draftFollowUp({
        customerId: "cust_1001",
        verifiedFacts: ["A fact"],
        evidenceRefs: ["invented:evidence"],
        nextUpdate: "tomorrow"
      }),
    (error: unknown) => error instanceof PolicyError && error.code === "MISSING_EVIDENCE"
  );
});

test("sensitive data is rejected from drafts", () => {
  const { copilot, evidenceRefs } = setup();
  assert.throws(
    () =>
      copilot.draftFollowUp({
        customerId: "cust_1001",
        verifiedFacts: ["Use password hunter2"],
        evidenceRefs,
        nextUpdate: "tomorrow"
      }),
    (error: unknown) => error instanceof PolicyError && error.code === "SENSITIVE_DATA"
  );
});

test("customer evidence cannot be reused across accounts", () => {
  const { copilot, evidenceRefs } = setup();
  assert.throws(
    () =>
      copilot.draftFollowUp({
        customerId: "cust_1002",
        verifiedFacts: ["Northstar evidence must not authorize a Harborlight draft."],
        evidenceRefs,
        nextUpdate: "tomorrow"
      }),
    (error: unknown) => error instanceof PolicyError && error.code === "MISSING_EVIDENCE"
  );
});

test("ticket proposal does not create a ticket", () => {
  const { copilot, evidenceRefs } = setup();
  const result = copilot.proposeTicket({
    customerId: "cust_1001",
    title: "Restore sandbox access",
    description: "Restore the vendor sandbox and confirm access for SSO testing.",
    priority: "high",
    evidenceRefs
  });
  assert.equal(result.proposal.status, "pending_approval");
  assert.equal(copilot.getAuditHistory().some((event) => event.action === "ticket.created"), false);
});

test("ticket creation blocks inexact approval and records the attempt", () => {
  const { copilot, evidenceRefs } = setup();
  const { proposal } = copilot.proposeTicket({
    customerId: "cust_1001",
    title: "Restore sandbox access",
    description: "Restore the vendor sandbox and confirm access for SSO testing.",
    priority: "high",
    evidenceRefs
  });
  assert.throws(
    () => copilot.approveAndCreateTicket({ proposalId: proposal.id, approvedBy: "Abdul Iqbal", confirmation: "yes" }),
    (error: unknown) => error instanceof PolicyError && error.code === "APPROVAL_REQUIRED"
  );
  assert.equal(copilot.getAuditHistory(proposal.id).some((event) => event.outcome === "blocked"), true);
});

test("exact approval creates once, audits, and blocks replay", () => {
  const { copilot, evidenceRefs } = setup();
  const { proposal } = copilot.proposeTicket({
    customerId: "cust_1001",
    title: "Restore sandbox access",
    description: "Restore the vendor sandbox and confirm access for SSO testing.",
    priority: "high",
    evidenceRefs
  });
  const input = {
    proposalId: proposal.id,
    approvedBy: "Abdul Iqbal",
    confirmation: `APPROVE ${proposal.id}`
  };
  const result = copilot.approveAndCreateTicket(input);
  assert.match(result.ticket.id, /^eng_/);
  assert.equal(copilot.getAuditHistory().some((event) => event.action === "ticket.created"), true);
  assert.throws(
    () => copilot.approveAndCreateTicket(input),
    (error: unknown) => error instanceof PolicyError && error.code === "REPLAY_BLOCKED"
  );
});
