"use client";

import React, { useRef, useState } from "react";

export default function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hover: false });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setState({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      gx: px * 100,
      gy: py * 100,
      hover: true,
    });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setState({ rx: 0, ry: 0, gx: 50, gy: 50, hover: false })}
      style={{
        transform: state.hover
          ? `perspective(900px) rotateX(${state.rx}deg) rotateY(${state.ry}deg) translateY(-2px)`
          : "perspective(900px) rotateX(0deg) rotateY(0deg)",
      }}
      className={`relative overflow-hidden transition-transform duration-200 ease-out ${className}`}
    >
      {state.hover && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 transition-opacity"
          style={{
            background: `radial-gradient(360px circle at ${state.gx}% ${state.gy}%, rgba(159, 35, 59, 0.10), transparent 60%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
