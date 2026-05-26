import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <Link className={`project-card accent-${project.accent}`} href={`/work/${project.slug}`}>
      <div className="project-card__image">
        <Image src={project.image} alt="" fill sizes="(min-width: 900px) 45vw, 100vw" priority={priority} />
      </div>
      <div className="project-card__body">
        <div className="project-card__meta">
          <span>{project.role}</span>
          <span>{project.type}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.oneLine}</p>
        <dl>
          <div>
            <dt>Methods</dt>
            <dd>{project.methods.join(", ")}</dd>
          </div>
          <div>
            <dt>Outcome</dt>
            <dd>{project.outcome}</dd>
          </div>
        </dl>
        <div className="tag-row">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
