import { achievement, mlSkills } from "@/config/profile";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function MLSection() {
  return (
    <section id="ml" className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="AI / Machine Learning"
                title="Building a foundation in ML, one problem at a time."
                description="I'm developing deeper expertise in machine learning and data analysis — working through the math, the tooling, and applied problems rather than treating it as a checklist of buzzwords."
              />
            </Reveal>

            <Reveal delay={120}>
              <ul className="mt-8 flex flex-wrap gap-2.5">
                {mlSkills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line px-4 py-1.5 text-sm text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={180}>
            <a
              href="#achievement"
              className="group flex h-full flex-col justify-between rounded-2xl border border-line-strong bg-surface p-8 transition-colors hover:border-accent/60"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  Why it matters
                </p>
                <p className="mt-4 text-base leading-relaxed text-foreground sm:text-lg">
                  This interest is reflected in reaching the{" "}
                  <span className="font-semibold">{achievement.result}</span> in the national
                  selection for the {achievement.program}.
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors group-hover:text-accent">
                View the achievement
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
