import { ReactNode } from "react";
import { motion } from "framer-motion";
import { useReveal } from "../../hooks/useReveal";

export function Reveal(props: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useReveal<HTMLDivElement>();

  return (
    <motion.div
      ref={ref}
      className={props.className}
      initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: props.delay ?? 0 }}
    >
      {props.children}
    </motion.div>
  );
}
