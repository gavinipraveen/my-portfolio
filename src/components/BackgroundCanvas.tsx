// src/components/BackgroundCanvas.tsx
import React, { useEffect, useRef } from "react";

type Vec = { x: number; y: number; vx: number; vy: number };

const COUNT = 95;            // number of nodes
const LINK_DIST = 150;       // neighbor link distance
const TRI_OPACITY = 0.035;   // triangle fill alpha (very subtle)
const DOT_SIZE = 1.8;        // particle size

// --- “smooth & slow” physics knobs ---
const FRICTION = 0.988;      // velocity damping (closer to 1 = more glide)
const NOISE_ACCEL = 0.004;   // tiny wander accel
const MAX_SPEED = 0.55;      // hard cap on speed (px / frame)
const BOUNCE_PADDING = 30;   // soft screen bounds

// Mouse field
const MOUSE_R = 280;         // influence radius
const MOUSE_LINES = 8;       // links to cursor
const MOUSE_FORCE_REPEL = 0.008;   // repel strength (slow & smooth)
const MOUSE_FORCE_ATTRACT = 0.006; // attract strength (slightly softer)

// Helpers
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function BackgroundCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;

    const state = {
      w: 0,
      h: 0,
      nodes: [] as Vec[],
      t: 0,
      // mouse (smoothed)
      mouse: { x: 0, y: 0, tx: 0, ty: 0, down: false },
      // mode toggle: false=repel, true=attract
      attract: false,
    };

    // Resize
    const resize = () => {
      state.w = canvas.width = window.innerWidth;
      state.h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Init nodes
    const init = () => {
      state.nodes = [];
      for (let i = 0; i < COUNT; i++) {
        const x = Math.random() * state.w;
        const y = Math.random() * state.h;
        const angle = Math.random() * Math.PI * 2;
        const speed = MAX_SPEED * 0.4 * Math.random(); // start slow
        state.nodes.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
        });
      }
    };
    init();

    // Mouse handlers
    const onMove = (e: MouseEvent) => {
      state.mouse.tx = e.clientX;
      state.mouse.ty = e.clientY;
    };
    const onDown = () => {
      state.attract = !state.attract; // toggle mode
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);

    // Draw glow dot
    const dot = (p: Vec) => {
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 8);
      g.addColorStop(0, "rgba(0, 209, 255, 0.9)");
      g.addColorStop(1, "rgba(0, 209, 255, 0.0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, DOT_SIZE, 0, Math.PI * 2);
      ctx.fill();
    };

    // Draw link
    const link = (a: Vec, b: Vec, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    // Draw subtle triangle fill
    const tri = (a: Vec, b: Vec, c: Vec) => {
      ctx.globalAlpha = TRI_OPACITY;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(c.x, c.y);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    };

    const step = () => {
      rafRef.current = requestAnimationFrame(step);
      state.t += 0.016;

      // Smooth mouse position
      state.mouse.x = lerp(state.mouse.x, state.mouse.tx, 0.12);
      state.mouse.y = lerp(state.mouse.y, state.mouse.ty, 0.12);

      // Clear with a mild fade to keep trails soft
      ctx.clearRect(0, 0, state.w, state.h);
      ctx.fillStyle = "rgba(0, 10, 16, 0.08)";
      ctx.fillRect(0, 0, state.w, state.h);

      // Styles
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(0, 209, 255, 0.25)";
      ctx.fillStyle = "rgba(0, 209, 255, 0.18)";

      // Physics
      for (let i = 0; i < state.nodes.length; i++) {
        const p = state.nodes[i];

        // soft wander (very smooth)
        const ang = Math.sin(state.t * 0.3 + i) * 0.6 + Math.cos(state.t * 0.5 + i * 0.7) * 0.4;
        p.vx += Math.cos(ang) * NOISE_ACCEL;
        p.vy += Math.sin(ang) * NOISE_ACCEL;

        // mouse field
        const dx = p.x - state.mouse.x;
        const dy = p.y - state.mouse.y;
        const d2 = dx * dx + dy * dy;
        const r2 = MOUSE_R * MOUSE_R;
        if (d2 < r2) {
          const d = Math.sqrt(d2) || 0.0001;
          const nx = dx / d;
          const ny = dy / d;
          const falloff = 1 - d / MOUSE_R; // 1 near cursor -> 0 at edge
          const force = (state.attract ? -MOUSE_FORCE_ATTRACT : MOUSE_FORCE_REPEL) * falloff;
          // eased push/pull
          p.vx += nx * force;
          p.vy += ny * force;
        }

        // friction + clamp
        p.vx *= FRICTION;
        p.vy *= FRICTION;
        const sp = Math.hypot(p.vx, p.vy);
        if (sp > MAX_SPEED) {
          p.vx = (p.vx / sp) * MAX_SPEED;
          p.vy = (p.vy / sp) * MAX_SPEED;
        }

        // integrate
        p.x += p.vx;
        p.y += p.vy;

        // soft bounds (bounce very gently)
        if (p.x < -BOUNCE_PADDING) p.x = state.w + BOUNCE_PADDING;
        if (p.x > state.w + BOUNCE_PADDING) p.x = -BOUNCE_PADDING;
        if (p.y < -BOUNCE_PADDING) p.y = state.h + BOUNCE_PADDING;
        if (p.y > state.h + BOUNCE_PADDING) p.y = -BOUNCE_PADDING;
      }

      // draw links + triangles
      for (let i = 0; i < state.nodes.length; i++) {
        const a = state.nodes[i];
        // nearest two neighbors within LINK_DIST
        let n1 = -1, n2 = -1;
        let d1 = Infinity, d2 = Infinity;

        for (let j = i + 1; j < state.nodes.length; j++) {
          const b = state.nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK_DIST) {
            const alpha = clamp(1 - d / LINK_DIST, 0, 1) * 0.6;
            link(a, b, alpha * 0.6);
            if (d < d1) { d2 = d1; n2 = n1; d1 = d; n1 = j; }
            else if (d < d2) { d2 = d; n2 = j; }
          }
        }
        if (n1 >= 0 && n2 >= 0) {
          tri(a, state.nodes[n1], state.nodes[n2]);
        }
      }

      // draw nodes
      for (let i = 0; i < state.nodes.length; i++) {
        dot(state.nodes[i]);
      }

      // cursor halo + reactive lines
      if (!isNaN(state.mouse.x)) {
        // halo
        const g = ctx.createRadialGradient(state.mouse.x, state.mouse.y, 0, state.mouse.x, state.mouse.y, 90);
        g.addColorStop(0, "rgba(0, 209, 255, 0.18)");
        g.addColorStop(1, "rgba(0, 209, 255, 0.0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(state.mouse.x, state.mouse.y, 90, 0, Math.PI * 2);
        ctx.fill();

        // connect to nearest MOUSE_LINES
        const nearest: { j: number; d: number }[] = [];
        for (let j = 0; j < state.nodes.length; j++) {
          const p = state.nodes[j];
          const d = Math.hypot(p.x - state.mouse.x, p.y - state.mouse.y);
          if (d < MOUSE_R) nearest.push({ j, d });
        }
        nearest.sort((a, b) => a.d - b.d);
        ctx.strokeStyle = "rgba(0, 209, 255, 0.38)";
        for (let k = 0; k < Math.min(MOUSE_LINES, nearest.length); k++) {
          const p = state.nodes[nearest[k].j];
          ctx.globalAlpha = clamp(1 - nearest[k].d / MOUSE_R, 0, 1);
          ctx.beginPath();
          ctx.moveTo(state.mouse.x, state.mouse.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "rgba(0, 209, 255, 0.25)";
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
    };
  }, []);

  return <canvas id="bg-canvas" ref={ref} />;
}