import { education } from "@/config/profile";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

export function Education() {
  return (
    <section id="education" className="border-t border-line py-16 sm:py-20">
      <Container>
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Education</p>
        </Reveal>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:divide-x sm:divide-line">
          {education.map((entry, i) => (
            <Reveal key={entry.institution} delay={i * 80} className={i === 1 ? "sm:pl-10" : "sm:pr-10"}>
              <h2 className="text-xl font-semibold tracking-[-0.01em] text-foreground sm:text-2xl">
                {entry.institution}
              </h2>
              {entry.degree ? (
                <p className="mt-1.5 text-[15px] text-muted">{entry.degree}</p>
              ) : null}
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-subtle">
                {entry.period}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
