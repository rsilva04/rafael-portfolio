import { useEffect, useRef, useState } from "react";

/**
 * Minimal on-screen hook for section reveal / nav highlighting.
 * Uses IntersectionObserver; SSR-safe (guarded by typeof window).
 */
export function useSectionInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !ref.current) return;
    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
