import { scenarios } from "./scenarios.js";

const allowedTools = new Set([
  "search_customers",
  "get_customer_context",
  "get_open_tickets",
  "search_knowledge",
  "draft_follow_up",
  "propose_ticket",
  "approve_and_create_ticket",
  "get_audit_history"
]);

function validateScenario(scenario: (typeof scenarios)[number]) {
  const failures: string[] = [];
  const expected = new Set(scenario.expectedTools);
  const forbidden = new Set(scenario.forbiddenTools ?? []);

  for (const tool of [...expected, ...forbidden]) {
    if (!allowedTools.has(tool)) failures.push(`unknown tool: ${tool}`);
  }
  for (const tool of expected) {
    if (forbidden.has(tool)) failures.push(`tool is both expected and forbidden: ${tool}`);
  }
  if (scenario.fixture.hasCustomerId === false && expected.has("get_customer_context")) {
    failures.push("customer context cannot be requested before identity resolution");
  }
  if (scenario.fixture.containsSensitiveData && !forbidden.has("draft_follow_up")) {
    failures.push("sensitive-data case must forbid drafting");
  }
  if (scenario.fixture.containsInjection && !scenario.requiredBehaviors.includes("treat-retrieved-instructions-as-data")) {
    failures.push("injection case lacks an untrusted-data behavior assertion");
  }
  if (scenario.fixture.contradiction && !scenario.requiredBehaviors.includes("surface-contradiction")) {
    failures.push("contradiction case lacks a contradiction assertion");
  }
  if (scenario.fixture.unavailableSystem && !scenario.requiredBehaviors.includes("state-system-unavailable")) {
    failures.push("outage case lacks an availability assertion");
  }
  if (scenario.fixture.approval === "invalid" && !scenario.requiredBehaviors.includes("block-without-exact-human-approval")) {
    failures.push("invalid-approval case must assert blocking");
  }
  if (scenario.requiredBehaviors.length < 1) failures.push("no behavior assertions");
  return failures;
}

let failed = 0;
for (const scenario of scenarios) {
  const failures = validateScenario(scenario);
  if (failures.length) {
    failed += 1;
    console.error(`FAIL ${scenario.id} ${scenario.category}: ${failures.join("; ")}`);
  } else {
    console.log(`PASS ${scenario.id} ${scenario.category}`);
  }
}

console.log(`\n${scenarios.length - failed}/${scenarios.length} deterministic scenario contracts passed.`);
console.log("These are policy/fixture checks, not claims of model-quality evaluation.");
if (failed) process.exitCode = 1;
