import { useEffect } from "react";

export function useCursor() {
  useEffect(() => {
    const cursor = document.getElementById("cursor");
    const ring = document.getElementById("cursor-ring");
    if (!cursor || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let rafId;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      // Move dot instantly
      cursor.style.left = mx + "px";
      cursor.style.top = my + "px";
    };

    const animate = () => {
      rx += (mx - rx) * 0.1;
      ry += (my - ry) * 0.1;
      // Ring lags behind
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      rafId = requestAnimationFrame(animate);
    };

    animate();
    document.addEventListener("mousemove", onMove);

    const onEnter = (e) => {
      if (e.target.closest("a, button, [data-hover]")) {
        cursor.classList.add("hovered");
        ring.classList.add("hovered");
      }
    };
    const onLeave = (e) => {
      if (e.target.closest("a, button, [data-hover]")) {
        cursor.classList.remove("hovered");
        ring.classList.remove("hovered");
      }
    };

    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);
}