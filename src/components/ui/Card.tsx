import { ReactNode } from "react";
import { cn } from "../../lib/cn";

export function Card(props: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-3xl border border-white/10 bg-white/5 shadow-soft", props.className)}>
      {props.children}
    </div>
  );
}
