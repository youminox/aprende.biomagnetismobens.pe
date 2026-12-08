import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BOOKS,
  BONUS,
  DISCOUNT_PCT,
  HOTMART_PACK_URL,
  PRICE,
  PRICE_BEFORE,
  SITE_URL,
  TOTAL_BOOK_PAGES,
  WHATSAPP,
} from "@/lib/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReadingProgress from "@/components/ReadingProgress";
import {
  Countdown,
  OfferClosed,
  OfferOpen,
  OfferProvider,
} from "@/components/OfferContext";
import MagneticButton from "@/components/MagneticButton";
import BookStack from "@/components/BookStack";
import TeamSelector from "@/components/TeamSelector";
import HorizontalBooks from "@/components/HorizontalBooks";
import PageLens from "@/components/PageLens";
import { Reveal, WordReveal } from "@/components/Reveal";
import Counter from "@/components/Counter";
import FieldLines from "@/components/FieldLines";
import FaqAccordion, { FaqItem } from "@/components/FaqAccordion";
import { StickyMobileCTA, WhatsAppFloat } from "@/components/StickyBars";

export const metadata: Metadata = {
  title: "Pack de Salud 2027 · 7 libros en PDF + Bonus",
  description:
    "Descarga los 7 libros de biomagnetismo, biodescodificación y nutrición en una sola compra. 50% de descuento hasta el 31 de diciembre de 2026.",
  alternates: { canonical: `${SITE_URL}/pack` },
  openGraph: {
    title: "Pack de Salud 2027 · 7 libros en PDF",
    description:
      "7 libros en PDF (+1,100 páginas) para conocerte mejor y estudiar biomagnetismo, emociones y nutrición. 50% off hasta el 31 de diciembre.",
    url: `${SITE_URL}/pack`,
    images: [{ url: "/img/og.webp", width: 1200, height: 630 }],
  },
};

