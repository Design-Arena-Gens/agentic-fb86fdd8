'use client';

type SectionHeadingProps = {
  label: string;
  title: string;
  kicker?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  label,
  title,
  kicker,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-3 ${align === "center" ? "items-center text-center" : ""}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-white/60">
        <span className="size-1.5 rounded-full bg-accent-electric" />
        {label}
      </span>
      <h2 className="max-w-3xl font-display text-4xl leading-tight text-silver md:text-5xl">
        {title}
      </h2>
      {kicker ? (
        <p className="max-w-2xl text-sm text-white/60 md:text-base">{kicker}</p>
      ) : null}
    </div>
  );
}
