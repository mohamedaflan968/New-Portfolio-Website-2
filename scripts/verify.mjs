import { readFile, access } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pages = ["index.html", "About Me/About.html", "Qr Generator/text.html"];
const localRefs = new Set();
const missing = [];

for (const page of pages) {
  const pagePath = resolve(root, page);
  let html;
  try {
    html = await readFile(pagePath, "utf8");
  } catch {
    missing.push(`${page} (page not found)`);
    continue;
  }

  const refs = [...html.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi)]
    .map((match) => match[1].trim())
    .filter((ref) => ref && !/^(?:[a-z]+:|\/\/|#|data:|javascript:)/i.test(ref));

  for (const ref of refs) {
    const clean = decodeURIComponent(ref.split(/[?#]/)[0]);
    if (!clean || clean.startsWith("/")) continue;
    const target = resolve(dirname(pagePath), clean);
    localRefs.add(target);

    try {
      await access(target);
    } catch {
      missing.push(`${page} -> ${ref}`);
    }
  }
}

if (missing.length) {
  console.error("Missing local references:");
  missing.forEach((entry) => console.error(`  - ${entry}`));
  process.exit(1);
}

console.log(`Production check passed: ${localRefs.size} local references verified, ${pages.length} pages checked.`);
