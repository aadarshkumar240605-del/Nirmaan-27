import { Reveal } from "./Reveal";

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={`mb-10 max-w-2xl sm:mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold sm:text-sm">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base text-ivory/70 sm:text-lg">{description}</p>}
    </Reveal>
  );
}
