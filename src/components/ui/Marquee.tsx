import { motion } from "framer-motion";

export function Marquee({ text }: { text: string }) {
  const items = Array.from({ length: 10 }).map((_, i) => (
    <span key={i} className="mx-8 text-xs uppercase tracking-[0.35em] text-white/55">
      {text}
    </span>
  ));

  return (
    <div className="overflow-hidden border-y border-white/10 bg-white/5">
      <motion.div
        className="flex w-max py-3"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 26, ease: "linear", repeat: Infinity }}
      >
        {items}
        {items}
      </motion.div>
    </div>
  );
}
