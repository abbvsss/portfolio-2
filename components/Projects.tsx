import { projects } from "@/config/profile";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M4 12L12 4M12 4H5.5M12 4V10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Projects() {
  return (
    <section id="projects" className="border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          description="A few things I've built end to end — spanning backend architecture, mobile apps, and automation."
        />

        <div className="mt-14 divide-y divide-line border-t border-line">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 60}>
              <article className="group grid gap-6 py-10 sm:py-12 lg:grid-cols-[3rem_1fr_1fr] lg:gap-10">
                <span className="font-mono text-sm text-subtle">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.01em] text-foreground sm:text-2xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                    {project.emphasis.map((point) => (
                      <li
                        key={point}
                        className="font-mono text-[11px] uppercase tracking-[0.08em] text-subtle"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-6 lg:items-end lg:text-right">
                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-5 lg:justify-end">
                    {project.links.github ? (
                      <a
                        href={project.links.github}
                        target={project.links.github !== "#" ? "_blank" : undefined}
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
                      >
                        GitHub
                        <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : null}
                    {project.links.demo ? (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
                      >
                        Live Demo
                        <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : null}
                    {project.links.live ? (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
                      >
                        Live
                        <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
