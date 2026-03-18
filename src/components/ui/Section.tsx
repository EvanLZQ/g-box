import { ReactNode } from "react";
import { cn } from "../../lib/cn";

export function Section(props: {
  title?: string;
  kicker?: string;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={props.id} className={cn("py-16 sm:py-20", props.className)}>
      <div className="container-x">
        {(props.kicker || props.title) && (
          <div className="mb-10 max-w-2xl">
            {props.kicker && <div className="text-xs uppercase tracking-[0.24em] text-white/55">{props.kicker}</div>}
            {props.title && <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">{props.title}</h2>}
          </div>
        )}
        {props.children}
      </div>
    </section>
  );
}
