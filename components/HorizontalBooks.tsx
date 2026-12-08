"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BOOKS, BONUS } from "@/lib/config";
import { SectionHeading } from "./Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TOTAL_CARDS = BOOKS.length + 1;

export default function HorizontalBooks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  const [hasSwiped, setHasSwiped] = useState(false);

  // Mobile scroll progress + one-time gentle nudge
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 1023px)").matches;

    let nudged = false;
    let nudgeTimer1: number | undefined;
    let nudgeTimer2: number | undefined;

    const cancelNudge = () => {
      if (nudgeTimer1) window.clearTimeout(nudgeTimer1);
      if (nudgeTimer2) window.clearTimeout(nudgeTimer2);
    };

    const onScroll = () => {
      const firstCard = track.firstElementChild as HTMLElement | null;
      const cardW = firstCard ? firstCard.offsetWidth + 20 : 340;
      const idx = Math.min(
        TOTAL_CARDS - 1,
        Math.max(0, Math.round(track.scrollLeft / cardW))
      );
      setActiveIdx(idx);
      if (idx >= 1) setHasSwiped(true);
      setAtEnd(
        track.scrollLeft + track.clientWidth >= track.scrollWidth - 24
      );
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("touchstart", cancelNudge, { passive: true });

    let obs: IntersectionObserver | undefined;
    if (isMobile && !prefersReduced) {
      obs = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && !nudged && track.scrollLeft === 0) {
            nudged = true;
            nudgeTimer1 = window.setTimeout(() => {
              if (track.scrollLeft === 0) {
                track.scrollTo({ left: 90, behavior: "smooth" });
                nudgeTimer2 = window.setTimeout(() => {
                  track.scrollTo({ left: 0, behavior: "smooth" });
                }, 700);
              }
            }, 350);
            obs?.disconnect();
          }
        },
        { threshold: 0.4 }
      );
      obs.observe(track);
    }

    return () => {
      cancelNudge();
      obs?.disconnect();
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("touchstart", cancelNudge);
    };
  }, []);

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
        const getDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 120);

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
      <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-6 sm:mb-10">
        <SectionHeading
          eyebrow="Los 7 libros en PDF + 1 bonus"
          title="Todo lo que viene en tu descarga"
          text="Recorre los 7 libros y el bonus."
        />

        {/* Mobile swipe hint pill */}
        <div
          className={`lg:hidden mt-4 inline-flex items-center gap-2 rounded-full border border-vino-300 bg-vino-50 px-4 py-1.5 text-xs font-bold text-vino-800 transition-opacity duration-300 ${
            hasSwiped ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <span aria-hidden="true" className="swipe-hint inline-block">
            👆
          </span>
          <span>Desliza para ver los 7 libros + bonus</span>
          <span aria-hidden="true" className="swipe-hint inline-block">
            →
          </span>
        </div>
      </div>

      {/* Carousel container with right-edge gradient hint on mobile */}
      <div className="relative">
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
                  Ideal si:{" "}
                  <span className="font-normal text-gris">{book.idealIf}</span>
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
                  <p className="mt-1 text-xs text-vino-200">
                    {BONUS.pages} páginas · Alta resolución
                  </p>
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

        {/* Right-edge fade hint on mobile */}
        <div
          aria-hidden="true"
          className={`lg:hidden pointer-events-none absolute right-0 top-0 bottom-4 w-12 bg-gradient-to-l from-papel to-transparent transition-opacity duration-300 ${
            atEnd ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>

      {/* Mobile progress dots + counter */}
      <div className="lg:hidden mt-3 flex items-center justify-center gap-3 px-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: TOTAL_CARDS }).map((_, i) => (
            <span
              key={i}
              className={`h-2 rounded-full transition-all duration-200 ${
                i === activeIdx ? "w-5 bg-vino-600" : "w-2 bg-vino-300"
              }`}
            />
          ))}
        </div>
        <span className="text-xs font-semibold tabular-nums text-gris">
          {activeIdx + 1} / {TOTAL_CARDS}
        </span>
      </div>
    </section>
  );
}
