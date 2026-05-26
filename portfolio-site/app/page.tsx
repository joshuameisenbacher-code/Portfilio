import { Header } from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

const credibility = [
  "MS Applied Cognition & Neuroscience",
  "UX Research + Product Design",
  "Behavioral research background",
  "SwiftUI / Figma / usability testing / prototyping"
];

const thinking = [
  {
    title: "Behavior before interface",
    copy: "I start by asking where users break down: starting, switching, deciding, recovering, trusting."
  },
  {
    title: "Systems over screens",
    copy: "I map the logic behind the experience, not just the visible UI."
  },
  {
    title: "Research into structure",
    copy: "I translate observations into flows, constraints, interventions, and measurable decisions."
  }
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero section">
          <div className="eyebrow">UX systems, cognition, decision support</div>
          <h1>UX designer focused on cognitive systems, adaptive support, and decision-heavy experiences.</h1>
          <p className="hero__lede">
            I design products for moments where users are overloaded, uncertain, or trying to move through complex
            information.
          </p>
          <div className="button-row">
            <a className="button button--primary" href="#work">
              View work
            </a>
            <a className="button button--secondary" href="#thinking">
              About me
            </a>
          </div>
          <div className="cred-row" aria-label="Background">
            {credibility.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>

        <section className="section section--work" id="work">
          <div className="section-heading">
            <p className="eyebrow">Featured work</p>
            <h2>Complex experiences, made easier to act on.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} priority={index === 0} />
            ))}
          </div>
        </section>

        <section className="section" id="thinking">
          <div className="section-heading">
            <p className="eyebrow">How I think</p>
            <h2>Design is the structure that helps people move.</h2>
          </div>
          <div className="thinking-grid">
            {thinking.map((item) => (
              <article className="thinking-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section about-preview">
          <p>
            My background is in cognitive neuroscience, behavioral research, and product design. I'm interested in tools
            that reduce cognitive burden, support better decisions, and adapt to real human variability.
          </p>
        </section>
      </main>
      <footer className="footer">
        <span>Joshua Meisenbacher</span>
        <a href="mailto:joshua.meisenbacher@gmail.com">joshua.meisenbacher@gmail.com</a>
      </footer>
    </>
  );
}
