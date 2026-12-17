import { useEffect, useRef } from 'react';

/* ── a soft light that follows the pointer over a dark section ──
   Placed as the first child of a dark section, it sleeps until the
   pointer enters the section, then tracks it — the same behaviour
   as the sheen on a carousel card. The layer is exactly the
   section's own bounds and the light is a radial gradient centred
   on CSS custom properties, so the section edge clips the light
   cleanly: it can never cross into a light section, and where two
   dark sections meet, each paints its half of the circle at the
   shared boundary.

   The last pointer position is remembered and re-projected on
   scroll and resize: unlike the sticky header, a section moves
   under a stationary pointer while you scroll, and without this
   the glow would drift away from the cursor until the mouse
   moved again. Position is written straight to the node from a
   rAF-throttled listener — no React render per frame. Under
   reduced motion the light still lights on hover but stops
   following. */
export default function ScrollGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const section = el.parentElement;
    const still = () =>
      document.documentElement.hasAttribute('data-motion-reduced') ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let lastX = null;
    let lastY = null;

    const paint = () => {
      raf = 0;
      if (lastX == null || still()) return;
      const rect = section.getBoundingClientRect();
      el.style.setProperty('--gx', `${(lastX - rect.left).toFixed(1)}px`);
      el.style.setProperty('--gy', `${(lastY - rect.top).toFixed(1)}px`);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const move = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      schedule();
    };
    const enter = (e) => {
      el.classList.add('is-lit');
      move(e);
    };
    const leave = () => {
      el.classList.remove('is-lit');
    };

    section.addEventListener('pointerenter', enter);
    section.addEventListener('pointermove', move);
    section.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      section.removeEventListener('pointerenter', enter);
      section.removeEventListener('pointermove', move);
      section.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="glow-layer" aria-hidden="true" />;
}
