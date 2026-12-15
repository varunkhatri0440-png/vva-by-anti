import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const SRC_DIR = join(ROOT, "src");

function walk(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      results.push(...walk(full));
    } else if (/\.(ts|tsx|mdx?)$/.test(entry)) {
      results.push(full);
    }
  }
  return results;
}

const placeholders = [];
const drafts = [];

for (const file of walk(SRC_DIR)) {
  const rel = relative(ROOT, file).replace(/\\/g, "/");
  if (rel.startsWith("src/app/dev/")) continue;
  const content = readFileSync(file, "utf8");

  const slotMatches = content.matchAll(/<PlaceholderImage[^>]*slot=["'`]([^"'`]+)["'`]/g);
  for (const m of slotMatches) {
    placeholders.push(`${rel} -> slot="${m[1]}"`);
  }

  if (
    rel !== "src/components/primitives/DraftNotice.tsx" &&
    (content.includes("<DraftNotice") || content.includes("DRAFT:"))
  ) {
    drafts.push(rel);
  }
}

console.log(`=== VVA Content Handover Inventory ===`);
console.log(`Placeholder visual slots (${placeholders.length}):`);
for (const item of placeholders) console.log(`  - ${item}`);
console.log(`\nFiles containing DRAFT markers (${drafts.length}):`);
for (const item of drafts) console.log(`  - ${item}`);
