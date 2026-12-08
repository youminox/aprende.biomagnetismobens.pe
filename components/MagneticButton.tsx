"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { trackCheckout } from "@/lib/config";

interface MagneticButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
  external?: boolean;
  track?: string;
  onClick?: () => void;
}

export default function MagneticButton({
  href,
  children,
  className = "",
  variant = "primary",
  external = false,
  track,
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.22, y: dy * 0.22 });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vino-600 cursor-pointer select-none";
  const styles = {
    primary:
      "bg-vino-600 text-white hover:bg-vino-800 shadow-lg shadow-vino-600/20 px-7 py-3.5 text-base sm:text-lg",
    secondary:
      "bg-white text-vino-800 hover:bg-vino-50 shadow-md px-7 py-3.5 text-base sm:text-lg",
    outline:
      "border-2 border-vino-600/30 text-tinta hover:border-vino-600 hover:bg-vino-50 px-6 py-3 text-base",
  };

  const combined = `${base} ${styles[variant]} ${className}`;
  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  const handleClick = () => {
    if (track) trackCheckout(track);
    onClick?.();
  };

  if (external || href.startsWith("http") || href === "#") {
    return (
      <a
        ref={ref}
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={style}
        className={combined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={style}
      className={combined}
    >
      {children}
    </Link>
  );
}
