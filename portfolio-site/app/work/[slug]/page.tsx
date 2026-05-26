import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { SystemModel } from "@/components/SystemModel";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <Header />
      <main className={`case-study accent-${project.accent}`}>
        <aside className="case-nav" aria-label="Case study sections">
          <a href="#problem">Problem</a>
          <a href="#model">Model</a>
          <a href="#decisions">Decisions</a>
          <a href="#walkthrough">Walkthrough</a>
          <a href="#research">Research</a>
          <a href="#reflection">Reflection</a>
        </aside>

        <section className="case-hero section">
          <div>
            <Link className="back-link" href="/#work">
              Back to work
            </Link>
            <p className="eyebrow">{project.type}</p>
            <h1>{project.title}</h1>
            <p className="case-hero__summary">{project.oneLine}</p>
          </div>
          <dl className="case-meta">
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.timeline}</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>{project.tools}</dd>
            </div>
          </dl>
          <div className="case-hero__image">
            <Image src={project.image} alt="" fill sizes="100vw" priority />
          </div>
        </section>

        <section className="section split-section" id="problem">
          <div>
            <p className="eyebrow">Problem</p>
            <h2>{project.problem}</h2>
          </div>
          <div className="stack">
            <h3>Why this matters</h3>
            {project.whyItMatters.map((item) => (
              <p key={item}>{item}</p>
            ))}
            <div className="challenge">
              <span>Design challenge</span>
              <strong>{project.challenge}</strong>
            </div>
          </div>
        </section>

        <section className="section" id="model">
          <div className="section-heading">
            <p className="eyebrow">System model</p>
            <h2>{project.slug === "time-anchor" ? "Observe -> Infer -> Intervene -> Learn" : "How the system moves"}</h2>
          </div>
          <SystemModel items={project.systemModel} />
        </section>

        <section className="section" id="decisions">
          <div className="section-heading">
            <p className="eyebrow">Key design decisions</p>
            <h2>Decisions with rationale and tradeoffs.</h2>
          </div>
          <div className="decision-grid">
            {project.decisions.map((decision) => (
              <article className="decision-card" key={decision.title}>
                <h3>{decision.title}</h3>
                <p>
                  <strong>Problem:</strong> {decision.problem}
                </p>
                <p>
                  <strong>Decision:</strong> {decision.decision}
                </p>
                <p>
                  <strong>Rationale:</strong> {decision.rationale}
                </p>
                <p>
                  <strong>Tradeoff:</strong> {decision.tradeoff}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="walkthrough">
          <div className="section-heading">
            <p className="eyebrow">Prototype walkthrough</p>
            <h2>Only the screens that explain the product logic.</h2>
          </div>
          <div className="walkthrough-list">
            {project.walkthrough.map((item, index) => (
              <article className="walkthrough-item" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.does}</p>
                </div>
                <div>
                  <h4>User problem</h4>
                  <p>{item.addresses}</p>
                </div>
                <div>
                  <h4>Design response</h4>
                  <p>{item.changed}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section split-section" id="research">
          <div>
            <p className="eyebrow">Research / testing</p>
            <h2>{project.research.goals}</h2>
          </div>
          <div className="research-panel">
            <h3>Method</h3>
            <p>{project.research.method}</p>
            <h3>Findings</h3>
            <ul>
              {project.research.findings.map((finding) => (
                <li key={finding}>{finding}</li>
              ))}
            </ul>
            <h3>Design response</h3>
            <p>{project.research.response}</p>
          </div>
        </section>

        <section className="section split-section">
          <div>
            <p className="eyebrow">Outcome</p>
            <h2>{project.outcome}</h2>
          </div>
          <div className="outcome-visual">
            <Image
              src={project.slug === "time-anchor" ? "/projects/time-anchor-day-view.png" : project.image}
              alt=""
              fill
              sizes="(min-width: 900px) 40vw, 100vw"
            />
          </div>
        </section>

        <section className="section" id="reflection">
          <div className="section-heading">
            <p className="eyebrow">Reflection</p>
            <h2>What this project sharpened.</h2>
          </div>
          <div className="reflection-grid">
            {project.reflection.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </section>

        <section className="next-project">
          <span>Next project</span>
          <Link href={`/work/${nextProject.slug}`}>{nextProject.title}</Link>
        </section>
      </main>
    </>
  );
}
