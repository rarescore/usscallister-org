import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { FolioBar } from "@/components/article";
import { FolioFoot } from "@/components/service-view";
import { PROJECTS, getProject } from "@/content/projects";
import { getService } from "@/content/services";
import { absoluteUrl } from "@/lib/journal-seo";
import { breadcrumbGraph, simplePageHead } from "@/lib/site-seo";

export const Route = createFileRoute("/projects/$id")({
  loader: ({ params }) => {
    const project = getProject(params.id);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found | USSCALLISTER" }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    const path = "/projects/" + project.id;
    const canonical = absoluteUrl(path);
    const head = simplePageHead(path, project.seoTitle, project.seoDescription, undefined, [
      {
        "@type": "CreativeWork",
        "@id": canonical + "#work",
        name: project.name + " website",
        url: canonical,
        description: project.seoDescription,
        image: absoluteUrl(project.detail.split("?")[0]),
        creator: { "@id": absoluteUrl("/#organization") },
        dateCreated: project.year,
        sameAs: project.href,
      },
      breadcrumbGraph([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
        { name: project.name, path },
      ]),
    ]);
    return head;
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const service = getService(project.service);
  const more = PROJECTS.filter((item) => item.id !== project.id);
  return (
    <main className="folio">
      <FolioBar here="Projects" />
      <article className="folio-article">
        <p className="kicker-label">
          {project.cat} · {project.year}
        </p>
        <h1>{project.name}</h1>
        <p className="folio-stand">{project.note}</p>
        <figure className="folio-figure">
          <img src={project.detail} alt={project.name + " website by USSCALLISTER"} width={1600} height={1000} />
        </figure>
        <div className="folio-prose folio-prose-solo">
          <h2>About the project</h2>
          <p>{project.summary}</p>
          <h2>Related service</h2>
          <p>
            <a href={service.path}>{service.label}</a>: {service.blurb}
          </p>
          <h2>More work</h2>
          <ul>
            {more.map((item) => (
              <li key={item.id}>
                <a href={"/projects/" + item.id}>{item.name}</a>, {item.cat.toLowerCase()}
              </li>
            ))}
          </ul>
          <aside className="folio-next">
            <p>See it</p>
            <a href={project.href} target="_blank" rel="noreferrer">
              {project.host}
            </a>
            <Link to="/projects">All projects</Link>
            <a href="/#contact">Start one like this</a>
          </aside>
        </div>
      </article>
      <FolioFoot />
    </main>
  );
}
