"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  {
    step: "01",
    title: "Pagas de forma segura",
    desc: "Haces clic en el botón y completas tu compra en la plataforma de Hotmart con tu método de pago preferido.",
  },
  {
    step: "02",
    title: "Recibes tu acceso al correo",
    desc: "En segundos te llega el enlace oficial de Hotmart a tu email para entrar a tu biblioteca.",
  },
  {
    step: "03",
    title: "Descargas los 7 PDFs",
    desc: "Guardas los libros y el póster bonus en tu celular, tablet o computadora para siempre.",
  },
];

export default function StepsLine() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const line = el.querySelector(".steps-progress-line");
        const nums = el.querySelectorAll(".step-num");

        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 78%",
                end: "center 52%",
                scrub: 0.6,
              },
            }
          );
        }

        nums.forEach((n, idx) => {
          gsap.to(n, {
            color: "#9F233B",
            duration: 0.4,
            delay: idx * 0.12,
            scrollTrigger: {
              trigger: el,
              start: "top 72%",
              once: true,
            },
          });
        });
      });

      mm.add("(max-width: 767px)", () => {
        const cards = el.querySelectorAll(".step-card");
        gsap.from(cards, {
          y: 22,
          opacity: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="relative">
      {/* Connecting horizontal line behind cards on desktop */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-16 right-16 top-12 h-[2px] bg-vino-200"
      >
        <div className="steps-progress-line h-full w-full origin-left bg-vino-600" />
      </div>

      <div className="relative z-10 grid gap-6 md:grid-cols-3">
        {STEPS.map((item) => (
          <div
            key={item.step}
            className="step-card h-full rounded-3xl border border-vino-200 bg-papel p-7 shadow-xs"
          >
            <span className="step-num inline-block rounded-2xl bg-papel pr-3 font-serif text-4xl font-bold text-vino-600/35">
              {item.step}
            </span>
            <h3 className="mt-3 font-serif text-xl font-bold text-tinta">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-gris leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
