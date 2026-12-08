"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = ref.current;
      if (!el) return;

      const fromVars: gsap.TweenVars = {
        opacity: 0,
        duration: 0.75,
        delay,
        ease: "power3.out",
      };
      if (direction === "up") fromVars.y = 28;
      if (direction === "left") fromVars.x = -32;
      if (direction === "right") fromVars.x = 32;

      gsap.from(el, {
        ...fromVars,
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true,
        },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function WordReveal({
  text,
  className = "",
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = ref.current;
      if (!el) return;
      const spans = el.querySelectorAll(".word-span");
      gsap.from(spans, {
        yPercent: 40,
        opacity: 0,
        stagger: 0.035,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
          <span className="word-span inline-block">{w}</span>
        </span>
      ))}
    </Tag>
  );
}

export function Stagger({
  children,
  className = "",
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = ref.current;
      if (!el) return;
      const explicit = el.querySelectorAll<HTMLElement>("[data-stagger]");
      const targets = explicit.length ? Array.from(explicit) : Array.from(el.children);
      if (!targets.length) return;

      gsap.from(targets, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  dark = false,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = ref.current;
      if (!el) return;
      const eyebrowEl = el.querySelector(".sh-eyebrow");
      const textEl = el.querySelector(".sh-text");
      if (eyebrowEl) {
        gsap.from(eyebrowEl, {
          opacity: 0,
          y: 12,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      }
      if (textEl) {
        gsap.from(textEl, {
          opacity: 0,
          y: 16,
          delay: 0.2,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      }
    },
    { scope: ref }
  );

  const alignCls = align === "center" ? "text-center mx-auto" : "";

  return (
    <div ref={ref} className={`max-w-2xl ${alignCls} ${className}`}>
      {eyebrow && (
        <span
          className={`sh-eyebrow inline-block text-xs font-bold uppercase tracking-widest ${
            dark
              ? "rounded-full bg-white/15 px-3.5 py-1 text-white"
              : "text-vino-600"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <WordReveal
        text={title}
        as="h2"
        className={`mt-2 font-serif text-3xl sm:text-5xl font-bold leading-tight ${
          dark ? "text-white" : "text-tinta"
        }`}
      />
      {text && (
        <p
          className={`sh-text mt-3 text-base sm:text-lg leading-relaxed ${
            dark ? "text-vino-100" : "text-gris"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}

export function ClipReveal({
  children,
  className = "",
  parallax = false,
}: {
  children: React.ReactNode;
  className?: string;
  parallax?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = ref.current;
      if (!el) return;

      gsap.fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );

      if (parallax) {
        const inner = el.querySelector("img");
        if (inner) {
          gsap.fromTo(
            inner,
            { yPercent: -6, scale: 1.08 },
            {
              yPercent: 6,
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      }
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function ParallaxPair({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = ref.current;
      if (!el) return;
      const items = el.querySelectorAll<HTMLElement>("[data-parallax]");
      items.forEach((item, i) => {
        const dir = i % 2 === 0 ? -8 : 8;
        gsap.fromTo(
          item,
          { yPercent: -dir },
          {
            yPercent: dir,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
