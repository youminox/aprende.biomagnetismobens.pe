"use client";

import { useState } from "react";
import Link from "next/link";
import { LINKS } from "@/lib/config";

const PATHS = [
  {
    id: "conocer",
    label: "Quiero conocer desde cero",
    title: "Empieza sin tecnicismos ni cursos largos",
    desc: "Si nunca has usado imanes y quieres entender la base con ejemplos visuales y tarjetas prácticas para tu día a día.",
    primaryLabel: "Ver Imanes para Casa",
    primaryHref: LINKS.imanes,
    external: true,
    secondaryLabel: "O llévate los 7 libros en PDF →",
    secondaryHref: "/pack",
  },
  {
    id: "casa",
    label: "Quiero leer y aplicar en casa",
    title: "Biblioteca completa para estudiar a tu ritmo",
    desc: "Combina guías visuales de biomagnetismo, protocolos por tema, diccionario de biodescodificación y nutrición en una sola descarga.",
    primaryLabel: "Ver Pack de Salud 2027",
    primaryHref: "/pack",
    external: false,
    secondaryLabel: "Ver Manual completo (PDF o físico) →",
    secondaryHref: LINKS.manual,
  },
  {
    id: "terapeuta",
    label: "Quiero formarme como terapeuta",
    title: "Formación de 7 módulos + acompañamiento",
    desc: "Aprende rastreo, bioenergética, protocolos y práctica profesional con acceso a comunidad privada en WhatsApp y Zoom mensual.",
    primaryLabel: "Conocer el Curso completo",
    primaryHref: LINKS.curso,
    external: true,
    secondaryLabel: "Ver Manual de estudio →",
    secondaryHref: LINKS.manual,
  },
];

export default function StartPathTabs() {
  const [active, setActive] = useState(PATHS[0].id);
  const current = PATHS.find((p) => p.id === active) ?? PATHS[0];

  return (
    <div className="rounded-3xl border border-vino-200 bg-white p-6 sm:p-10 shadow-sm">
      <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Rutas de aprendizaje">
        {PATHS.map((p) => {
          const isSelected = p.id === active;
          return (
            <button
              key={p.id}
              role="tab"
              aria-selected={isSelected}
              type="button"
              onClick={() => setActive(p.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                isSelected
                  ? "bg-vino-600 text-white shadow-sm"
                  : "bg-vino-50 text-tinta hover:bg-vino-100"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-12 items-center">
        <div className="md:col-span-8 space-y-3">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-tinta">
            {current.title}
          </h3>
          <p className="text-gris leading-relaxed">{current.desc}</p>
        </div>

        <div className="md:col-span-4 flex flex-col items-start md:items-end gap-3">
          {current.external ? (
            <a
              href={current.primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-vino-600 px-6 py-3 text-sm font-semibold text-white hover:bg-vino-800 transition-colors shadow-sm"
            >
              {current.primaryLabel} →
            </a>
          ) : (
            <Link
              href={current.primaryHref}
              className="rounded-full bg-vino-600 px-6 py-3 text-sm font-semibold text-white hover:bg-vino-800 transition-colors shadow-sm"
            >
              {current.primaryLabel} →
            </Link>
          )}

          {current.secondaryHref.startsWith("/") ? (
            <Link
              href={current.secondaryHref}
              className="text-sm font-semibold text-vino-800 hover:underline"
            >
              {current.secondaryLabel}
            </Link>
          ) : (
            <a
              href={current.secondaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-vino-800 hover:underline"
            >
              {current.secondaryLabel}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
