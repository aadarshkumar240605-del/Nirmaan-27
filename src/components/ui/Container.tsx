import { spacing } from "@/lib/tokens";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`${spacing.container} ${className}`}>{children}</div>;
}
