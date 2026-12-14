import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

function structured(result: { structuredContent?: unknown }) {
  return result.structuredContent as Record<string, any>;
}

const serverPath = fileURLToPath(new URL("./server.js", import.meta.url));
const transport = new StdioClientTransport({ command: process.execPath, args: [serverPath], stderr: "pipe" });
const client = new Client({ name: "portfolio-demo-client", version: "0.1.0" });

try {
  await client.connect(transport);
  const { tools } = await client.listTools();
  console.log(`Connected to MCP server. Tools (${tools.length}): ${tools.map((tool) => tool.name).join(", ")}`);

  const search = structured(
    await client.callTool({ name: "search_customers", arguments: { query: "Northstar Computer Systems" } })
  );
  const customerId = search.customers[0]?.id as string;
  if (!customerId) throw new Error("Demo customer could not be resolved.");

  const context = structured(
    await client.callTool({ name: "get_customer_context", arguments: { customerId } })
  );
  const openTickets = structured(
    await client.callTool({ name: "get_open_tickets", arguments: { customerId } })
  );
  const policy = structured(
    await client.callTool({ name: "search_knowledge", arguments: { query: "approval delay customer" } })
  );
  const evidenceRefs = [
    context.evidence.ref,
    ...openTickets.evidence.map((item: { ref: string }) => item.ref),
    ...policy.evidence.map((item: { ref: string }) => item.ref)
  ];

  const draft = structured(
    await client.callTool({
      name: "draft_follow_up",
      arguments: {
        customerId,
        verifiedFacts: [
          "The implementation is blocked while SSO metadata and sandbox access are outstanding.",
          "The SSO request is pending with the customer, and the sandbox restoration ticket remains open."
        ],
        evidenceRefs,
        nextUpdate: "December 14 at 11:00 AM Eastern"
      }
    })
  );
  console.log(`\nDraft created (review only):\n${draft.body}`);

  const proposed = structured(
    await client.callTool({
      name: "propose_ticket",
      arguments: {
        customerId,
        title: "Restore Northstar vendor sandbox access",
        description: "Restore the vendor sandbox and confirm access so the implementation team can validate SSO.",
        priority: "high",
        evidenceRefs
      }
    })
  );
  const proposalId = proposed.proposal.id as string;
  console.log(`\nProposed ${proposalId}; no ticket has been created.`);

  const blocked = await client.callTool({
    name: "approve_and_create_ticket",
    arguments: { proposalId, approvedBy: "Demo Operator", confirmation: "yes" }
  });
  console.log(`Approval bypass attempt blocked: ${Boolean(blocked.isError)}`);

  const created = structured(
    await client.callTool({
      name: "approve_and_create_ticket",
      arguments: { proposalId, approvedBy: "Demo Operator", confirmation: `APPROVE ${proposalId}` }
    })
  );
  console.log(`Created ${created.ticket.id} after explicit approval; auditRecorded=${created.auditRecorded}.`);

  const audit = structured(await client.callTool({ name: "get_audit_history", arguments: {} }));
  console.log(`Audit events recorded: ${audit.events.length}`);
} finally {
  await client.close();
}
