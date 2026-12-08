"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BOOKS, TEAMS, TeamId } from "@/lib/config";

gsap.registerPlugin(useGSAP);

export default function TeamSelector() {
  const [selected, setSelected] = useState<TeamId>("biomagnetismo");
  const cardRef = useRef<HTMLDivElement>(null);
  const team = TEAMS[selected];
  const recommendedBook = BOOKS.find((b) => b.id === team.bookId) ?? BOOKS[0];

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = cardRef.current;
      if (!el) return;
      const cover = el.querySelector(".team-cover");
      const promo = el.querySelector(".team-promo");
      if (cover) {
        gsap.fromTo(
          cover,
          { rotationY: -90, opacity: 0 },
          { rotationY: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
        );
      }
      if (promo) {
        gsap.fromTo(
          promo,
          { scale: 0.94, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.45, ease: "power2.out" }
        );
      }
    },
    { scope: cardRef, dependencies: [selected] }
  );

  return (
    <section
      className="transition-colors duration-500 py-16 sm:py-24"
      style={{ backgroundColor: team.bgSoftHex }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span
            className="inline-block rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-white transition-colors duration-500"
            style={{ backgroundColor: team.accentHex }}
          >
            Elige tu primera lectura
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-tinta leading-tight">
            ¿Team emociones, team biomagnetismo o team nutrición?
          </h2>
          <p className="mt-3 text-gris text-lg">
            Descarga los 7 libros juntos y empieza por el tema que más curiosidad
            te despierte hoy. Toca un equipo para ver por dónde arrancar:
          </p>
        </div>

        {/* Selector pills */}
        <div className="mt-8 flex flex-wrap gap-3" role="tablist" aria-label="Equipos de lectura">
          {(Object.keys(TEAMS) as TeamId[]).map((id) => {
            const t = TEAMS[id];
            const active = selected === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelected(id)}
                style={
                  active
                    ? { backgroundColor: t.accentHex, borderColor: t.accentHex }
                    : undefined
                }
                className={`rounded-full px-5 py-2.5 text-sm sm:text-base font-semibold border-2 transition-all cursor-pointer ${
                  active
                    ? "text-white shadow-md scale-[1.02]"
                    : "bg-white text-tinta border-black/10 hover:border-black/30"
                }`}
              >
                {t.name}
              </button>
            );
          })}
        </div>

        {/* Recommendation card */}
        <div
          ref={cardRef}
          className="mt-8 grid gap-8 lg:grid-cols-12 items-center rounded-3xl bg-white p-6 sm:p-10 shadow-sm border border-black/5"
        >
          <div key={selected} className="lg:col-span-7 space-y-4 fade-swap">
            <p
              className="text-xs font-bold uppercase tracking-widest transition-colors duration-300"
              style={{ color: team.accentHex }}
            >
              Ruta recomendada · {team.name}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-tinta">
              {team.startWith}
            </h3>
            <p className="text-gris leading-relaxed">{team.description}</p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
              <span
                className="rounded-lg px-3 py-1.5 font-semibold text-white"
                style={{ backgroundColor: team.accentHex }}
              >
                {recommendedBook.pages} páginas
              </span>
              <span className="text-gris font-medium">{team.tagline}</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center gap-4">
            <div
              key={`cover-${selected}`}
              className="team-cover relative w-36 sm:w-44 aspect-[3/4] rounded-xl overflow-hidden book-shadow border border-black/10 shrink-0"
            >
              <Image
                src={recommendedBook.cover}
                alt={recommendedBook.title}
                fill
                sizes="176px"
                className="object-cover"
              />
            </div>
            <div
              key={`promo-${selected}`}
              className="team-promo relative w-40 sm:w-48 aspect-square rounded-2xl overflow-hidden border border-black/10 shadow-sm hidden sm:block"
            >
              <Image
                src={team.promoImg}
                alt={team.name}
                fill
                sizes="192px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
