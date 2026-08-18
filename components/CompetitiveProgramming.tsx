import { competitiveProfiles, cpTopics } from "@/config/profile";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

export function CompetitiveProgramming() {
  return (
    <section id="competitive-programming" className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Competitive Programming
              </p>
              <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-foreground">
                Algorithms &amp; Competitive Programming
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted sm:text-base">
                A strong background in algorithms and data structures, built mainly in C++.
                Competitive programming has strengthened my ability to break problems down and
                solve them efficiently, under real constraints.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <span className="inline-flex items-center rounded-full border border-line px-4 py-1.5 font-mono text-xs text-muted">
                  Primary language: C++
                </span>
                <span className="inline-flex items-center rounded-full border border-line px-4 py-1.5 font-mono text-xs text-muted">
                  IOI — Top 15, National Selection
                </span>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={competitiveProfiles.codeforces}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  Codeforces
                  <span aria-hidden>↗</span>
                </a>
                <a
                  href={competitiveProfiles.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  LeetCode — 1900+ Rating, Top 4%
                  <span aria-hidden>↗</span>
                </a>
                <a
                  href={competitiveProfiles.atcoder}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  AtCoder
                  <span aria-hidden>↗</span>
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface-2">
              <div className="flex items-center justify-between border-b border-line px-6 py-4">
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-subtle">
                  topics.txt
                </span>
                <span className="font-mono text-xs text-subtle">{cpTopics.length}</span>
              </div>
              <ul className="divide-y divide-line">
                {cpTopics.map((topic, i) => (
                  <li
                    key={topic}
                    className="flex items-center gap-4 px-6 py-3.5 font-mono text-sm text-foreground"
                  >
                    <span className="text-subtle">{String(i).padStart(2, "0")}</span>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
