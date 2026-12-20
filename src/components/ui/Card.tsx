export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`glass rounded-2xl p-6 transition-colors duration-300 hover:border-gold/40 hover:bg-ivory/[0.07] sm:p-7 ${className}`}
    >
      {children}
    </div>
  );
}
