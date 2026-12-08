"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BOOKS } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TOTAL = BOOKS.length;

function getSlot(idx: number, front: number) {
  return ((idx - front + TOTAL + 3) % TOTAL) - 3;
}

export default function BookStack() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(3);
  const frontRef = useRef(3);
  const cycleTlRef = useRef<gsap.core.Timeline | null>(null);
  const isHoveredRef = useRef(false);
  const isVisibleRef = useRef(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    frontRef.current = front;
  }, [front]);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const floatEl = floatRef.current;
      if (!wrapper || !floatEl) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const mm = gsap.matchMedia();

      // Gentle continuous float on outer stack
      gsap.to(floatEl, {
        y: -8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      mm.add(
        {
          isDesktop: "(min-width: 640px)",
          isMobile: "(max-width: 639px)",
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean };
          const spreadX = isDesktop ? 36 : 20;
          const cards = gsap.utils.toArray<HTMLElement>(
            wrapper.querySelectorAll(".fan-book")
          );
          if (!cards.length) return;

          let killed = false;

          const positionImmediate = (f: number) => {
            cards.forEach((card) => {
              const idx = Number(card.dataset.idx ?? 0);
              const slot = getSlot(idx, f);
              gsap.set(card, {
                rotation: slot * 8.5,
                x: slot * spreadX,
                y: Math.abs(slot) * 10,
                scale: slot === 0 ? 1.03 : 1 - Math.abs(slot) * 0.025,
              });
            });
          };

          positionImmediate(frontRef.current);

          const runCycle = () => {
            if (killed) return;
            const tl = gsap.timeline({
              onComplete: () => {
                if (!killed) runCycle();
              },
            });
            cycleTlRef.current = tl;

            if (isHoveredRef.current || !isVisibleRef.current) {
              tl.pause();
            }

            // a) Pause open
            tl.to({}, { duration: 1.4 });

            // b) Close into neat stack
            tl.to(cards, {
              rotation: (i) => (i - 3) * 1.1,
              x: 0,
              y: 0,
              scale: 0.96,
              duration: 0.8,
              ease: "power2.inOut",
              stagger: 0.02,
            });

            // c) Swap front book while stacked
            tl.call(() => {
              const nextFront = (frontRef.current + 1) % TOTAL;
              frontRef.current = nextFront;
              setFront(nextFront);
            });

            // Brief beat so React applies new z-index cleanly
            tl.to({}, { duration: 0.06 });

            // d) Fan open with new book in front
            tl.to(cards, {
              rotation: (_, el) => {
                const idx = Number((el as HTMLElement).dataset.idx ?? 0);
                return getSlot(idx, frontRef.current) * 8.5;
              },
              x: (_, el) => {
                const idx = Number((el as HTMLElement).dataset.idx ?? 0);
                return getSlot(idx, frontRef.current) * spreadX;
              },
              y: (_, el) => {
                const idx = Number((el as HTMLElement).dataset.idx ?? 0);
                return Math.abs(getSlot(idx, frontRef.current)) * 10;
              },
              scale: (_, el) => {
                const idx = Number((el as HTMLElement).dataset.idx ?? 0);
                const slot = getSlot(idx, frontRef.current);
                return slot === 0 ? 1.03 : 1 - Math.abs(slot) * 0.025;
              },
              duration: 1.0,
              ease: "back.out(1.4)",
              stagger: 0.02,
            });
          };

          runCycle();

          const st = ScrollTrigger.create({
            trigger: wrapper,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => {
              isVisibleRef.current = self.isActive;
              if (self.isActive && !isHoveredRef.current) {
                cycleTlRef.current?.play();
              } else {
                cycleTlRef.current?.pause();
              }
            },
          });

          return () => {
            killed = true;
            st.kill();
            cycleTlRef.current?.kill();
          };
        }
      );

      return () => mm.revert();
    },
    { scope: wrapperRef }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 10 });
  };

  const handleMouseEnter = () => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    isHoveredRef.current = true;
    cycleTlRef.current?.pause();
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    setTilt({ rx: 0, ry: 0 });
    if (isVisibleRef.current) {
      cycleTlRef.current?.play();
    }
  };

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex h-[310px] sm:h-[370px] w-full max-w-xl items-center justify-center overflow-visible py-6"
      aria-label="Los 7 libros del Pack de Salud 2027 en abanico animado"
    >
      <div
        ref={floatRef}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 0.25s ease-out",
        }}
        className="relative flex h-full w-full items-center justify-center"
      >
        {/* Dynamic ground shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 h-7 w-64 sm:w-80 rounded-full bg-vino-950/15 blur-xl"
        />

        {BOOKS.map((book, idx) => {
          const slot = getSlot(idx, front);
          const z = 10 - Math.abs(slot);
          return (
            <div
              key={book.id}
              data-idx={idx}
              style={{
                zIndex: z,
                transform: `rotate(${slot * 8.5}deg) translateX(${slot * 26}px) translateY(${Math.abs(slot) * 10}px)`,
              }}
              className="fan-book absolute w-32 sm:w-44 aspect-[3/4] rounded-lg overflow-hidden book-shadow border border-black/10 bg-white will-change-transform"
            >
              <Image
                src={book.cover}
                alt={book.title}
                fill
                sizes="(max-width: 640px) 128px, 176px"
                className="object-cover"
                priority={idx === 3}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
