"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BOOKS } from "@/lib/config";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function BookStack() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const cards = gsap.utils.toArray<HTMLElement>(".fan-book");
      if (!cards.length) return;

      const mid = (cards.length - 1) / 2;

      gsap.fromTo(
        cards,
        {
          rotation: (i) => (i - mid) * 2.5,
          x: (i) => (i - mid) * 6,
          y: (i) => Math.abs(i - mid) * 3,
        },
        {
          rotation: (i) => (i - mid) * 8.5,
          x: (i) => (i - mid) * 36,
          y: (i) => Math.abs(i - mid) * 10,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 25%",
            scrub: 0.7,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex h-[300px] sm:h-[360px] w-full max-w-xl items-center justify-center overflow-visible py-6"
      aria-label="Los 7 libros del Pack de Salud 2027 en abanico"
    >
      {BOOKS.map((book, idx) => {
        const mid = (BOOKS.length - 1) / 2;
        const z = BOOKS.length - Math.abs(idx - mid);
        return (
          <div
            key={book.id}
            style={{
              zIndex: Math.round(z),
              transform: `rotate(${(idx - mid) * 5.5}deg) translateX(${(idx - mid) * 22}px)`,
            }}
            className="fan-book absolute w-32 sm:w-44 aspect-[3/4] rounded-lg overflow-hidden book-shadow border border-black/10 bg-white transition-transform duration-300 hover:-translate-y-4"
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
  );
}
