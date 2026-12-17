import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function reducedMotion() {
  if (typeof window === "undefined") return true;
  return (
    document.documentElement.hasAttribute("data-motion-reduced") ||
    document.documentElement.hasAttribute("data-auto-motion-reduced") ||
    document.documentElement.hasAttribute("data-hover-reduced") ||
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

const easeOut = (t) => 1 - (1 - t) ** 4;
const mix = (a, b, t) => a + (b - a) * t;

/* ONE driver, like the carousel. The strip's position is a single
   offset in px, advanced by a drift loop, glided by the buttons and
   dragged by hand — never native scrolling. The earlier version let
   a CSS keyframe animation and the scroll container each move the
   content: the animation's translate shifted the first group out of
   scrollable reach, so a button's scrollTo clamped into empty space
   and the press did nothing visible. */

export default function MarqueeControls({ label, period = 74, children }) {
  const viewportRef = useRef(null);
  const offsetRef = useRef(0);
  const loopRef = useRef(0);
  const modeRef = useRef("drift");
  const glideRef = useRef(null);
  const momentumRef = useRef(0);
  const dragRef = useRef(null);
  const stillRef = useRef(true);

  function stripEl() {
    return viewportRef.current?.querySelector(".marquee-track") || null;
  }

  function measure() {
    const group = stripEl()?.querySelector(".marquee-group");
    const w = group ? group.getBoundingClientRect().width : 0;
    loopRef.current = w;
    return w;
  }

  /* The callers ship two copies of the group; that is only seamless
     while one group is wider than the viewport. On wide screens —
     more so since .wrap lost its cap — the far end of the strip would
     show bare background, so top up copies until the window plus one
     loop is always covered. */
  function ensureCopies() {
    const viewport = viewportRef.current;
    const first = stripEl()?.querySelector(".marquee-group");
    if (!viewport || !first) return;
    const w = measure();
    if (!w) return;
    let guard = 0;
    while (
      stripEl().getBoundingClientRect().width < viewport.clientWidth + w &&
      guard++ < 6
    ) {
      const copy = first.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      stripEl().appendChild(copy);
    }
  }

  const wrap = (v) => {
    const w = loopRef.current;
    return w ? ((v % w) + w) % w : v;
  };

  const paint = () => {
    const strip = stripEl();
    if (strip)
      strip.style.transform = `translateX(${(-offsetRef.current).toFixed(2)}px)`;
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    stillRef.current = reducedMotion();
    ensureCopies();
    const observer = new ResizeObserver(() => {
      ensureCopies();
      paint();
    });
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  /* One frame loop for every motion: the resting drift, the buttons'
     glide and the drag's momentum are modes of the same offset, so
     none of them can fight the others. */
  useEffect(() => {
    if (stillRef.current) return;
    let raf = 0;
    let prev = 0;
    const tick = (t) => {
      const dt = prev ? Math.min((t - prev) / 1000, 0.1) : 0.016;
      prev = t;
      const w = loopRef.current || measure();
      if (modeRef.current === "drift" && w) {
        offsetRef.current = wrap(offsetRef.current + (w / period) * dt);
        paint();
      } else if (modeRef.current === "glide" && glideRef.current) {
        const g = glideRef.current;
        const p = Math.min(1, (t - g.t0) / g.ms);
        offsetRef.current = mix(g.from, g.to, easeOut(p));
        paint();
        if (p >= 1) {
          offsetRef.current = wrap(g.to);
          paint();
          glideRef.current = null;
          modeRef.current = "drift";
        }
      } else if (modeRef.current === "momentum") {
        offsetRef.current = wrap(offsetRef.current + momentumRef.current);
        paint();
        momentumRef.current *= 0.94;
        if (Math.abs(momentumRef.current) < 0.1) modeRef.current = "drift";
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [period]);

  function move(direction) {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const w = loopRef.current || measure();
    if (!w) return;
    const step = Math.max(viewport.clientWidth * 0.8, 240);
    if (stillRef.current) {
      offsetRef.current = wrap(offsetRef.current + direction * step);
      paint();
      return;
    }
    glideRef.current = {
      from: offsetRef.current,
      to: offsetRef.current + direction * step,
      t0: performance.now(),
      ms: 600,
    };
    modeRef.current = "glide";
  }

  function startDrag(event) {
    dragRef.current = {
      startX: event.clientX,
      startOffset: offsetRef.current,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
      moved: false,
    };
    viewportRef.current?.setPointerCapture?.(event.pointerId);
    modeRef.current = "hold";
  }

  function moveDrag(event) {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = event.clientX - drag.startX;
    if (Math.abs(dx) > 3) drag.moved = true;
    const dt = Math.max(1, event.timeStamp - drag.lastTime);
    drag.velocity = (drag.velocity + (drag.lastX - event.clientX) / dt) / 2;
    drag.lastX = event.clientX;
    drag.lastTime = event.timeStamp;
    offsetRef.current = wrap(drag.startOffset - dx);
    paint();
  }

  function endDrag() {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag || !drag.moved || stillRef.current) {
      modeRef.current = "drift";
      return;
    }
    momentumRef.current = drag.velocity * 16;
    modeRef.current = "momentum";
  }

  return (
    <div className="marquee-carousel" role="region" aria-label={label}>
      <button
        type="button"
        className="btn ghost marquee-side-btn"
        aria-label={`Previous ${label.toLowerCase()}`}
        onClick={() => move(-1)}
      >
        <ChevronLeft size={18} aria-hidden="true" />
      </button>
      <div
        ref={viewportRef}
        className="marquee-carousel-track"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {children}
      </div>
      <button
        type="button"
        className="btn ghost marquee-side-btn"
        aria-label={`Next ${label.toLowerCase()}`}
        onClick={() => move(1)}
      >
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}
