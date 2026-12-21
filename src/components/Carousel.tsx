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
      const dt = prev ? Math.min(Math.max((t - prev) / 16.67, 0), 2.5) : 1;
      prev = t;
      vel.current += (target - cur.current) * k * dt;
      vel.current *= Math.pow(d, dt);
      cur.current += vel.current * dt;
      if (Math.abs(target - cur.current) < 0.02 && Math.abs(vel.current) < 0.02) {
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

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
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

const spotOf = (i: number, turn: number, orbit: number, depth: number): Spot => {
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
}) {
  const stage = useRef<HTMLDivElement | null>(null);
  const slots = useRef<(HTMLDivElement | null)[]>([]);
  const [turn, setTurn] = useState(OPENS_ON);
  const still = useMotionReduced();
  const spun = useSpring(turn, settle, still);

  useIsoLayoutEffect(() => {
    const els = slots.current;
    for (let i = 0; i < N; i++) {
      const el = els[i];
      if (!el) continue;
      write(el, spotOf(i, spun, orbit, depth), ANGLE[i % ANGLE.length]);
    }
  }, [spun, orbit, depth]);

  const go = useCallback((dir: number) => {
    setTurn((t) => t + dir);
  }, []);

  return (
    <div className="car" style={{ width: STAGE_W, height: STAGE_H }} aria-label={label}>
      <div className="car-track" ref={stage}>
        {SHOTS.map((shot, i) => (
          <div
            className="car-slot"
            key={shot.name}
            ref={(el) => {
              slots.current[i] = el;
            }}
          >
            <a className="car-link" href={shot.to.startsWith("http") ? shot.to : undefined}>
              <Card
                shot={shot.src}
                label={shot.name}
                kind={shot.kind}
                corner={corner}
                sink={sink}
                off={still}
              />
            </a>
          </div>
        ))}
      </div>
      <button type="button" className="car-side-btn" aria-label="Previous" onClick={() => go(-1)}>
        <ChevronLeft size={22} />
      </button>
      <button type="button" className="car-side-btn" aria-label="Next" onClick={() => go(1)}>
        <ChevronRight size={22} />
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
  kind: string;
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
