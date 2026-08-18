import { achievements } from "@/config/profile";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

const [primary, ...secondary] = achievements;

export function Achievement() {
  return (
    <section
      id="achievement"
      className="relative overflow-hidden border-y border-line bg-[#0a0a0b] py-28 text-[#f5f5f7] sm:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-1/2 h-[560px] w-[560px] -translate-y-1/2 rounded-full border border-[#5b8cff]/15"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[6%] top-1/2 h-[360px] w-[360px] -translate-y-1/2 rounded-full border border-[#5b8cff]/20"
      />

      <Container className="relative">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#5b8cff]">
            Featured Achievements
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-16">
          <Reveal delay={80}>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5b8cff]">
              {primary.category}
            </p>
            <div className="mt-3 flex items-end gap-3 sm:gap-5">
              <span className="text-[clamp(1.25rem,2.4vw,1.75rem)] font-medium uppercase tracking-[0.08em] text-[#f5f5f7]/60">
                {primary.numeralPrefix}
              </span>
              <span className="text-[clamp(6rem,19vw,12rem)] font-semibold leading-[0.8] tracking-[-0.04em] text-[#f5f5f7]">
                {primary.numeral}
              </span>
            </div>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-[#f5f5f7]/50">
              {primary.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={160}>
            <div className="max-w-xl lg:pb-3">
              <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#f5f5f7]">
                {primary.program}
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#f5f5f7]/65 sm:text-base">
                {primary.description}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={220}>
          <div className="mt-16 border-t border-[#f5f5f7]/10 pt-12 sm:mt-20 sm:pt-14">
            <div className="grid gap-10 divide-[#f5f5f7]/10 sm:grid-cols-2 sm:divide-x sm:gap-0">
              {secondary.map((item, i) => (
                <div key={item.id} className={i === 0 ? "sm:pr-10" : "sm:pl-10"}>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5b8cff]">
                    {item.category}
                  </p>
                  <div className="mt-4 flex items-end gap-2.5">
                    {item.numeralPrefix ? (
                      <span className="text-base font-medium uppercase tracking-[0.06em] text-[#f5f5f7]/60">
                        {item.numeralPrefix}
                      </span>
                    ) : null}
                    <span className="text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[0.9] tracking-[-0.02em] text-[#f5f5f7]">
                      {item.numeral}
                    </span>
                    {item.numeralSuffix ? (
                      <span className="pb-1 text-sm font-medium text-[#f5f5f7]/60">
                        {item.numeralSuffix}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-3 text-base font-medium tracking-[-0.01em] text-[#f5f5f7]">
                    {item.program}
                    <span className="ml-2 font-mono text-xs font-normal uppercase tracking-[0.12em] text-[#f5f5f7]/50">
                      {item.eyebrow}
                    </span>
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#f5f5f7]/60">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
