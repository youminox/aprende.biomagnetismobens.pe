"use client";

import { useEffect, useRef } from "react";

/**
 * Líneas de campo magnético que se curvan suavemente hacia el cursor en escritorio.
 * Estático en móvil o cuando el usuario prefiere movimiento reducido.
 */
export default function FieldLines({
  stroke = "rgba(159, 35, 59, 0.14)",
  className = "",
}: {
  stroke?: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFine = window.matchMedia("(pointer: fine)").matches;

    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false };
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.15;

      const lines = 11;
      const stepX = 28;
      for (let i = 0; i < lines; i++) {
        const baseY = ((i + 0.5) / lines) * height;
        ctx.beginPath();
        for (let x = 0; x <= width; x += stepX) {
          let y = baseY + Math.sin(x * 0.005 + i * 0.7) * 14;
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            const radius = 220;
            if (dist < radius && dist > 1) {
              const force = Math.pow(1 - dist / radius, 2) * 34;
              y += (dy > 0 ? -1 : 1) * force * (1 - Math.abs(dx) / radius);
            }
          }
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize);

    if (!prefersReduced && isFine) {
      const parent = canvas.parentElement;
      parent?.addEventListener("mousemove", onMove);
      parent?.addEventListener("mouseleave", onLeave);

      const loop = () => {
        pointer.x += (pointer.targetX - pointer.x) * 0.12;
        pointer.y += (pointer.targetY - pointer.y) * 0.12;
        draw();
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        parent?.removeEventListener("mousemove", onMove);
        parent?.removeEventListener("mouseleave", onLeave);
      };
    }

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, [stroke]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
