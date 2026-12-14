import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const MAX_GZIP_BYTES = 200 * 1024;
const ROOT = process.cwd();
const NEXT_DIR = join(ROOT, ".next");

if (!existsSync(NEXT_DIR)) {
  console.error("No .next build directory found. Run `pnpm build` first.");
  process.exit(1);
}

function gzipSize(filePath) {
  return gzipSync(readFileSync(filePath)).byteLength;
}

function collectJsFiles(dir) {
  if (!existsSync(dir)) return [];
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      results.push(...collectJsFiles(full));
    } else if (entry.endsWith(".js")) {
      results.push(full);
    }
  }
  return results;
}

const routeBundleStatsPath = join(NEXT_DIR, "diagnostics", "route-bundle-stats.json");
const buildManifestPath = join(NEXT_DIR, "build-manifest.json");
const checked = [];
const failures = [];

if (existsSync(routeBundleStatsPath)) {
  const routes = JSON.parse(readFileSync(routeBundleStatsPath, "utf8"));
  for (const entry of routes) {
    const jsAssets = [
      ...new Set((entry.firstLoadChunkPaths || []).filter((p) => p.endsWith(".js"))),
    ];
    let total = 0;
    for (const asset of jsAssets) {
      const full = join(ROOT, asset);
      if (existsSync(full)) total += gzipSize(full);
    }
    checked.push({ route: entry.route, bytes: total, files: jsAssets.length });
    if (total > MAX_GZIP_BYTES) failures.push({ route: entry.route, bytes: total });
  }
} else if (existsSync(buildManifestPath)) {
  const manifest = JSON.parse(readFileSync(buildManifestPath, "utf8"));
  const shared = [...(manifest.rootMainFiles || []), ...(manifest.polyfillFiles || [])];
  const uniqueShared = [...new Set(shared.filter((a) => a.endsWith(".js")))];
  let total = 0;
  for (const asset of uniqueShared) {
    const full = join(NEXT_DIR, asset);
    if (existsSync(full)) total += gzipSize(full);
  }
  checked.push({ route: "shared-first-load", bytes: total, files: uniqueShared.length });
  if (total > MAX_GZIP_BYTES) failures.push({ route: "shared-first-load", bytes: total });
} else {
  const chunks = collectJsFiles(join(NEXT_DIR, "static", "chunks"));
  const total = chunks.reduce((sum, file) => sum + gzipSize(file), 0);
  checked.push({ route: "static-chunks", bytes: total, files: chunks.length });
}

for (const item of checked) {
  const kb = (item.bytes / 1024).toFixed(1);
  console.log(`Budget [${item.route}]: ${kb} KB gzip (${item.files} chunks)`);
}

if (failures.length > 0) {
  console.error(
    `\nFirst-load JS budget exceeded (> ${(MAX_GZIP_BYTES / 1024).toFixed(0)} KB gzip):`,
  );
  for (const f of failures) {
    console.error(`  - ${f.route}: ${(f.bytes / 1024).toFixed(1)} KB`);
  }
  process.exit(1);
}

console.log("\nFirst-load JS budget check passed.");
