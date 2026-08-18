import { profile } from "@/config/profile";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="border-t border-line py-24 sm:py-32">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">About</p>
          <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground">
            CS student, systematic problem solver.
          </h2>
        </Reveal>

        <div className="space-y-6">
          {profile.aboutParagraphs.map((paragraph, i) => (
            <Reveal key={i} delay={i * 100}>
              <p className="text-[15px] leading-relaxed text-muted sm:text-lg sm:leading-relaxed">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
