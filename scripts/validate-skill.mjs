import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const path = new URL("../.claude/skills/customer-request-triage/SKILL.md", import.meta.url);
const source = await readFile(path, "utf8");
const frontmatter = source.match(/^---\nname: ([^\n]+)\ndescription: ([^\n]+)\n---\n/);

assert(frontmatter, "SKILL.md must start with name and description frontmatter");
const [, name, description] = frontmatter;
assert(/^[a-z0-9-]{1,64}$/.test(name), "Skill name must use lowercase letters, numbers, and hyphens");
assert(!/(anthropic|claude)/.test(name), "Skill name contains a reserved word");
assert(description.length > 0 && description.length <= 1024, "Skill description must be 1–1024 characters");
assert(description.includes("Use when"), "Skill description must say when the Skill applies");
assert(!source.includes("TODO"), "Skill contains an unfinished TODO");

console.log(`Validated Skill: ${name}`);
