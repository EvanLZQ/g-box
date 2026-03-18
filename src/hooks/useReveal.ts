import { useEffect, useMemo, useRef, useState } from "react";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  const observer = useMemo(
    () =>
      new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) setInView(true);
          }
        },
        { threshold: 0.12 }
      ),
    []
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    observer.observe(el);
    return () => observer.disconnect();
  }, [observer]);

  return { ref, inView };
}
