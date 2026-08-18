import { skillCategories } from "@/config/profile";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Tech Stack" title="Technical Skills" />

        <div className="mt-14 grid grid-cols-1 border-b border-l border-line sm:grid-cols-2 lg:grid-cols-5">
          {skillCategories.map((category, i) => (
            <Reveal
              key={category.name}
              delay={i * 60}
              className="border-r border-t border-line p-7 sm:p-8"
            >
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {category.name}
              </p>
              <ul className="mt-5 space-y-2.5">
                {category.items.map((item) => (
                  <li key={item} className="text-[15px] text-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
