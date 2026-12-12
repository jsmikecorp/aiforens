import { createFileRoute } from "@tanstack/react-router";
import { adsensePublisherId } from "@/lib/site";

export const Route = createFileRoute("/ads.txt")({
  server: {
    handlers: {
      GET: async () => {
        const publisher = adsensePublisherId();
        const body = publisher.startsWith("pub-")
          ? `google.com, ${publisher}, DIRECT, f08c47fec0942fa0\n`
          : "# src/lib/site.ts 의 adsenseClient 가 비어 있습니다.\n";
        return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
      },
    },
  },
});
