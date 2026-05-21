type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div
      className={`gsap-reveal mx-auto mb-12 max-w-3xl ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-gold">
        {eyebrow}
      </p>
      <h2 className="text-balance text-4xl font-semibold leading-tight text-white md:text-6xl">
        {title}
      </h2>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted md:text-lg">
        {subtitle}
      </p>
    </div>
  );
}
