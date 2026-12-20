import type { APIRoute } from "astro";
import { site } from "../config/site";

export const GET: APIRoute = ({ site: origin }) => {
  const base = origin ?? new URL(site.url);

  const body = site.seo.noindex
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap-index.xml", base)}\n`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};