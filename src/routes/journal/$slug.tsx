import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { FolioFoot } from "@/components/service-view";
import { ArticleView, FolioBar } from "@/components/article";
import { getEntry } from "@/content/journal-api";
import { journalHead } from "@/lib/journal-seo";

const RETIRED: Record<string, string> = {
  "custom-vs-webflow-wordpress-templates": "/journal/why-websites-look-expensive",
  "what-best-designed-websites-do-differently": "/journal/why-websites-look-expensive",
  "los-angeles-web-design-guide": "/web-design-los-angeles",
  "before-hiring-high-end-web-design-studio": "/journal",
  "interactive-storytelling-for-brands": "/journal",
  "motion-design-3d-scroll-interactions": "/journal",
  "visually-impressive-vs-converting-websites": "/journal",
  "why-redesign-website-that-works": "/journal",
};

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const moved = RETIRED[params.slug];
    if (moved) throw redirect({ href: moved, statusCode: 301 });
    const entry = getEntry(params.slug);
    if (!entry) throw notFound();
    return { entry };
  },
  head: ({ loaderData }) =>
    loaderData
      ? journalHead(loaderData.entry)
      : { meta: [{ title: "Note not found | USSCALLISTER" }, { name: "robots", content: "noindex" }] },
  component: JournalEntryPage,
});

function JournalEntryPage() {
  const { entry } = Route.useLoaderData();
  return (
    <main className="folio">
      <FolioBar here={entry.category ?? "Note"} />
      <ArticleView entry={entry} />
      <FolioFoot />
    </main>
  );
}
