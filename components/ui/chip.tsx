import type { ReactNode } from "react";

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-xs text-muted transition-colors duration-200 hover:border-accent/50 hover:text-fg">
      {children}
    </span>
  );
}
