import { createFileRoute } from "@tanstack/react-router";
import { publicOrigin } from "@/lib/site";

const SITEMAP_URLS = [
  { path: "/", changefreq: "weekly", priority: "1.0", lastmod: "2026-12-21" },
  { path: "/guides", changefreq: "weekly", priority: "0.9", lastmod: "2026-12-22" },
  { path: "/guides/how-to-detect-ai-text", changefreq: "monthly", priority: "0.8", lastmod: "2026-12-21" },
  { path: "/guides/detect-ai-kakao-comments", changefreq: "monthly", priority: "0.8", lastmod: "2026-12-21" },
  { path: "/guides/detect-ai-images", changefreq: "monthly", priority: "0.8", lastmod: "2026-12-21" },
  { path: "/guides/detect-ai-pdf-assignments", changefreq: "monthly", priority: "0.8", lastmod: "2026-12-21" },
  { path: "/guides/before-you-use-ai-detector", changefreq: "monthly", priority: "0.8", lastmod: "2026-12-22" },
  { path: "/about", changefreq: "monthly", priority: "0.7", lastmod: "2026-12-21" },
  { path: "/privacy", changefreq: "yearly", priority: "0.5", lastmod: "2026-12-21" },
  { path: "/terms", changefreq: "yearly", priority: "0.5", lastmod: "2026-12-21" },
  { path: "/contact", changefreq: "yearly", priority: "0.5", lastmod: "2026-12-21" },
] as const;

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = publicOrigin(request);
        const entries = SITEMAP_URLS.map(
          (entry) => `  <url>
    <loc>${origin}${entry.path}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
        ).join("\n");
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
        return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
