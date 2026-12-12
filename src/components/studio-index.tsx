import { PROJECTS } from "@/content/projects";
import { SERVICES } from "@/content/services";
import { HOME_FAQS } from "@/lib/site-seo";

export function StudioIndex() {
  return (
    <section className="studio-index" aria-labelledby="studio-index-title">
      <div className="studio-index-inner">
        <p className="si-kicker">Los Angeles · San Fernando Valley</p>
        <h1 id="studio-index-title">Los Angeles web design studio for local businesses and brands.</h1>
        <p className="si-lede">
          USSCALLISTER designs and builds custom websites for medical clinics, roofing and plumbing contractors,
          general contractors, cleaning companies, and consumer brands. Each site is planned around the searches your
          customers make and the call, booking, or order you need from them, then written, designed, and coded by
          the studio.
        </p>
        <div className="si-grid">
          <div>
            <h2>Services</h2>
            <ul className="si-list">
              {SERVICES.map((service) => (
                <li key={service.path}>
                  <a href={service.path}>
                    <strong>{service.label}</strong>
                    <span>{service.blurb}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Selected work</h2>
            <ul className="si-list">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <a href={"/projects/" + project.id}>
                    <strong>{project.name}</strong>
                    <span>
                      {project.cat}. {project.note}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a href="/journal">
                  <strong>Journal</strong>
                  <span>Notes on website cost, design, and search.</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="si-faq">
          <h2>Questions</h2>
          <div className="si-faq-grid">
            {HOME_FAQS.map((faq) => (
              <div key={faq.q}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
