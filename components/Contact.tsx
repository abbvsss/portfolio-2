import { social } from "@/config/profile";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

const links = [
  { label: "Email", value: social.email, href: `mailto:${social.email}` },
  { label: "GitHub", value: "GitHub ↗", href: social.github },
  { label: "LinkedIn", value: "LinkedIn ↗", href: social.linkedin },
];

export function Contact() {
  return (
    <section id="contact" className="border-t border-line py-24 sm:py-32">
      <Container className="text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Contact</p>
          <h2 className="mx-auto mt-5 max-w-2xl text-[clamp(2rem,5.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground">
            Let&rsquo;s build something meaningful.
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <div className="mx-auto mt-12 flex max-w-xl flex-col divide-y divide-line border-y border-line sm:flex-row sm:divide-x sm:divide-y-0">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex flex-1 flex-col gap-1.5 px-6 py-6 transition-colors hover:bg-surface"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                  {link.label}
                </span>
                <span className="text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                  {link.value}
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
