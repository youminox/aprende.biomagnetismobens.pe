"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { fmtUSD } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function PriceReveal({
  before,
  now,
  badge,
  size = "md",
}: {
  before: number;
  now: number;
  badge?: string;
  size?: "md" | "lg";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = ref.current;
      if (!el) return;
      const strike = el.querySelector(".price-strike");
      const finalPrice = el.querySelector(".price-final");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });

      if (strike) {
        tl.fromTo(
          strike,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.55, ease: "power2.out" }
        );
      }
      if (finalPrice) {
        tl.fromTo(
          finalPrice,
          { scale: 0.85, opacity: 0.5 },
          { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(2)" },
          0.35
        );
      }
    },
    { scope: ref }
  );

  const nowCls =
    size === "lg"
      ? "font-serif text-4xl sm:text-5xl font-bold text-vino-600"
      : "font-serif text-4xl font-bold text-vino-600";

  return (
    <div ref={ref} className="flex flex-wrap items-baseline gap-3">
      <span className="relative inline-block text-sm text-gris font-medium">
        {fmtUSD(before)}
        <span
          aria-hidden="true"
          className="price-strike absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 origin-left bg-vino-600"
        />
      </span>
      <span className={`price-final inline-block ${nowCls}`}>
        {fmtUSD(now)}
      </span>
      {badge && (
        <span className="rounded-full bg-vino-100 px-2.5 py-0.5 text-xs font-bold text-vino-800">
          {badge}
        </span>
      )}
    </div>
  );
}
