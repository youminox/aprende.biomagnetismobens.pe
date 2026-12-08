import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  DISCOUNT_PCT,
  INSTAGRAM,
  LINKS,
  PRICE,
  PRICE_BEFORE,
  SITE_URL,
  WHATSAPP_HOME,
} from "@/lib/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FieldLines from "@/components/FieldLines";
import MagneticButton from "@/components/MagneticButton";
import Counter from "@/components/Counter";
import { Reveal, WordReveal } from "@/components/Reveal";
import BookStack from "@/components/BookStack";
import TiltCard from "@/components/TiltCard";
import StartPathTabs from "@/components/StartPathTabs";
import FaqAccordion, { FaqItem } from "@/components/FaqAccordion";
import { Countdown, OfferOpen, OfferProvider } from "@/components/OfferContext";
import { WhatsAppFloat } from "@/components/StickyBars";

export const metadata: Metadata = {
  title: "Aprende Biomagnetismo con Bencio Lingán | Libros, Guías y Cursos",
  description:
    "Biblioteca educativa de Bencio Lingán (Biomagnetismo Bens): libros en PDF, manual completo, tarjetas visuales y curso de biomagnetismo desde cero.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: "Aprende Biomagnetismo con Bencio Lingán",
    description:
      "Todo el material educativo de Biomagnetismo Bens en un solo lugar: Pack de Salud 2027, manual, tarjetas y curso completo.",
    url: SITE_URL,
    images: [{ url: "/img/og.webp", width: 1200, height: 630 }],
  },
};

const HOME_FAQS: FaqItem[] = [
  {
    q: "¿Necesito conocimientos previos para empezar?",
    a: "No. Tanto el Pack de Salud 2027 como el Manual completo, Imanes para Casa y el Curso están explicados desde cero, con gráficos visuales y sin tecnicismos innecesarios.",
  },
  {
    q: "¿Cómo accedo a los libros digitales?",
    a: "Al realizar tu compra en Hotmart, recibes de inmediato un correo con tu acceso para descargar los PDFs y leerlos en celular, tablet o computadora.",
  },
  {
    q: "¿Los materiales incluyen acompañamiento?",
    a: "El Curso completo y el Manual completo incluyen acceso a sesiones mensuales de asesoría por Zoom con Bencio Lingán y comunidad de estudiantes. El Pack de Salud 2027 es una biblioteca de descarga directa en PDF.",
  },
  {
    q: "¿Puedo atenderme presencialmente con Bencio Lingán?",
    a: "Sí. El consultorio está ubicado en Av. Encalada, frente al C.C. El Polo (Surco, Lima). Puedes agendar tu cita directamente en biomagnetismobens.pe.",
  },
];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Bencio Lingán",
  alternateName: "Biomagnetismo Bens",
  url: SITE_URL,
  sameAs: [INSTAGRAM, LINKS.tienda],
  jobTitle: "Biomagnetista y autor",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Santiago de Surco",
    addressRegion: "Lima",
    addressCountry: "PE",
  },
};

