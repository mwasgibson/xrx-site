import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { stillness } from "../lib/motion";
import { withBase } from "../lib/base";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const springOf = (tune: number) => ({
  k: 0.08 + (tune / 100) * 0.16,
  d: 0.62 + (tune / 100) * 0.2,
});

function useSpring(target: number, tune = 50, instant = false) {
  const [at, setAt] = useState(target);
  const cur = useRef(target);
  const vel = useRef(0);
  const raf = useRef(0);

  useEffect(() => {
    if (instant) {
      cur.current = target;
      vel.current = 0;
      setAt(target);
      return;
    }
    const { k, d } = springOf(tune);
    let prev = 0;
    const tick = (t: number) => {
      const dt = prev ? clamp((t - prev) / 16.67, 0, 2.5) : 1;
      prev = t;
      vel.current += (target - cur.current) * k * dt;
      vel.current *= Math.pow(d, dt);
      cur.current += vel.current * dt;
      if (
        Math.abs(target - cur.current) < 0.02 &&
        Math.abs(vel.current) < 0.02
      ) {
        cur.current = target;
        vel.current = 0;
        setAt(target);
        raf.current = 0;
        return;
      }
      setAt(cur.current);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
    /* `tune` is in the deps because the loop closes over it:
       without it a knob turned mid-flight would do nothing
       until something else restarted the effect. Restarting
       picks up from the refs, so it continues rather than
       snapping. */
  }, [target, tune, instant]);

  return at;
}

function useMotionReduced() {
  const [reduced, setReduced] = useState(stillness);
  useEffect(() => {
    const update = (event: Event) => {
      const detail = (event as CustomEvent<{ reduced?: boolean }>).detail;
      setReduced(detail?.reduced ?? stillness());
    };
    document.addEventListener("xrx-motion-change", update);
    return () => document.removeEventListener("xrx-motion-change", update);
  }, []);
  return reduced;
}

const rate = (speed: number) => 1.6 - (speed / 100) * 1.2;

const SHOTS: {
  name: string;
  kind: "Product" | "Service";
  src: string;
  to: string;
}[] = [
  {
    name: "Xerox AltaLink printers",
    kind: "Product",
    src: "/images/products/altalink-b8100-bg2.jpg",
    to: "/products/printers",
  },
  {
    name: "Xerox supplies",
    kind: "Product",
    src: "/images/products/xerox-cq-8900.jpg",
    to: "/products/toners",
  },
  {
    name: "Document binding",
    kind: "Service",
    src: "/images/products/document-binders.webp",
    to: "/services/unibind",
  },
  {
    name: "Document scanning",
    kind: "Service",
    src: "/images/news/streamline-your-workflow-with-xrx-technologies-cutting-edge-document-scanning-and-indexing-software.webp",
    to: "/services/document-management",
  },
  {
    name: "IT support",
    kind: "Service",
    src: "/images/news/enhancing-business-connectivity-and-collaboration-network-infrastructure-and-unified-communications-by-xrx-technologies-limited.webp",
    to: "/services/it-support",
  },
];

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const CARD_W = 320;
const CARD_H = 470;

const STAGE_W = 640;
const STAGE_H = 550;

const ORBIT = 195;
const DEPTH = 100;
const DEPTH_MAX = 150;
const CORNER = 20;
const FLOAT = 15;
const SINK = 50;
const SETTLE = 50;
const LEAN = 48;
const PULL = 170;
const TOSS = 150;
const MOST = 2;
const BASE = 620;
const N = SHOTS.length;
const FRONT = "Xerox AltaLink printers";
const OPENS_ON = (() => {
  const i = SHOTS.findIndex((s) => s.name === FRONT);
  return i < 0 ? Math.floor((N - 1) / 2) : i;
})();

const ANGLE = [-4.2, 2.6, -1.4, 3.8, 1.7];

const PERIOD = [4.7, 5.9, 6.7, 5.3, 7.1, 6.1];

type Spot = { x: number; y: number; s: number; z: number };

const spotOf = (
  i: number,
  turn: number,
  orbit: number,
  depth: number,
): Spot => {
  const th = (i - turn) * ((Math.PI * 2) / N);
  const f = (Math.cos(th) + 1) / 2;
  return {
    x: Math.sin(th) * orbit,
    y: -(1 - f) * LEAN,
    s: mix(1 - clamp(depth, 0, DEPTH_MAX) / 200, 1, f),
    z: Math.round(f * 100),
  };
};

const write = (el: HTMLElement, sp: Spot, angle: number) => {
  el.style.transform = `translate(-50%, -50%) translate(${sp.x.toFixed(2)}px, ${sp.y.toFixed(2)}px) rotate(${angle}deg) scale(${sp.s.toFixed(4)})`;
  el.style.zIndex = String(sp.z);
};

const out = (t: number) => 1 - (1 - t) ** 4;

export function Carousel({
  orbit = ORBIT,
  depth = DEPTH,
  corner = CORNER,
  float = FLOAT,
  sink = SINK,
  settle = SETTLE,
  spin = 60,
  responsive = false,
  label = "Card carousel",
}: {
  orbit?: number;
  depth?: number;
  corner?: number;
  float?: number;
  sink?: number;
  settle?: number;
  spin?: number;
  responsive?: boolean;
  label?: string;
} = {}) {
  const still = useMotionReduced();

  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const frame = useRef<HTMLDivElement | null>(null);
  const [stageScale, setStageScale] = useState(1);
  const turn = useRef(OPENS_ON);
  const raf = useRef(0);
  const drag = useRef<{
    x0: number;
    t0: number;
    last: number;
    t: number;
    vx: number;
    moved: boolean;
    scale: number;
  } | null>(null);
  const suppressClick = useRef(false);
  const [held, setHeld] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pausedByButton, setPausedByButton] = useState(false);
  const [mediaLoaded, setMediaLoaded] = useState(false);

  useEffect(() => {
    if (mediaLoaded) return;
    if (typeof IntersectionObserver === "undefined") {
      setMediaLoaded(true);
      return;
    }
    const el = frame.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMediaLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mediaLoaded]);

  useIsoLayoutEffect(() => {
    if (!responsive || !frame.current) return;
    const element = frame.current;
    const measure = () => {
      const next = clamp(
        element.getBoundingClientRect().width / STAGE_W,
        0.35,
        1.35,
      );
      setStageScale((current) =>
        Math.abs(current - next) < 0.001 ? current : next,
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    return () => observer.disconnect();
  }, [responsive]);

  const paint = useCallback(() => {
    slots.current.forEach(
      (el, i) =>
        el &&
        write(
          el,
          spotOf(i, turn.current, orbit, depth),
          ANGLE[i % ANGLE.length],
        ),
    );
  }, [orbit, depth]);

  useIsoLayoutEffect(paint, [paint]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  useEffect(() => {
    if (!pausedByButton || typeof window === "undefined") return;
    const resume = () => setPausedByButton(false);
    window.addEventListener("scroll", resume, { passive: true });
    return () => window.removeEventListener("scroll", resume);
  }, [pausedByButton]);

  useEffect(() => {
    if (!spin || still || held || hovered || pausedByButton) return;
    let id = 0;
    let prev = 0;
    const step = (t: number) => {
      if (prev) turn.current += ((t - prev) / 1000) * (N / spin);
      prev = t;
      paint();
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [spin, still, held, hovered, pausedByButton, paint]);

  const glide = (to: number) => {
    cancelAnimationFrame(raf.current);
    const from = turn.current;
    if (still || from === to) {
      turn.current = to;
      paint();
      return;
    }
    const ms = BASE * rate(clamp(settle, 0, 100));
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      turn.current = mix(from, to, out(p));
      paint();
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const go = (d: number) => glide(Math.round(turn.current) + d);

  const down = (e: React.PointerEvent) => {
    cancelAnimationFrame(raf.current);
    suppressClick.current = false;
    const scale = e.currentTarget.getBoundingClientRect().width / STAGE_W || 1;
    drag.current = {
      x0: e.clientX,
      t0: turn.current,
      last: e.clientX,
      t: e.timeStamp,
      vx: 0,
      moved: false,
      scale,
    };
    setHeld(true);
  };

  const move = (e: React.PointerEvent) => {
    const g = drag.current;
    if (!g) return;
    const dx = e.clientX - g.x0;
    if (!g.moved && Math.abs(dx) > 3) {
      g.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* not a live pointer */
      }
    }

    const dt = Math.max(1, e.timeStamp - g.t);
    g.vx = (g.vx + (e.clientX - g.last) / dt) / 2;
    g.last = e.clientX;
    g.t = e.timeStamp;

    turn.current = g.t0 - dx / (PULL * g.scale);
    paint();
  };

  const up = () => {
    const g = drag.current;
    if (!g) return;
    drag.current = null;
    suppressClick.current = g.moved;
    setHeld(false);
    const carry = clamp((-g.vx * TOSS) / (PULL * g.scale), -MOST, MOST);
    const to = Math.round(turn.current + carry);
    glide(to);
  };

  const click = (e: React.MouseEvent) => {
    if (!suppressClick.current) return;
    e.preventDefault();
    e.stopPropagation();
    suppressClick.current = false;
  };

  const key = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    go(d);
  };

  const r = clamp(corner, 0, 40);

  return (
    <div className="car-shell">
      <button
        type="button"
        className="btn ghost car-side-btn"
        aria-label="Previous card"
        onClick={() => {
          setPausedByButton(true);
          go(-1);
        }}
      >
        <ChevronLeft size={18} aria-hidden="true" />
      </button>
      <div
        ref={frame}
        className="car-frame"
        style={{
          width: responsive ? "100%" : STAGE_W,
          height: responsive ? STAGE_H * stageScale : STAGE_H,
        }}
      >
        <div
          className="car"
          style={{
            width: STAGE_W,
            height: STAGE_H,
            transform: responsive ? `scale(${stageScale})` : undefined,
            transformOrigin: "top center",
          }}
        >
          <div
            className="car-track"
            data-held={held}
            role="group"
            aria-label={label}
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={key}
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onClickCapture={click}
          >
            {SHOTS.map((shot, i) => (
              <div
                key={shot.name}
                ref={(el) => {
                  slots.current[i] = el;
                }}
                className="car-slot"
                style={{ width: CARD_W, height: CARD_H }}
              >
                <a
                  className="car-link"
                  href={shot.to}
                  aria-label={`View ${shot.name}`}
                >
                  {/* The drift lives on its own element, so the
                      keyframes own this transform outright and
                      neither the ring nor the tilt ever writes
                      it. The period is per card and the
                      amplitudes are the knob. */}
                  <div
                    className="car-float"
                    style={{
                      animationName: float <= 0 ? "none" : undefined,
                      animationDuration: `${PERIOD[i % PERIOD.length]}s`,
                      ["--lift" as string]: `${((clamp(float, 0, 100) / 100) * 16).toFixed(2)}px`,
                      ["--sway" as string]: `${((clamp(float, 0, 100) / 100) * 1.4).toFixed(2)}deg`,
                    }}
                  >
                    <Card
                      shot={mediaLoaded ? shot.src : ""}
                      label={shot.name}
                      kind={shot.kind}
                      corner={r}
                      sink={sink}
                      off={held || still}
                    />
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
      <button
        type="button"
        className="btn ghost car-side-btn"
        aria-label="Next card"
        onClick={() => {
          setPausedByButton(true);
          go(1);
        }}
      >
        <ChevronRight size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

function Card({
  shot,
  label,
  kind,
  corner,
  sink,
  off,
}: {
  shot: string;
  label: string;
  kind: "Product" | "Service";
  corner: number;
  sink: number;
  off: boolean;
}) {
  const skin = useRef<HTMLDivElement | null>(null);
  const [pt, setPt] = useState({ x: 0, y: 0 });
  const [on, setOn] = useState(false);
  const still = useMotionReduced();

  const live = on && !off;
  const sx = useSpring(live ? pt.x : 0, 50, still);
  const sy = useSpring(live ? pt.y : 0, 50, still);
  const lit = useSpring(live ? 1 : 0, 50, still);

  const deep = clamp(sink, 0, 100) / 100;
  const max = deep * 13;
  const rx = -sy * max;
  const ry = sx * max;

  const px = ((sx + 1) / 2) * 100;
  const py = ((sy + 1) / 2) * 100;
  const dark = deep * 0.5 * lit;
  const rim = deep * 0.16 * lit;

  const track = (e: React.PointerEvent) => {
    const el = skin.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    setPt({
      x: clamp(((e.clientX - b.left) / b.width) * 2 - 1, -1, 1),
      y: clamp(((e.clientY - b.top) / b.height) * 2 - 1, -1, 1),
    });
    setOn(true);
  };

  return (
    <div
      ref={skin}
      className="car-card"
      role="img"
      aria-label={label}
      onPointerMove={track}
      onPointerOut={(e) => {
        const el = skin.current;
        const to = e.relatedTarget as Node | null;
        if (!el || !to || !el.contains(to)) setOn(false);
      }}
      onPointerCancel={() => setOn(false)}
      style={{
        borderRadius: corner,
        backgroundImage: shot ? `url(${withBase(shot)})` : undefined,
        transform: `translateZ(${(-10 * deep * lit).toFixed(2)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`,
        boxShadow: "0 12px 28px -10px rgba(var(--ink-rgb), 0.28)",
      }}
    >
      {/* the dent, and the rim opposite it. The shadow pools
          where the surface is deepest, under the pointer, and
          the light catches the far edge that has risen — the
          two are placed at mirrored points. This layer is what
          makes the transform read as a press. */}
      <span
        className="car-sheen"
        aria-hidden="true"
        style={{
          borderRadius: corner,
          backgroundImage: `radial-gradient(44% 36% at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(9, 14, 28, ${dark.toFixed(3)}) 0%, rgba(9, 14, 28, 0) 100%), radial-gradient(54% 44% at ${(100 - px).toFixed(1)}% ${(100 - py).toFixed(1)}%, rgba(255, 255, 255, ${rim.toFixed(3)}) 0%, rgba(255, 255, 255, 0) 100%)`,
        }}
      />
      <div className="car-caption">
        <span className="car-kind">{kind}</span>
        <strong className="car-title">{label}</strong>
      </div>
    </div>
  );
}
