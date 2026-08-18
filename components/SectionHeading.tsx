import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "invert";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <p
        className={cn(
          "font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em]",
          tone === "invert" ? "text-accent" : "text-accent"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.02em]",
          tone === "invert" ? "text-background" : "text-foreground"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-[15px] sm:text-base leading-relaxed",
            align === "center" && "mx-auto",
            tone === "invert" ? "text-background/70" : "text-muted"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
