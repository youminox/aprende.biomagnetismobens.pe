"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";

const SAMPLES = [
  {
    id: "protocolos",
    label: "Protocolos por enfermedad",
    caption: "Resfrío y tos: ubicación exacta de imanes y pares biomagnéticos.",
    src: "/img/inside/protocolos-1.webp",
  },
  {
    id: "biomagnetismo",
    label: "Biomagnetismo desde cero",
    caption: "Explicación visual del acortamiento y respuesta muscular con imanes.",
    src: "/img/inside/biomagnetismo-1.webp",
  },
  {
    id: "diccionario",
    label: "Diccionario de biodescodificación",
    caption: "Entradas ilustradas con índice alfabético y lectura emocional.",
    src: "/img/inside/diccionario-1.webp",
  },
  {
    id: "vitaminas",
    label: "Vitaminas y minerales",
    caption: "Fichas claras con deficiencias, funciones, fuentes e ingesta diaria.",
    src: "/img/inside/vitaminas-1.webp",
  },
  {
    id: "atlas",
    label: "La Red Sanadora · Atlas",
    caption: "Mapa por zonas y 30 fichas de consulta rápida.",
    src: "/img/inside/red-sanadora-1.webp",
  },
];

export default function PageLens() {
  const [activeId, setActiveId] = useState(SAMPLES[0].id);
  const [lens, setLens] = useState({ x: 50, y: 50, active: false });
  const boxRef = useRef<HTMLDivElement>(null);

  const current = SAMPLES.find((s) => s.id === activeId) ?? SAMPLES[0];

  const updatePoint = (clientX: number, clientY: number) => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    setLens({ x, y, active: true });
  };

  return (
    <section className="py-16 sm:py-24 paper-bg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-vino-600">
            Así se ven por dentro
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-tinta">
            Pasa el cursor o el dedo para acercarte
          </h2>
          <p className="mt-2 text-gris">
            Páginas reales extraídas directamente de los PDFs del pack. Nada de
            portadas vacías: gráficos, mapas y texto listo para leer.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-7 flex flex-wrap gap-2">
          {SAMPLES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                activeId === s.id
                  ? "bg-vino-600 text-white shadow-sm"
                  : "bg-white text-tinta border border-vino-200 hover:border-vino-600/50"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Interactive lens viewer */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8">
            <div
              ref={boxRef}
              onMouseMove={(e) => updatePoint(e.clientX, e.clientY)}
              onMouseLeave={() => setLens((l) => ({ ...l, active: false }))}
              onTouchMove={(e) => {
                if (e.touches[0]) updatePoint(e.touches[0].clientX, e.touches[0].clientY);
              }}
              onTouchEnd={() => setLens((l) => ({ ...l, active: false }))}
              className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-2xl border border-vino-300 bg-white shadow-lg cursor-zoom-in select-none"
            >
              <Image
                src={current.src}
                alt={current.label}
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-contain p-2 sm:p-4 transition-transform duration-150"
                style={
                  lens.active
                    ? {
                        transform: "scale(1.65)",
                        transformOrigin: `${lens.x}% ${lens.y}%`,
                      }
                    : undefined
                }
              />

              {/* Subtle spotlight ring */}
              {lens.active && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 h-28 w-28 rounded-full border-2 border-vino-600/50 bg-vino-600/5 shadow-inner"
                  style={{ left: `${lens.x}%`, top: `${lens.y}%` }}
                />
              )}

              <div className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-tinta/75 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                {lens.active ? "Explorando detalle" : "Pasa el cursor o desliza para hacer zoom"}
              </div>
            </div>
            <p className="mt-3 text-sm text-gris">{current.caption}</p>
          </div>

          {/* 3 visual mockups from Bencio */}
          <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-3">
            {[
              { src: "/img/promo/biomagnetismo.webp", alt: "Así se ve el biomagnetismo por dentro" },
              { src: "/img/promo/nutricion.webp", alt: "Empieza el 2027 explorando la salud" },
              { src: "/img/promo/emociones.webp", alt: "Diccionario de biodescodificación por dentro" },
            ].map((p) => (
              <div
                key={p.src}
                className="relative aspect-square lg:aspect-[16/10] rounded-xl overflow-hidden border border-vino-200 bg-white shadow-sm"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 1024px) 33vw, 320px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
