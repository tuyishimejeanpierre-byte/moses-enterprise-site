import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { site } from "./src/config/site.ts";
import { contrast } from "./src/lib/contrast.ts";

// Warn at build time if a client's colours are hard to read
const pairs = [
  ["brand text on surface", site.theme.brand, site.theme.surface],
  ["white text on brand", "#ffffff", site.theme.brand],
  ["body text on surface", site.theme.ink, site.theme.surface],
];
for (const [label, a, b] of pairs) {
  const ratio = contrast(a, b);
  if (ratio < 4.5) {
    console.warn(
      `[theme] Low contrast (${ratio.toFixed(1)}:1) for ${label}. Aim for 4.5:1 or more.`,
    );
  }
}

export default defineConfig({
  site: site.url,
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
  vite: { plugins: [tailwindcss()] },
});