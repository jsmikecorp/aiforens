import { createFileRoute } from "@tanstack/react-router";
import { publicOrigin } from "@/lib/site";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = publicOrigin(request);
        const body = [
          "User-agent: *",
          "Allow: /",
          "",
          "User-agent: Yeti",
          "Allow: /",
          "",
          "User-agent: Googlebot",
          "Allow: /",
          "",
          `Sitemap: ${origin}/sitemap.xml`,
          "",
        ].join("\n");
        return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
      },
    },
  },
});
