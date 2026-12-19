import { useEffect, useRef } from "react";
import { stillness } from "../lib/motion";

export default function ScrollGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const section = el.parentElement;
    let raf = 0;
    let lastX = null;
    let lastY = null;

    const paint = () => {
      raf = 0;
      if (lastX == null) {
        el.classList.remove("is-lit");
        return;
      }
      const rect = section.getBoundingClientRect();
      const reduced = stillness();
      const scrolled = section.classList.contains("is-scrolled");
      const reach = 0;
      const near =
        scrolled &&
        lastX >= rect.left - reach &&
        lastX <= rect.right + reach &&
        lastY >= rect.top - reach &&
        lastY <= rect.bottom + reach;
      el.classList.toggle("is-lit", near);
      if (near && !reduced) {
        el.style.setProperty("--gx", `${(lastX - rect.left).toFixed(1)}px`);
        el.style.setProperty("--gy", `${(lastY - rect.top).toFixed(1)}px`);
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const move = (e) => {
      if (e.pointerType === "touch") return;
      lastX = e.clientX;
      lastY = e.clientY;
      schedule();
    };
    const leave = () => {
      lastX = null;
      lastY = null;
      schedule();
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="glow-layer" aria-hidden="true" />;
}
