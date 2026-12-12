import { Link } from "@tanstack/react-router";
import { FolioBar, Rich } from "@/components/article";
import { PROJECTS, getProject } from "@/content/projects";
import { SERVICES, type Service } from "@/content/services";
import { TEXT_US } from "@/lib/text-us";

export function FolioFoot() {
  return (
    <footer className="site-foot">
      <div className="site-foot-inner">
        <div className="site-foot-top">
          <p className="site-foot-mark">USSCALLISTER</p>
          <p className="site-foot-line">An independent web design studio in Los Angeles. Design, development, branding, and film.</p>
        </div>
        <SiteLinks />
        <div className="site-foot-legal">
          <span>© {new Date().getFullYear()} USSCALLISTER LLC</span>
          <nav aria-label="Legal">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/newsletter">Newsletter</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function SiteLinks() {
  return (
    <div className="site-foot-grid has-links">
      <nav aria-label="Footer">
        <p>Visit</p>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/projects">Projects</a></li>
          <li><a href="/journal">Journal</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav>
      <nav aria-label="Services">
        <p>Services</p>
        <ul>
          {SERVICES.map((service) => (
            <li key={service.path}>
              <a href={service.path}>{service.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Work">
        <p>Work</p>
        <ul>
          {PROJECTS.map((project) => (
            <li key={project.id}>
              <a href={"/projects/" + project.id}>{project.name}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <p>Studio</p>
        <ul>
          <li><a href="mailto:usscallisterllc@gmail.com">usscallisterllc@gmail.com</a></li>
          <li><a className="text-us" href={TEXT_US}>Text us</a></li>
          <li>Los Angeles</li>
          <li>Taking new work</li>
        </ul>
      </div>
    </div>
  );
}

export function ServiceView({ service }: { service: Service }) {
  const projects = service.projects.map((id) => getProject(id)).filter((p) => p !== undefined);
  const others = SERVICES.filter((item) => item.path !== service.path);
  return (
    <main className="folio">
      <FolioBar here={service.crumb} />
      <article className="folio-article">
        <p className="kicker-label">Design and development</p>
        <h1>{service.h1}</h1>
        <p className="folio-stand">{service.stand}</p>
        <div className="folio-prose folio-prose-solo">
          {service.intro.map((text) => (
            <p key={text}>
              <Rich text={text} />
            </p>
          ))}
          {service.sections.map((section) => (
            <section key={section.h2}>
              <h2>{section.h2}</h2>
              {section.p?.map((text) => (
                <p key={text}>
                  <Rich text={text} />
                </p>
              ))}
              {section.list ? (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>
                      <Rich text={item} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <section>
            <h2>Case studies</h2>
            <ul>
              {projects.map((project) => (
                <li key={project.id}>
                  <a href={"/projects/" + project.id}>{project.name}</a>: {project.note}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Questions</h2>
            {service.faqs.map((faq) => (
              <div key={faq.q} className="folio-faq">
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))}
          </section>
          <section>
            <h2>Read next</h2>
            <ul>
              {service.journal.map((item) => (
                <li key={item.slug}>
                  <Link to="/journal/$slug" params={{ slug: item.slug }}>
                    {item.label}
                  </Link>
                </li>
              ))}
              {others.slice(0, 4).map((item) => (
                <li key={item.path}>
                  <a href={item.path}>{item.label}</a>
                </li>
              ))}
            </ul>
          </section>
          <aside className="folio-next">
            <p>Start a project</p>
            <a href="/#contact">Send a brief</a>
            <a href="/projects">All projects</a>
            <Link to="/journal">Journal</Link>
          </aside>
        </div>
      </article>
      <FolioFoot />
    </main>
  );
}
