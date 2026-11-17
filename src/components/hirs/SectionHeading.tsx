import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  tone = "dark",
  className,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className={cn("eyebrow flex items-center gap-3", light ? "text-bone-muted" : "text-primary")}>
        <span className="font-brand text-base tracking-normal">{index}</span>
        <span className={cn("h-px w-10", light ? "bg-bone-foreground/30" : "bg-primary/50")} />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem]",
          light ? "text-bone-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            light ? "text-bone-muted" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
