import { profile, social } from "@/config/profile";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="text-sm font-medium text-foreground">{profile.name}</p>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-subtle">
            AI/ML &middot; Algorithms &middot; Software Engineering
          </p>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={social.github}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
        </div>
      </Container>
    </footer>
  );
}
