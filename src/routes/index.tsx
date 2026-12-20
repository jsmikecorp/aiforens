import { createFileRoute } from "@tanstack/react-router";
import { Workbench } from "@/components/workbench";
import { structuredData } from "@/components/reading-notes";
import { buildPageHead } from "@/lib/head";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      title: SITE.title,
      description: SITE.description,
      path: "/",
      jsonLd: structuredData(),
    }),
  component: Home,
});

function Home() {
  return (
    <main>
      <Workbench />
    </main>
  );
}
