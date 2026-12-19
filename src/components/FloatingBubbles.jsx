import { useEffect, useRef } from "react";
import { stillness } from "../lib/motion";

const BUBBLES = [
  { size: 420, period: 19, phase: 0.7 },
  { size: 340, period: 26, phase: 2.3 },
  { size: 290, period: 17, phase: 4.1 },
  { size: 250, period: 15, phase: 3.2 },
  { size: 210, period: 25, phase: 5.2 },
  { size: 150, period: 22, phase: 1.6 },
  { size: 110, period: 20, phase: 5.9 },
];

const SLOTS = [0, 6, 1, 5, 2, 4, 3];

const CRUISE = 14;
const MAX_SPEED = 580;
const REPEL = 370;
const SHOVE = 3600;
const RESTITUTION = 0.92;
const MIN_BOUNCE = 85;
const SQUASH = 0.22;
const SQ_STIFF = 900; // /s²  (ω ≈ 30/s, one press ≈ 0.21s)
const SQ_DAMP = 9; // /s  (ζ ≈ 0.15 — two or three visible wobbles)
const EDGE = 0.8;

export default function FloatingBubbles({ seed = 0, scale = 1 }) {
  const ref = useRef(null);

  useEffect(() => {
    const layer = ref.current;
    if (!layer) return;
    const bubbles = BUBBLES.map((b) => ({
      ...b,
      size: Math.max(40, Math.round(b.size * scale)),
    }));
    const nodes = bubbles.map((b, i) => {
      const el = document.createElement("span");
      el.className = `blob ${BUBBLES[i].size >= 300 ? "blob-lg" : BUBBLES[i].size >= 200 ? "blob-md" : "blob-sm"}`;
      el.style.width = `${b.size}px`;
      el.style.height = `${b.size}px`;
      layer.appendChild(el);
      return el;
    });

    const state = bubbles.map((b, i) => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      heading: b.phase + seed + (i / BUBBLES.length) * Math.PI * 2,
      placed: false,
      sq: 0,
      sqVel: 0,
      sqAngle: 0,
    }));

    let cursor = null;
    let raf = 0;
    let prev = 0;
    let running = false;

    const paint = (now) => {
      raf = 0;
      const dt = Math.min(0.05, prev ? (now - prev) / 1000 : 0.016);
      prev = now;
      const rect = layer.getBoundingClientRect();
      const c = cursor
        ? { x: cursor.x - rect.left, y: cursor.y - rect.top }
        : null;
      const still = stillness();
      const t = now / 1000;

      bubbles.forEach((b, i) => {
        const s = state[i];
        const el = nodes[i];

        if (!s.placed && rect.width > 0) {
          const slot = SLOTS[i] ?? i;
          s.x = ((slot + 0.5) / BUBBLES.length) * rect.width;
          s.y = (slot % 2 ? 0.72 : 0.3) * rect.height;
          s.placed = true;
        }

        if (still || !s.placed) {
          el.style.transform = `translate(-50%, -50%) translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`;
          return;
        }

        s.heading +=
          Math.sin((t * Math.PI * 2) / b.period + b.phase + seed) * 0.35 * dt;
        let vx = Math.cos(s.heading) * CRUISE;
        let vy = Math.sin(s.heading) * CRUISE * 0.7;

        const cx = s.x;
        const cy = s.y;
        if (c) {
          const dx = cx - c.x;
          const dy = cy - c.y;
          const d = Math.hypot(dx, dy) || 1;
          const reach = b.size / 2 + REPEL;
          if (d < reach) {
            const f = 1 - d / reach;
            vx += (dx / d) * f * f * SHOVE * dt;
            vy += (dy / d) * f * f * SHOVE * dt;
          }
        }

        const speed = Math.hypot(vx, vy);
        const cap = Math.min(MAX_SPEED, Math.max(CRUISE, speed));
        s.vx = s.vx + (vx - s.vx) * Math.min(1, dt * 2.2);
        s.vy = s.vy + (vy - s.vy) * Math.min(1, dt * 2.2);
        const sp = Math.hypot(s.vx, s.vy);
        if (sp > cap) {
          s.vx = (s.vx / sp) * cap;
          s.vy = (s.vy / sp) * cap;
        }

        s.x += s.vx * dt;
        s.y += s.vy * dt;

        const r = b.size * 0.5 * EDGE;
        if (s.x < r) {
          s.sqVel = Math.min(10, s.sqVel + Math.abs(s.vx) / 40);
          s.sqAngle = 0;
          s.x = r;
          s.vx = Math.abs(s.vx);
          s.heading = Math.PI - s.heading;
        } else if (s.x > rect.width - r) {
          s.sqVel = Math.min(10, s.sqVel + Math.abs(s.vx) / 40);
          s.sqAngle = 0;
          s.x = rect.width - r;
          s.vx = -Math.abs(s.vx);
          s.heading = Math.PI - s.heading;
        }
        if (s.y < r) {
          s.sqVel = Math.min(10, s.sqVel + Math.abs(s.vy) / 40);
          s.sqAngle = Math.PI / 2;
          s.y = r;
          s.vy = Math.abs(s.vy);
          s.heading = -s.heading;
        } else if (s.y > rect.height - r) {
          s.sqVel = Math.min(10, s.sqVel + Math.abs(s.vy) / 40);
          s.sqAngle = Math.PI / 2;
          s.y = rect.height - r;
          s.vy = -Math.abs(s.vy);
          s.heading = -s.heading;
        }

        s.sqVel += -s.sq * SQ_STIFF * dt;
        s.sqVel *= Math.exp(-SQ_DAMP * dt);
        s.sq += s.sqVel * dt;
        if (s.sq > 1) {
          s.sq = 1;
          s.sqVel = Math.min(s.sqVel, 0);
        } else if (s.sq < -0.45) {
          s.sq = -0.45;
          s.sqVel = Math.max(s.sqVel, 0);
        }
        const sq = s.sq;
        el.style.transform =
          `translate(-50%, -50%) translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)` +
          (Math.abs(sq) > 0.004
            ? ` rotate(${s.sqAngle.toFixed(3)}rad) scale(${(1 - SQUASH * sq).toFixed(3)}, ${(1 + SQUASH * sq).toFixed(3)})`
            : "");
      });

      if (!still) {
        for (let a = 0; a < state.length; a++) {
          for (let b = a + 1; b < state.length; b++) {
            const A = state[a];
            const B = state[b];
            if (!A.placed || !B.placed) continue;
            const ra = bubbles[a].size * 0.5 * EDGE;
            const rb = bubbles[b].size * 0.5 * EDGE;
            const dx = B.x - A.x;
            const dy = B.y - A.y;
            const d = Math.hypot(dx, dy) || 0.001;
            const min = ra + rb;
            if (d >= min) continue;
            const nx = dx / d;
            const ny = dy / d;
            const ma = ra * ra;
            const mb = rb * rb;
            const total = ma + mb;
            const overlap = min - d;
            A.x -= nx * overlap * (mb / total);
            A.y -= ny * overlap * (mb / total);
            B.x += nx * overlap * (ma / total);
            B.y += ny * overlap * (ma / total);
            const rvn = (A.vx - B.vx) * nx + (A.vy - B.vy) * ny;
            if (rvn <= 0) continue;
            const invM = 1 / ma + 1 / mb;
            const sep = Math.max(RESTITUTION * rvn, MIN_BOUNCE);
            const j = (rvn + sep) / invM;
            const avx = A.vx;
            const avy = A.vy;
            const bvx = B.vx;
            const bvy = B.vy;
            A.vx -= (j / ma) * nx;
            A.vy -= (j / ma) * ny;
            B.vx += (j / mb) * nx;
            B.vy += (j / mb) * ny;
            const dvA = Math.hypot(A.vx - avx, A.vy - avy);
            const dvB = Math.hypot(B.vx - bvx, B.vy - bvy);
            A.sqVel = Math.min(10, A.sqVel + dvA / 26);
            B.sqVel = Math.min(10, B.sqVel + dvB / 26);
            A.sqAngle = Math.atan2(ny, nx);
            B.sqAngle = A.sqAngle;
            const spA = Math.hypot(A.vx, A.vy);
            const spB = Math.hypot(B.vx, B.vy);
            if (spA > 1) A.heading = Math.atan2(A.vy, A.vx);
            if (spB > 1) B.heading = Math.atan2(B.vy, B.vx);
          }
        }
      }

      if (running) raf = requestAnimationFrame(paint);
    };

    const wake = () => {
      if (!raf && running) {
        prev = 0;
        raf = requestAnimationFrame(paint);
      }
    };

    const move = (e) => {
      if (e.pointerType === "touch") return;
      cursor = { x: e.clientX, y: e.clientY };
      wake();
    };
    const out = (e) => {
      if (e.relatedTarget) return;
      cursor = null;
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        running = true;
        wake();
      } else {
        running = false;
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      }
    });

    io.observe(layer);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", out, { passive: true });
    return () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", out);
      nodes.forEach((el) => el.remove());
    };
  }, [seed]);

  return <div ref={ref} className="blob-layer" aria-hidden="true" />;
}
