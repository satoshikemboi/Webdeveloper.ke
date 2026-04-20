import { useEffect, useRef } from "react";

/**
 * useReveal — attaches IntersectionObserver to a container ref
 * and adds "visible" class to all .reveal children when they enter viewport.
 */
export function useReveal(threshold = 0.12) {
  const containerRef = useRef(null);

  useEffect(() => {
    const els = containerRef.current
      ? containerRef.current.querySelectorAll(".reveal")
      : document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("visible");
            }, i * 90);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [threshold]);

  return containerRef;
}