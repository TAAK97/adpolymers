'use client';

// Lightweight 3D mesh preview: canvas 2D, flat shaded, painter's sort, drag to rotate. No dependencies.
// Performance: renders only while on screen and the tab is visible, caps at ~30 fps while spinning,
// caps the pixel ratio at 2, and reads the canvas size from a ResizeObserver (never during a frame).
import { useEffect, type RefObject } from 'react';
import type { Geometry } from './estimator';

export function useMeshViewer(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  tris: Float32Array | null,
  geo: Geometry | null,
  opts: { spin?: number; fill?: number } = {},
) {
  const speed = opts.spin ?? 0.01, fillRatio = opts.fill ?? 0.62;
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !tris || !geo) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let yaw = 0.7, pitch = -0.5, spin = speed > 0, raf = 0, last = 0;
    let onScreen = true, pageVisible = !document.hidden;
    let drag: [number, number] | null = null;
    const n = tris.length / 9;
    const step = Math.max(1, Math.ceil(n / 60000));
    const count = Math.ceil(n / step);
    // Reused buffers: projected points, depth and shade per triangle, and a sort order.
    const P = new Float32Array(count * 9);
    const Z = new Float32Array(count);
    const S = new Float32Array(count);
    const order = new Uint32Array(count);
    const c = geo.center, size = Math.max(...geo.size) || 1;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      draw();
    };

    const draw = () => {
      const cw = canvas.width, ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const k = (Math.min(cw, ch) * fillRatio) / size, W = cw / 2, H = ch / 2;
      for (let t = 0, i = 0; i < n; i += step, t++) {
        const o = t * 9;
        for (let j = 0; j < 3; j++) {
          const x = tris[i * 9 + j * 3] - c[0], y = tris[i * 9 + j * 3 + 1] - c[1], z = tris[i * 9 + j * 3 + 2] - c[2];
          const x1 = x * cy - y * sy, y1 = x * sy + y * cy;
          P[o + j * 3] = x1; P[o + j * 3 + 1] = y1 * cp - z * sp; P[o + j * 3 + 2] = y1 * sp + z * cp;
        }
        const ux = P[o + 3] - P[o], uy = P[o + 4] - P[o + 1], uz = P[o + 5] - P[o + 2];
        const vx = P[o + 6] - P[o], vy = P[o + 7] - P[o + 1], vz = P[o + 8] - P[o + 2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz) || 1;
        Z[t] = P[o + 1] + P[o + 4] + P[o + 7];
        S[t] = Math.abs((nx * 0.3 - ny * 0.8 + nz * 0.5) / l);
        order[t] = t;
      }
      order.sort((a, b) => Z[b] - Z[a]);
      ctx.lineWidth = 1;
      ctx.lineJoin = 'round';
      for (let q = 0; q < count; q++) {
        const t = order[q], o = t * 9, g = Math.round(50 + 180 * S[t]);
        ctx.fillStyle = ctx.strokeStyle = `rgb(${Math.round(g * 0.2)},${Math.round(g * 0.75)},${g})`;
        ctx.beginPath();
        ctx.moveTo(W + P[o] * k, H - P[o + 2] * k);
        ctx.lineTo(W + P[o + 3] * k, H - P[o + 5] * k);
        ctx.lineTo(W + P[o + 6] * k, H - P[o + 8] * k);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    };

    const running = () => spin && onScreen && pageVisible;
    const loop = (now: number) => {
      raf = 0;
      if (!running()) return;
      if (now - last >= 33) { // ~30 fps is plenty for a slow turntable
        yaw += speed * ((now - last) / 16.7 || 1);
        last = now;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && running()) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) start(); else stop(); });
    io.observe(canvas);
    const vis = () => { pageVisible = !document.hidden; if (pageVisible) start(); else stop(); };
    document.addEventListener('visibilitychange', vis);

    const down = (e: PointerEvent) => { drag = [e.clientX, e.clientY]; spin = false; stop(); canvas.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      yaw += (e.clientX - drag[0]) * 0.01; pitch += (e.clientY - drag[1]) * 0.01; drag = [e.clientX, e.clientY]; draw();
    };
    const up = () => { drag = null; };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);

    resize();
    start();
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', vis);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
    };
  }, [canvasRef, tris, geo, speed, fillRatio]);
}
