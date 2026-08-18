import { achievement, profile, social } from "@/config/profile";
import { Container } from "./Container";
import { HeroVisual } from "./HeroVisual";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 sm:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />

      <Container className="relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:py-32">
        <div>
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
              {profile.focusAreas.join(" · ")}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-[clamp(2.5rem,7vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-foreground">
              {profile.name}
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-4 text-[clamp(1.125rem,2.4vw,1.5rem)] font-medium tracking-[-0.01em] text-muted">
              {profile.role}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              {profile.heroDescription}
            </p>
          </Reveal>

          <Reveal delay={260}>
            <a
              href="#achievement"
              className="mt-10 inline-flex items-center gap-4 rounded-2xl border border-line-strong bg-surface px-5 py-4 transition-colors hover:border-accent/60"
            >
              <span aria-hidden className="text-xl leading-none">
                🏆
              </span>
              <span className="flex flex-col">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  {achievement.programShort} · {achievement.eyebrow}
                </span>
                <span className="text-lg font-semibold tracking-[-0.01em] text-foreground">
                  {achievement.result}
                </span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-transform duration-150 active:scale-[0.97]"
              >
                View Projects
              </a>
              <a
                href={social.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                GitHub
              </a>
            </div>
          </Reveal>
        </div>

        <div className="hidden justify-self-center lg:flex lg:justify-self-end">
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
