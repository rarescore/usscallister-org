import { createFileRoute } from "@tanstack/react-router";
import { FolioBar } from "@/components/article";
import { ReelIndex } from "@/components/reel-index";
import { FolioFoot } from "@/components/service-view";
import { PROJECTS } from "@/content/projects";
import { absoluteUrl } from "@/lib/journal-seo";
import { simplePageHead } from "@/lib/site-seo";

const TITLE = "Website Design Projects in Los Angeles | USSCALLISTER";
const DESCRIPTION =
  "Website projects by USSCALLISTER: a sunflower seed store, a Reseda clinic, roofing, plumbing, contractor, and cleaning companies, and a web product.";

export const Route = createFileRoute("/projects/")({
  head: () =>
    simplePageHead("/projects", TITLE, DESCRIPTION, "Projects", [
      {
        "@type": "CollectionPage",
        "@id": absoluteUrl("/projects"),
        url: absoluteUrl("/projects"),
        name: TITLE,
        description: DESCRIPTION,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: PROJECTS.map((project, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: project.name,
            url: absoluteUrl("/projects/" + project.id),
          })),
        },
      },
    ]),
  component: ProjectsIndex,
});

function ProjectsIndex() {
  return (
    <main className="folio">
      <FolioBar here="Projects" />
      <ReelIndex underBar />
      <section className="case-index" aria-labelledby="case-index-title">
        <p className="kicker-label">Case studies</p>
        <h1 id="case-index-title">Website design projects by USSCALLISTER.</h1>
        <p className="folio-stand">
          Real businesses, live sites. Each case study covers who the client is, what the site has to do, and the
          service behind it.
        </p>
        <ol className="case-list">
          {PROJECTS.map((project, i) => (
            <li key={project.id}>
              <a href={"/projects/" + project.id}>
                <span className="case-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="case-name">{project.name}</span>
                <span className="case-cat">{project.cat}</span>
                <span className="case-note">{project.note}</span>
              </a>
            </li>
          ))}
        </ol>
      </section>
      <FolioFoot />
    </main>
  );
}
