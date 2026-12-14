import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const SRC_DIR = join(ROOT, "src");
const IGNORED_FILES = new Set([
  "src/components/primitives/PlaceholderImage.tsx",
  "src/components/primitives/DraftNotice.tsx",
]);

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      files.push(...walk(full));
    } else if (/\.(ts|tsx|mdx?)$/.test(entry)) {
      files.push(full);
    }
  }
  return files;
}

const findings = [];
for (const file of walk(SRC_DIR)) {
  const rel = relative(ROOT, file).replace(/\\/g, "/");
  if (IGNORED_FILES.has(rel) || rel.startsWith("src/app/dev/")) continue;

  const text = readFileSync(file, "utf8");
  if (text.includes("<PlaceholderImage")) {
    findings.push(`${rel}: contains <PlaceholderImage />`);
  }
  if (text.includes("DRAFT: needs VVA approval")) {
    findings.push(`${rel}: contains unapproved DRAFT marker`);
  }
}

if (findings.length > 0) {
  console.error("Release gate failed. Unresolved placeholders or draft copy found:");
  for (const item of findings) console.error(`  - ${item}`);
  process.exit(1);
}

console.log("Release gate passed: zero PlaceholderImage or DRAFT markers found.");