export default function HomePage() {
  return (
    <OfferProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <Header ctaHref="/pack" ctaLabel="Pack 2027 (-50%)" />

      <main>
        {/* 1. Hero */}
        <section className="relative overflow-hidden bg-vino-50 pt-14 pb-20 sm:pt-20 sm:pb-28">
          <FieldLines />
          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-vino-300 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-vino-600">
                Escuela y biblioteca · Biomagnetismo Bens
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-tinta leading-[1.06]">
                Aprende biomagnetismo con{" "}
                <span className="text-vino-600">Bencio Lingán</span>
              </h1>

              <p className="text-lg sm:text-xl text-gris leading-relaxed max-w-xl">
                Libros, guías visuales y cursos pensados para que entiendas el
                biomagnetismo desde cero, con mapas claros, lenguaje sencillo y
                criterio responsable.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton href="/pack">
                  Ver el Pack de Salud 2027 →
                </MagneticButton>
                <a
                  href="#catalogo"
                  className="rounded-full border-2 border-vino-300 bg-white px-6 py-3.5 text-base font-semibold text-tinta hover:border-vino-600 transition-colors"
                >
                  Explorar material
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border border-vino-200 bg-white">
                <Image
                  src="/img/bencio.webp"
                  alt="Bencio Lingán con imanes de biomagnetismo"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 384px"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-vino-950/90 via-vino-950/50 to-transparent p-6 text-white">
                  <p className="text-xs font-bold uppercase tracking-widest text-vino-200">
                    Lima, Perú
                  </p>
                  <p className="font-serif text-xl font-bold">
                    +20,000 terapias realizadas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Barra de credenciales */}
        <section className="border-y border-vino-200 bg-white py-8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-vino-600">
                <Counter end={20000} prefix="+" />
              </p>
              <p className="text-sm text-gris font-medium">
                Terapias realizadas
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-tinta">
                Surco, Lima
              </p>
              <p className="text-sm text-gris font-medium">
                Consultorio presencial
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-tinta">
                Comunidad
              </p>
              <p className="text-sm text-gris font-medium">
                Grupo privado de alumnos
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-tinta">
                Zoom mensual
              </p>
              <p className="text-sm text-gris font-medium">
                Asesoría en vivo (curso y manual)
              </p>
            </div>
          </div>
        </section>

        {/* 3. Quién es Bencio */}
        <section className="py-16 sm:py-24 bg-papel">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Reveal>
              <div className="rounded-3xl bg-white border border-vino-200 p-8 sm:p-12 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-widest text-vino-600">
                  Sobre el autor
                </span>
                <WordReveal
                  text="Enseñar biomagnetismo sin rodeos ni dogmas"
                  as="h2"
                  className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-tinta"
                />
                <div className="mt-5 grid gap-6 md:grid-cols-2 text-gris leading-relaxed">
                  <p>
                    <strong className="text-tinta">Bencio Lingán</strong> es
                    biomagnetista en Lima (Av. Encalada, frente al C.C. El Polo,
                    Surco) y creador de{" "}
                    <strong className="text-tinta">Biomagnetismo Bens</strong>.
                    Tras más de 20,000 sesiones, reunió su experiencia en
                    manuales visuales, tarjetas prácticas y formación paso a
                    paso.
                  </p>
                  <p>
                    Su propuesta parte de una idea clara: explicar el
                    biomagnetismo con honestidad, gráficos comprensibles y
                    criterio responsable, recordando siempre que esta práctica
                    no sustituye una evaluación médica profesional.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
                  <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-vino-600 hover:underline"
                  >
                    Seguir en Instagram (@biomagnetismobens) →
                  </a>
                  <a
                    href={LINKS.reserva}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gris hover:text-tinta hover:underline"
                  >
                    Agendar sesión presencial →
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. Destacado Pack de Salud 2027 */}
        <OfferOpen>
          <section className="py-16 sm:py-24 bg-vino-800 text-white overflow-hidden">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-widest">
                  Edición especial · {DISCOUNT_PCT}% de descuento
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">
                  Pack de Salud 2027: 7 libros en PDF en una sola descarga
                </h2>
                <p className="text-vino-100 text-lg leading-relaxed">
                  Incluye el libro completo de Biomagnetismo, Protocolos por
                  enfermedad, Introducción, Diccionario ilustrado de
                  biodescodificación (751 págs.), Leyes de Hamer, Atlas La Red
                  Sanadora, Vitaminas y minerales + póster bonus.
                </p>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-vino-200 line-through text-lg">
                    US$ {PRICE_BEFORE.toFixed(2)}
                  </span>
                  <span className="font-serif text-4xl font-bold">
                    US$ {PRICE.toFixed(2)}
                  </span>
                </div>
                <div>
                  <Countdown />
                </div>
                <div className="pt-2">
                  <MagneticButton href="/pack" variant="secondary">
                    Conocer el Pack de Salud 2027 →
                  </MagneticButton>
                </div>
              </div>

              <div className="lg:col-span-6">
                <BookStack />
              </div>
            </div>
          </section>
        </OfferOpen>

        {/* 5. Catálogo */}
        <section id="catalogo" className="py-16 sm:py-24 bg-papel">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-vino-600">
                Catálogo educativo
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-tinta">
                Todos los libros, guías y cursos
              </h2>
              <p className="mt-2 text-gris">
                Elige el formato que mejor se adapte a tu momento actual de
                aprendizaje.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Card 1: Pack */}
              <TiltCard className="rounded-3xl border-2 border-vino-600/30 bg-white p-7 sm:p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-vino-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      Destacado · 7 libros PDF
                    </span>
                    <span className="font-serif text-2xl font-bold text-vino-600">
                      US$ {PRICE.toFixed(2)}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-bold text-tinta">
                    Pack de Salud 2027
                  </h3>
                  <p className="mt-2 text-gris">
                    Más de 1,100 páginas reunidas en una sola descarga sobre
                    biomagnetismo, biodescodificación y nutrición + póster bonus.
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-vino-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gris">
                    50% off hasta el 31/12/2026
                  </span>
                  <Link
                    href="/pack"
                    className="rounded-full bg-vino-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-vino-800 transition-colors"
                  >
                    Ver página del pack →
                  </Link>
                </div>
              </TiltCard>

              {/* Card 2: Curso completo */}
              <TiltCard className="rounded-3xl border border-vino-200 bg-white p-7 sm:p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-vino-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-vino-800">
                      Formación · 7 módulos
                    </span>
                    <span className="font-serif text-2xl font-bold text-tinta">
                      US$ 99
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-bold text-tinta">
                    Curso completo de biomagnetismo
                  </h3>
                  <p className="mt-2 text-gris">
                    De nivel básico a avanzado en bioenergética. Incluye manual
                    de protocolos, comunidad privada en WhatsApp, Zoom mensual por
                    1 año y acceso vitalicio.
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-vino-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gris">
                    En biomagnetismobens.pe
                  </span>
                  <a
                    href={LINKS.curso}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-vino-600 px-5 py-2.5 text-sm font-semibold text-vino-600 hover:bg-vino-600 hover:text-white transition-colors"
                  >
                    Conocer el curso →
                  </a>
                </div>
              </TiltCard>

              {/* Card 3: Manual completo */}
              <TiltCard className="rounded-3xl border border-vino-200 bg-white p-7 sm:p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-vino-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-vino-800">
                      Libro · 200 páginas
                    </span>
                    <span className="font-serif text-2xl font-bold text-tinta">
                      PDF US$ 19.90
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-bold text-tinta">
                    Manual completo de biomagnetismo
                  </h3>
                  <p className="mt-2 text-gris">
                    Niveles 1 y 2 explicados de forma sencilla con esquemas
                    gráficos, videos complementarios y acceso a Zooms mensuales
                    de asesoría. (Disponible también en físico).
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-vino-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gris">
                    En biomagnetismobens.pe
                  </span>
                  <a
                    href={LINKS.manual}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-vino-600 px-5 py-2.5 text-sm font-semibold text-vino-600 hover:bg-vino-600 hover:text-white transition-colors"
                  >
                    Conocer el manual →
                  </a>
                </div>
              </TiltCard>

              {/* Card 4: Imanes para Casa */}
              <TiltCard className="rounded-3xl border border-vino-200 bg-white p-7 sm:p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-vino-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-vino-800">
                      Guía visual + videos
                    </span>
                    <span className="text-sm font-semibold text-vino-800">
                      Uso doméstico
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-bold text-tinta">
                    Imanes para Casa
                  </h3>
                  <p className="mt-2 text-gris">
                    Tarjetas instructivas visuales con video guía para aplicar
                    biomagnetismo básico en el hogar ante malestares cotidianos,
                    sin experiencia previa.
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-vino-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gris">
                    En biomagnetismobens.pe
                  </span>
                  <a
                    href={LINKS.imanes}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-vino-600 px-5 py-2.5 text-sm font-semibold text-vino-600 hover:bg-vino-600 hover:text-white transition-colors"
                  >
                    Descubrir las tarjetas →
                  </a>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* 6. ¿Por dónde empiezo? */}
        <section className="py-16 sm:py-24 bg-vino-50 border-y border-vino-200">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-vino-600">
                Guía rápida
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-tinta">
                ¿Por dónde empiezo?
              </h2>
            </div>
            <StartPathTabs />
          </div>
        </section>

        {/* 7. Qué es el biomagnetismo */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-vino-600">
                En palabras simples
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-tinta">
                ¿Qué es el biomagnetismo y cómo funciona una sesión?
              </h2>
              <p className="text-gris leading-relaxed">
                El biomagnetismo es una práctica complementaria que utiliza
                imanes colocados en puntos específicos del cuerpo, siempre{" "}
                <strong className="text-tinta">sobre la ropa</strong> y con la
                persona recostada en una camilla.
              </p>
              <p className="text-gris leading-relaxed">
                Primero se realiza una conversación inicial y una revisión de
                puntos de rastreo; después se colocan los imanes durante unos{" "}
                <strong className="text-tinta">10 minutos</strong> aproximados,
                seguidos de un cierre para resolver dudas.
              </p>
              <p className="text-xs text-gris/90 border-l-2 border-vino-600 pl-3">
                Esta práctica no sustituye una evaluación médica ni los
                tratamientos indicados por profesionales de salud.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-vino-200 shadow-sm">
                <Image
                  src="/img/inside/protocolos-1.webp"
                  alt="Ejemplo visual de ubicación de imanes"
                  fill
                  sizes="(max-width: 1024px) 45vw, 280px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-vino-200 shadow-sm mt-6">
                <Image
                  src="/img/inside/biomagnetismo-1.webp"
                  alt="Explicación visual del rastreo con imanes"
                  fill
                  sizes="(max-width: 1024px) 45vw, 280px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section className="py-16 sm:py-24 bg-papel border-t border-vino-200">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-vino-600">
                Dudas comunes
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-tinta">
                Preguntas frecuentes
              </h2>
            </div>
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </section>

        {/* 9. CTA Reserva presencial */}
        <section className="py-16 bg-vino-50 border-t border-vino-200 text-center">
          <div className="mx-auto max-w-2xl px-4 sm:px-6 space-y-4">
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-tinta">
              ¿Prefieres una sesión presencial en Lima?
            </h2>
            <p className="text-gris">
              Consulta horarios disponibles en el consultorio de Av. Encalada
              (Surco) y reserva tu cita directamente.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <MagneticButton href={LINKS.reserva} external>
                Reservar mi cita en Lima →
              </MagneticButton>
              <a
                href={WHATSAPP_HOME}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-vino-300 bg-white px-6 py-3.5 text-base font-semibold text-tinta hover:border-vino-600 transition-colors"
              >
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat href={WHATSAPP_HOME} />
    </OfferProvider>
  );
}
