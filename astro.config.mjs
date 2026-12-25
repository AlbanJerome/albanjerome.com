// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { redirects } from "./src/data/redirects.ts";
import { getWritingLastmodByPath } from "./src/lib/writing-sitemap.mjs";

/**
 * Ensure static redirect targets match `trailingSlash: "always"`.
 * @param {Record<string, string>} map
 */
function withTrailingSlashDestinations(map) {
  return Object.fromEntries(
    Object.entries(map).map(([from, to]) => {
      if (typeof to !== "string" || to.startsWith("http")) {
        return [from, to];
      }
      const dest = to.endsWith("/") ? to : `${to}/`;
      return [from, dest];
    }),
  );
}

const writingLastmod = getWritingLastmodByPath();

/** @param {string} pageUrl */
function pathnameFromPageUrl(pageUrl) {
  try {
    return new URL(pageUrl, "https://albanjerome.com").pathname;
  } catch {
    return pageUrl;
  }
}

export default defineConfig({
  site: "https://albanjerome.com",
  trailingSlash: "always",
  integrations: [
    sitemap({
      filter: (page) => {
        const path = pathnameFromPageUrl(page);
        return path !== "/404/" && !path.endsWith("/404/");
      },
      serialize(item) {
        const path = pathnameFromPageUrl(item.url);
        const normalized =
          path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
        const lastmod = writingLastmod.get(normalized);
        if (!lastmod) return item;
        return {
          ...item,
          lastmod: lastmod.toISOString(),
        };
      },
    }),
  ],
  redirects: withTrailingSlashDestinations(redirects),
  vite: {
    plugins: [tailwindcss()],
  },
});