const PACK_FAQS: FaqItem[] = [
  {
    q: "¿Los libros son físicos o digitales?",
    a: "Son 100% digitales en formato PDF, reunidos en una sola descarga inmediata. Puedes leerlos desde tu celular, tablet o computadora sin esperar envíos.",
  },
  {
    q: "¿Cómo puedo pagar desde Perú o desde otro país?",
    a: "El pago se procesa de forma segura a través de Hotmart. Según tu país, puedes pagar con tarjeta de crédito o débito, PayPal, y métodos locales habilitados (como PagoEfectivo o Yape donde aplique). Hotmart convierte el monto automáticamente a tu moneda.",
  },
  {
    q: "¿Puedo imprimir los PDFs?",
    a: "Sí, puedes descargarlos en tu dispositivo e imprimir las páginas o fichas que necesites para tu estudio y uso personal.",
  },
  {
    q: "¿Hasta cuándo está disponible el 50% de descuento?",
    a: "La oferta de fin de año a US$ 49.99 está disponible únicamente hasta el 31 de diciembre de 2026 (23:59 hora de Perú). Pasada esa fecha, la oferta se cierra.",
  },
  {
    q: "¿Este material sustituye una consulta médica?",
    a: "No. Todo el contenido es estrictamente educativo y de consulta. No reemplaza la evaluación, el diagnóstico ni los tratamientos indicados por profesionales de la salud.",
  },
  {
    q: "¿Qué pasa si tengo dudas al descargar o abrir los archivos?",
    a: "Apenas completes el pago recibirás un correo automático de Hotmart con tu acceso. Además, tienes soporte directo por WhatsApp para ayudarte si necesitas una mano.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Pack de Salud 2027 — 7 libros en PDF + Bonus",
  description:
    "Colección digital de 7 libros en PDF sobre biomagnetismo, biodescodificación ilustrada, atlas visual y nutrición.",
  image: `${SITE_URL}/img/og.webp`,
  brand: { "@type": "Brand", name: "Biomagnetismo Bens" },
  offers: {
    "@type": "Offer",
    url: `${SITE_URL}/pack`,
    priceCurrency: "USD",
    price: PRICE.toFixed(2),
    priceValidUntil: "2026-12-31",
    availability: "https://schema.org/InStock",
  },
};

export default function PackPage() {
  return (
    <OfferProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress />

      {/* 0. Top announcement bar with live countdown */}
      <OfferOpen>
        <div className="bg-vino-800 text-white text-xs sm:text-sm py-2 px-4 text-center">
          <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="font-semibold">
              🎁 {DISCOUNT_PCT}% de descuento por fin de año · Termina el 31 de
              diciembre de 2026
            </span>
            <span className="hidden sm:inline opacity-50">|</span>
            <Countdown compact />
          </div>
        </div>
      </OfferOpen>

      <Header ctaHref={HOTMART_PACK_URL} ctaLabel={`Comprar US$ ${PRICE}`} />

      <main>
        {/* Closed banner when DEADLINE has passed (or ?estado=cerrado in dev) */}
        <OfferClosed>
          <section className="bg-vino-950 text-white py-20 px-4 text-center">
            <div className="mx-auto max-w-2xl space-y-5">
              <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-widest">
                Plazo finalizado
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold">
                La oferta del Pack de Salud 2027 terminó
              </h1>
              <p className="text-vino-200 text-lg">
                El periodo promocional cerró el 31 de diciembre de 2026. Puedes
                explorar el resto de nuestros libros y cursos o escribirnos por
                WhatsApp si tienes alguna consulta.
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-4">
                <Link
                  href="/"
                  className="rounded-full bg-white px-7 py-3.5 font-semibold text-vino-950 hover:bg-vino-100 transition-colors"
                >
                  Ir a la biblioteca principal
                </Link>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
          </section>
        </OfferClosed>

        {/* 1. Hero */}
        <section className="relative overflow-hidden bg-vino-50 pt-10 pb-16 sm:pt-16 sm:pb-24">
          <FieldLines />
          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-vino-300 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-vino-600 shadow-xs">
                <span>Pack de Salud 2027</span>
                <span>·</span>
                <span>7 libros en PDF</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-tinta leading-[1.08]">
                ¿Y si tu primera lectura de 2027 fuera una forma de conocerte
                mejor?
              </h1>

              <p className="text-lg sm:text-xl text-gris leading-relaxed max-w-xl">
                Reúne <strong>7 libros en PDF</strong> sobre biomagnetismo,
                biodescodificación y nutrición en una sola descarga. Empieza por
                el tema que te dé más curiosidad, sin tecnicismos.
              </p>

              <OfferOpen>
                <div className="rounded-2xl border border-vino-200 bg-white/90 p-5 backdrop-blur-sm shadow-sm max-w-md">
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm text-gris line-through">
                      US$ {PRICE_BEFORE.toFixed(2)}
                    </span>
                    <span className="font-serif text-4xl font-bold text-vino-600">
                      US$ {PRICE.toFixed(2)}
                    </span>
                    <span className="rounded-full bg-vino-100 px-2.5 py-0.5 text-xs font-bold text-vino-800">
                      -{DISCOUNT_PCT}% fin de año
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-gris">
                    Pago único · Descarga inmediata vía Hotmart · Solo hasta el
                    31 de diciembre de 2026
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <MagneticButton
                      href={HOTMART_PACK_URL}
                      track="hero-pack"
                      className="w-full sm:w-auto"
                    >
                      Quiero mi pack ahora →
                    </MagneticButton>
                    <a
                      href="#libros"
                      className="text-sm font-semibold text-vino-800 hover:underline px-2 py-2"
                    >
                      Ver los 7 libros
                    </a>
                  </div>
                </div>
              </OfferOpen>
            </div>

            <div className="lg:col-span-6">
              <BookStack />
            </div>
          </div>
        </section>

        {/* 2. Chips de datos + Marquee (estilo prunex1) */}
        <section className="border-y border-vino-200 bg-white py-8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-vino-600">
                <Counter end={7} />
              </p>
              <p className="text-sm text-gris font-medium">Libros en PDF</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-vino-600">
                <Counter end={TOTAL_BOOK_PAGES} prefix="+" />
              </p>
              <p className="text-sm text-gris font-medium">Páginas de estudio</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-vino-600">
                +1
              </p>
              <p className="text-sm text-gris font-medium">Póster Atlas Bonus</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-vino-600">
                100%
              </p>
              <p className="text-sm text-gris font-medium">
                Descarga inmediata
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-hidden border-t border-vino-100 pt-4">
            <div className="animate-marquee gap-8 text-xs font-bold uppercase tracking-widest text-gris/80">
              {[
                "Lectura en celular, tablet o PC",
                "•",
                "Acceso de por vida",
                "•",
                "Mapas anatómicos claros",
                "•",
                "Diccionario ilustrado de 751 páginas",
                "•",
                "Garantía Hotmart de 7 días",
                "•",
                "Lectura en celular, tablet o PC",
                "•",
                "Acceso de por vida",
                "•",
                "Mapas anatómicos claros",
                "•",
                "Diccionario ilustrado de 751 páginas",
                "•",
                "Garantía Hotmart de 7 días",
                "•",
              ].map((txt, idx) => (
                <span key={idx} className="whitespace-nowrap px-2">
                  {txt}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Team Selector */}
        <TeamSelector />

        {/* 4. Los 7 libros uno por uno (Horizontal pinned on desktop) */}
        <HorizontalBooks />

        {/* 5. Así se ve por dentro */}
        <PageLens />

        {/* 6. Para quién es / Para quién no es */}
        <section className="py-16 sm:py-24 bg-white border-y border-vino-200">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-vino-600">
                Sin rodeos
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-tinta">
                ¿Este pack es para ti?
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Reveal direction="left">
                <div className="h-full rounded-3xl border border-vino-200 bg-vino-50/70 p-7 sm:p-9">
                  <h3 className="font-serif text-2xl font-bold text-vino-800">
                    ✓ Es para ti si…
                  </h3>
                  <ul className="mt-5 space-y-3 text-tinta/90">
                    <li className="flex gap-3">
                      <span className="text-vino-600 font-bold">→</span>
                      <span>
                        Tienes curiosidad por el biomagnetismo, la
                        biodescodificación o la nutrición y quieres empezar
                        desde cero.
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-vino-600 font-bold">→</span>
                      <span>
                        Prefieres materiales visuales con mapas e ilustraciones
                        antes que libros llenos de tecnicismos.
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-vino-600 font-bold">→</span>
                      <span>
                        Ya estudias o practicas terapias y buscas un compendio
                        rápido de consulta para tener en tu tablet o PC.
                      </span>
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal direction="right">
                <div className="h-full rounded-3xl border border-black/10 bg-papel p-7 sm:p-9">
                  <h3 className="font-serif text-2xl font-bold text-tinta">
                    ✕ No es para ti si…
                  </h3>
                  <ul className="mt-5 space-y-3 text-gris">
                    <li className="flex gap-3">
                      <span className="font-bold">•</span>
                      <span>
                        Buscas un libro impreso enviado a domicilio (el pack es
                        100% PDF digital).
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold">•</span>
                      <span>
                        Esperas promesas mágicas o sustituir un diagnóstico y
                        tratamiento médico profesional.
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-bold">•</span>
                      <span>
                        Buscas un curso en video con clases en vivo (para eso
                        está la formación completa de Bencio).
                      </span>
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 7. Quién está detrás */}
        <section className="py-16 sm:py-24 bg-papel">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid gap-10 lg:grid-cols-12 items-center">
            <Reveal className="lg:col-span-5" direction="left">
              <div className="relative mx-auto max-w-sm aspect-[3/4] rounded-3xl overflow-hidden shadow-xl border border-vino-200">
                <Image
                  src="/img/bencio.webp"
                  alt="Bencio Lingán sosteniendo imanes de biomagnetismo"
                  fill
                  sizes="(max-width: 1024px) 90vw, 384px"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-vino-600">
                Quién reúne este material
              </span>
              <WordReveal
                text="Bencio Lingán · Biomagnetismo Bens"
                as="h2"
                className="font-serif text-3xl sm:text-5xl font-bold text-tinta leading-tight"
              />
              <p className="text-gris text-lg leading-relaxed">
                Biomagnetista con consultorio en Lima (Surco) y más de{" "}
                <strong className="text-tinta">20,000 terapias</strong>{" "}
                realizadas. Autor del manual completo y de los protocolos por
                enfermedad.
              </p>
              <p className="text-gris leading-relaxed">
                Su enfoque es directo: explicar los conceptos del
                biomagnetismo sin rodeos ni dogmas, con mapas claros y criterio
                responsable para que cualquier persona pueda leer, entender y
                acompañar su aprendizaje.
              </p>
              <div className="flex flex-wrap gap-3 pt-2 text-sm font-semibold text-vino-800">
                <span className="rounded-full bg-vino-100 px-4 py-1.5">
                  +20,000 sesiones
                </span>
                <span className="rounded-full bg-vino-100 px-4 py-1.5">
                  Consultorio en Surco, Lima
                </span>
                <span className="rounded-full bg-vino-100 px-4 py-1.5">
                  Autor de 5+ guías
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Resumen de qué incluye + Precio */}
        <section className="py-16 sm:py-24 bg-vino-800 text-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center space-y-3 mb-10">
              <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest">
                Todo en una sola descarga
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold">
                Resumen de tu Pack de Salud 2027
              </h2>
            </div>

            <div className="rounded-3xl bg-white text-tinta p-6 sm:p-10 shadow-2xl">
              <ul className="divide-y divide-vino-100">
                {BOOKS.map((b, i) => (
                  <li
                    key={b.id}
                    className="flex items-center justify-between gap-4 py-3.5 text-sm sm:text-base"
                  >
                    <span className="font-semibold">
                      {i + 1}. {b.title}
                    </span>
                    <span className="shrink-0 rounded-full bg-vino-50 px-3 py-0.5 text-xs font-bold text-vino-800">
                      {b.pages} págs.
                    </span>
                  </li>
                ))}
                <li className="flex items-center justify-between gap-4 py-3.5 text-sm sm:text-base bg-vino-50/80 px-3 rounded-xl mt-2">
                  <span className="font-bold text-vino-800">
                    🎁 {BONUS.title}
                  </span>
                  <span className="shrink-0 rounded-full bg-vino-600 px-3 py-0.5 text-xs font-bold text-white">
                    Gratis
                  </span>
                </li>
              </ul>

              <OfferOpen>
                <div className="mt-8 border-t border-vino-200 pt-7 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div>
                    <p className="text-sm text-gris">
                      Precio regular:{" "}
                      <span className="line-through">
                        US$ {PRICE_BEFORE.toFixed(2)}
                      </span>
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-4xl sm:text-5xl font-bold text-vino-600">
                        US$ {PRICE.toFixed(2)}
                      </span>
                      <span className="text-sm font-bold text-vino-800">
                        ({DISCOUNT_PCT}% OFF)
                      </span>
                    </div>
                    <p className="text-xs text-gris mt-1">
                      Disponible hasta el 31 de diciembre de 2026
                    </p>
                  </div>

                  <MagneticButton
                    href={HOTMART_PACK_URL}
                    track="summary-pack"
                    className="w-full sm:w-auto"
                  >
                    Descargar los 7 libros →
                  </MagneticButton>
                </div>
              </OfferOpen>
            </div>
          </div>
        </section>

        {/* 9. Cómo lo recibes (estilo prunex1) */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-vino-600">
                Proceso simple
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-tinta">
                Tres pasos y ya estás leyendo
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {[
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
              ].map((item) => (
                <Reveal key={item.step}>
                  <div className="h-full rounded-3xl border border-vino-200 bg-papel p-7">
                    <span className="font-serif text-4xl font-bold text-vino-600/35">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-serif text-xl font-bold text-tinta">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-gris leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Garantía Hotmart 7 días */}
        <section className="py-12 bg-vino-50 border-y border-vino-200">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-vino-600 bg-white font-serif text-2xl font-bold text-vino-600 shadow-sm">
              7 días
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-tinta">
                Garantía de satisfacción de 7 días en Hotmart
              </h2>
              <p className="mt-1 text-gris text-base">
                Si revisas el material y sientes que no es lo que esperabas,
                puedes solicitar el reembolso completo dentro de los primeros 7
                días directamente desde Hotmart, sin preguntas.
              </p>
            </div>
          </div>
        </section>

        {/* 11. FAQ */}
        <section className="py-16 sm:py-24 bg-papel">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-vino-600">
                Resolvemos tus dudas
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-tinta">
                Preguntas frecuentes
              </h2>
            </div>
            <FaqAccordion items={PACK_FAQS} />
          </div>
        </section>

        {/* 12. CTA Final */}
        <OfferOpen>
          <section className="relative overflow-hidden bg-vino-950 text-white py-20 sm:py-28">
            <FieldLines stroke="rgba(255, 255, 255, 0.12)" />
            <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 text-center space-y-6">
              <p className="text-xs font-bold uppercase tracking-widest text-vino-300">
                Pack de Salud 2027 · 50% de descuento
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">
                Que tu deseo de salud y prosperidad para 2027 empiece con algo
                concreto 🌿
              </h2>
              <p className="text-vino-200 text-lg">
                Descarga los 7 libros en PDF + el póster atlas bonus hoy por{" "}
                <strong className="text-white">US$ {PRICE.toFixed(2)}</strong>{" "}
                (antes US$ {PRICE_BEFORE.toFixed(2)}).
              </p>
              <div className="flex justify-center pt-1">
                <Countdown />
              </div>
              <div className="pt-3 flex flex-wrap justify-center gap-4">
                <MagneticButton
                  href={HOTMART_PACK_URL}
                  variant="secondary"
                  track="final-cta-pack"
                >
                  Descargar mis 7 libros ahora →
                </MagneticButton>
              </div>
              <p className="text-xs text-vino-300/80 pt-2">
                Solo hasta el 31 de diciembre de 2026 · Pago seguro con Hotmart ·
                Garantía de 7 días
              </p>
            </div>
          </section>
        </OfferOpen>
      </main>

      <Footer />
      <WhatsAppFloat href={WHATSAPP} />
      <StickyMobileCTA />
    </OfferProvider>
  );
}
