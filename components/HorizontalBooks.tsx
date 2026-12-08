"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BOOKS, BONUS } from "@/lib/config";
import { SectionHeading } from "./Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HorizontalBooks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const cards = gsap.utils.toArray<HTMLElement>(track.children);
      gsap.from(cards, {
        y: 28,
        opacity: 0,
        stagger: 0.08,
        duration: 0.65,
        ease: "power3.out",
        scrollTrigger: {
          trigger: track,
          start: "top 86%",
          once: true,
        },
      });

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.8,
            end: () => `+=${getDistance()}`,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="libros"
      className="relative overflow-hidden bg-papel py-16 sm:py-24 border-y border-vino-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-10">
        <SectionHeading
          eyebrow="Los 7 libros en PDF + 1 bonus"
          title="Todo lo que viene en tu descarga"
          text="En escritorio, sigue bajando para recorrer cada libro. En celular, desliza hacia los lados."
        />
      </div>

      {/* Track: horizontal scroll-snap on mobile, GSAP pinned track on lg+ */}
      <div
        ref={trackRef}
        className="flex gap-5 sm:gap-7 px-4 sm:px-6 lg:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-4 lg:pb-0 no-scrollbar"
      >
        {BOOKS.map((book, idx) => (
          <article
            key={book.id}
            className="snap-center shrink-0 w-[85vw] sm:w-[370px] rounded-3xl bg-white border border-vino-200 p-6 flex flex-col justify-between shadow-sm"
          >
            <div>
              <div className="flex items-start gap-4">
                <div className="relative w-24 aspect-[3/4] shrink-0 rounded-lg overflow-hidden book-shadow border border-black/10">
                  <Image
                    src={book.cover}
                    alt={book.title}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-vino-600">
                    <span>Libro 0{idx + 1}</span>
                    <span>·</span>
                    <span>{book.pages} págs.</span>
                  </div>
                  <h3 className="mt-1 font-serif text-xl font-bold text-tinta leading-snug">
                    {book.title}
                  </h3>
                  <p className="mt-1 text-xs text-gris">{book.author}</p>
                </div>
              </div>

              <ul className="mt-5 space-y-2 text-sm text-tinta/90">
                {book.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="text-vino-600 font-bold mt-0.5">✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-4 border-t border-vino-100">
              <p className="text-xs font-semibold text-vino-800">
                Ideal si: <span className="font-normal text-gris">{book.idealIf}</span>
              </p>
              {book.note && (
                <p className="mt-2 text-[11px] text-gris/85 leading-snug">
                  {book.note}
                </p>
              )}
            </div>
          </article>
        ))}

        {/* Bonus card */}
        <article className="snap-center shrink-0 w-[85vw] sm:w-[370px] rounded-3xl bg-vino-800 text-white p-6 flex flex-col justify-between shadow-md">
          <div>
            <div className="flex items-start gap-4">
              <div className="relative w-24 aspect-[3/4] shrink-0 rounded-lg overflow-hidden shadow-lg border border-white/20 bg-white">
                <Image
                  src={BONUS.cover}
                  alt={BONUS.title}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                  Regalo incluido
                </span>
                <h3 className="mt-2 font-serif text-xl font-bold leading-snug">
                  {BONUS.title}
                </h3>
                <p className="mt-1 text-xs text-vino-200">{BONUS.pages} páginas · Alta resolución</p>
              </div>
            </div>
            <p className="mt-5 text-sm text-vino-100 leading-relaxed">
              {BONUS.description}
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-white/15 text-xs text-vino-200">
            Se descarga junto con los 7 libros en tu acceso de Hotmart.
          </div>
        </article>
      </div>
    </section>
  );
}
