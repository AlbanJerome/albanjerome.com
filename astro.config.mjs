// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { redirects } from "./src/data/redirects.ts";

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

export default defineConfig({
  site: "https://albanjerome.com",
  trailingSlash: "always",
  integrations: [sitemap()],
  redirects: withTrailingSlashDestinations(redirects),
  vite: {
    plugins: [tailwindcss()],
  },
});