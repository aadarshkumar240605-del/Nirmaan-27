import { Container } from "./Container";
import { spacing } from "@/lib/tokens";

export function Section({
  id,
  children,
  className = "",
  labelledBy,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative ${spacing.section} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
