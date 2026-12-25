/**
 * Build writing URL → lastmod map for @astrojs/sitemap (config load time).
 * Avoids astro:content, which is unavailable when astro.config runs.
 */
import { globSync, readFileSync } from "node:fs";
import { join } from "node:path";

/** @param {string} id */
export function writingSlugFromId(id) {
  const filename = id.split("/").pop() ?? id;
  return filename
    .replace(/\.md$/i, "")
    .replace(/-alban-jerome.*$/i, "")
    .replace(/\s+/g, "-")
    .toLowerCase();
}

/** @param {string} raw */
function parseFrontmatterDate(raw) {
  const date =
    raw.match(/^date:\s*["']?([^"'\n]+)["']?\s*$/m)?.[1]?.trim() ??
    raw.match(/^original_publish_date:\s*["']?([^"'\n]+)["']?\s*$/m)?.[1]?.trim();
  if (!date) return undefined;
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

/**
 * @param {string} [contentDir]
 * @returns {Map<string, Date>}
 */
export function getWritingLastmodByPath(contentDir = "src/content/writing") {
  const root = join(process.cwd(), contentDir);
  const files = globSync("**/*.md", { cwd: root });
  /** @type {Map<string, Date>} */
  const map = new Map();

  for (const file of files) {
    const id = file.replace(/\\/g, "/");
    const raw = readFileSync(join(root, file), "utf8");
    const lastmod = parseFrontmatterDate(raw);
    if (!lastmod) continue;
    map.set(`/writing/${writingSlugFromId(id)}/`, lastmod);
  }

  return map;
}