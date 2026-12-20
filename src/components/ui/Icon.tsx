import { Award, Briefcase, Cloud, Code2, Mic2, Rocket, Sparkles, Trophy, Users, type LucideProps } from "lucide-react";

const icons = { Award, Briefcase, Cloud, Code2, Mic2, Rocket, Sparkles, Trophy, Users };
export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = icons[name];
  return <C aria-hidden="true" {...props} />;
}
