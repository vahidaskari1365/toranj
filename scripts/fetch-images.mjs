// Ensures every image referenced by the site exists in public/images/main.
// Missing files are downloaded from their original toranjcapital.com URLs
// (mapped in public/images/main/manifest.json). Runs as npm "prebuild",
// so Vercel builds get all images even though they are not in the git repo.
// Never fails the build — a missing image is reported, not fatal.
import { existsSync, statSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const IMG_DIR = join(process.cwd(), "public", "images", "main");
const manifestPath = join(IMG_DIR, "manifest.json");

if (!existsSync(manifestPath)) {
  console.log("[fetch-images] no manifest.json found — skipping");
  process.exit(0);
}

const manifest = JSON.parse(readFileSync(manifestPath, "utf-8"));
const entries = Object.entries(manifest);
console.log(`[fetch-images] manifest has ${entries.length} images`);

let downloaded = 0;
let present = 0;
const failed = [];
const CONCURRENCY = 8;

async function fetchOne([name, url]) {
  const outPath = join(IMG_DIR, name);
  if (existsSync(outPath) && statSync(outPath).size > 500) {
    present++;
    return;
  }
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 500) throw new Error("response too small");
      mkdirSync(dirname(outPath), { recursive: true });
      writeFileSync(outPath, buf);
      downloaded++;
      return;
    } catch (err) {
      if (attempt === 2) failed.push(`${name} <- ${url} (${err.message})`);
      else await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
    }
  }
}

for (let i = 0; i < entries.length; i += CONCURRENCY) {
  await Promise.all(entries.slice(i, i + CONCURRENCY).map(fetchOne));
}

console.log(`[fetch-images] downloaded=${downloaded} already-present=${present} failed=${failed.length}`);
if (failed.length > 0) {
  console.log("[fetch-images] FAILED downloads:");
  for (const line of failed) console.log("  " + line);
}
process.exit(0);
