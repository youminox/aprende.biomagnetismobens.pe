import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/config";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Titular y Responsable Editorial",
  description:
    "Información oficial sobre la titularidad legal, dirección editorial, trayectoria empresarial y contacto de CARLOS EDEN LINGAN BORJA (Charlie Lingan), propietario de aprende.biomagnetismobens.pe.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    locale: "es_PE",
    url: CANONICAL_URL,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) | aprende.biomagnetismobens.pe",
    description:
      "Conoce al propietario legal y director editorial detrás de la biblioteca educativa aprende.biomagnetismobens.pe.",
  },
};

const ownerJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${CANONICAL_URL}#profilepage`,
  url: CANONICAL_URL,
  name: "Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de aprende.biomagnetismobens.pe",
  description:
    "Declaración oficial de propiedad, transparencia editorial E-E-A-T y datos de contacto directo de aprende.biomagnetismobens.pe.",
  inLanguage: "es-PE",
  isPartOf: {
    "@type": "WebSite",
    name: "Aprende Biomagnetismo con Bencio Lingán",
    url: SITE_URL,
  },
  mainEntity: {
    "@type": "Person",
    "@id": `${CANONICAL_URL}#person`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    jobTitle: "Fundador, Propietario Legal y Director Editorial",
    description:
      "Emprendedor digital, editor y gestor de proyectos educativos y comerciales en línea, propietario de aprende.biomagnetismobens.pe.",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
    knowsAbout: [
      "Edición y publicación de bibliotecas educativas digitales",
      "Divulgación estructurada sobre biomagnetismo y bienestar integral",
      "Emprendimiento digital y gestión de marcas",
    ],
  },
};

export default function PropietarioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ownerJsonLd) }}
      />
      <Header hideCta />

      <main className="flex-1">
        {/* Variante 3: Cabecera Editorial Centrada estilo Monografía */}
        <section className="paper-bg border-b border-vino-300/70 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <nav
              aria-label="Ruta de navegación"
              className="mb-6 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-gris"
            >
              <Link href="/" className="hover:text-vino-600 transition-colors">
                Inicio
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-vino-700">Titularidad y Transparencia</span>
            </nav>

            <span className="inline-flex items-center rounded-full border border-vino-300 bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-vino-700">
              Declaración Oficial de Propiedad · E-E-A-T
            </span>

            <h1 className="mt-5 font-serif text-3xl font-bold tracking-tight text-tinta sm:text-5xl">
              CARLOS EDEN LINGAN BORJA
            </h1>

            <p className="mt-3 font-serif text-lg text-vino-700 sm:text-xl">
              Más conocido como Charlie Lingan · Propietario legal, fundador y director editorial
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gris">
              Transparencia institucional sobre la propiedad, el propósito pedagógico, los
              estándares editoriales y los canales de contacto oficial de{" "}
              <strong className="text-tinta">aprende.biomagnetismobens.pe</strong>.
            </p>

            {/* Cinta de datos verificables */}
            <div className="mx-auto mt-8 grid max-w-3xl gap-3 rounded-2xl border border-vino-300/80 bg-white/90 p-4 text-left shadow-sm sm:grid-cols-3">
              <div className="rounded-xl bg-papel px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gris">
                  Titular responsable
                </p>
                <p className="mt-1 text-sm font-bold text-tinta">CARLOS EDEN LINGAN BORJA</p>
              </div>
              <div className="rounded-xl bg-papel px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gris">
                  Dominio publicado
                </p>
                <p className="mt-1 text-sm font-bold text-tinta">aprende.biomagnetismobens.pe</p>
              </div>
              <div className="rounded-xl bg-papel px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-gris">
                  Contacto oficial
                </p>
                <a
                  href="mailto:info@charlielingan.com"
                  className="mt-1 block break-all text-sm font-bold text-vino-700 underline decoration-vino-300 underline-offset-2 hover:text-vino-600"
                >
                  info@charlielingan.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Variante 3: Dossier Editorial Numerado de Columna Central */}
        <section className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
          {/* 01 · Identidad del propietario y marco normativo */}
          <article className="rounded-3xl border border-vino-200 bg-white p-6 shadow-sm sm:p-9">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-2xl font-bold text-vino-600">01</span>
              <h2 className="font-serif text-2xl font-bold text-tinta">
                Titularidad legal y dirección editorial
              </h2>
            </div>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-tinta/90">
              <p>
                El sitio web <strong>aprende.biomagnetismobens.pe</strong> es propiedad de{" "}
                <strong>CARLOS EDEN LINGAN BORJA, más conocido como Charlie Lingan</strong>, quien
                asume la titularidad legal, la fundación digital y la dirección editorial
                responsable de esta plataforma educativa.
              </p>
              <p>
                Esta página se publica con total apertura para que lectores, estudiantes y
                plataformas tecnológicas identifiquen claramente quién respalda el proyecto, en
                estricto cumplimiento de las directrices de calidad <strong>E-E-A-T</strong> de
                Google (Experiencia, Conocimiento, Autoridad y Confianza), las políticas para
                editores de <strong>Google AdSense</strong> y el{" "}
                <strong>Acuerdo Operativo de Amazon Afiliados</strong> (Amazon Associates Operating
                Agreement).
              </p>
            </div>
          </article>

          {/* 02 · Propósito real adaptado al nicho de biomagnetismo educativo */}
          <article className="rounded-3xl border border-vino-200 bg-white p-6 shadow-sm sm:p-9">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-2xl font-bold text-vino-600">02</span>
              <h2 className="font-serif text-2xl font-bold text-tinta">
                Por qué existe aprende.biomagnetismobens.pe
              </h2>
            </div>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-tinta/90">
              <p>
                Quienes se acercan por primera vez al estudio del biomagnetismo, la lectura
                emocional de los síntomas o las bases de la nutrición práctica suelen encontrar
                información fragmentada, desordenada o redactada con tecnicismos innecesarios.
              </p>
              <p>
                <strong>aprende.biomagnetismobens.pe</strong> nace para ordenar y acercar la
                biblioteca de libros digitales, guías visuales paso a paso, mapas anatómicos y
                rutas formativas de <strong>Bencio Lingán</strong> desde cero. El propósito es
                ofrecer material educativo claro, honesto y bien estructurado que ahorre tiempo de
                búsqueda al estudiante y le permita decidir con criterio qué recursos se ajustan a
                su nivel de aprendizaje, aclarando siempre de forma responsable que los contenidos
                tienen fines divulgativos y no reemplazan el diagnóstico ni el tratamiento médico
                profesional.
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-vino-200 bg-vino-50/70 p-4">
                <p className="font-serif text-sm font-bold text-vino-800">Rutas desde cero</p>
                <p className="mt-1 text-xs leading-relaxed text-gris">
                  Guías progresivas de lectura rápida hasta manuales ilustrados de consulta diaria.
                </p>
              </div>
              <div className="rounded-2xl border border-vino-200 bg-[#f4ecf3]/70 p-4">
                <p className="font-serif text-sm font-bold text-emociones">Enfoque transparente</p>
                <p className="mt-1 text-xs leading-relaxed text-gris">
                  Diferencia siempre el material de estudio complementario de la atención clínica.
                </p>
              </div>
              <div className="rounded-2xl border border-vino-200 bg-[#ecf4f0]/80 p-4">
                <p className="font-serif text-sm font-bold text-nutricion">Curaduría visual</p>
                <p className="mt-1 text-xs leading-relaxed text-gris">
                  Mapas, fichas de nutrientes y referencias organizadas para aprender sin confusión.
                </p>
              </div>
            </div>
          </article>

          {/* 03 · Trayectoria empresarial (CERO enlaces externos a marcas) */}
          <article className="rounded-3xl border border-vino-300 bg-crema p-6 shadow-sm sm:p-9">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-2xl font-bold text-vino-600">03</span>
              <h2 className="font-serif text-2xl font-bold text-tinta">
                Trayectoria empresarial y credencial profesional
              </h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-tinta/90">
              Charlie Lingan es emprendedor digital y constructor de proyectos comerciales y
              editoriales con enfoque de largo plazo. Su experiencia práctica dirigiendo iniciativas
              digitales y operaciones de marca se respalda en referentes consolidados de su
              trayectoria empresarial:
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-vino-300/70 bg-white p-5">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-vino-600">
                  Referente de marca
                </p>
                <p className="mt-1.5 font-serif text-lg font-bold text-tinta">You Minox</p>
                <p className="mt-1 text-xs leading-relaxed text-gris">
                  Iniciativa consolidada en desarrollo de marcas digitales y comercio electrónico.
                </p>
              </div>

              <div className="rounded-2xl border border-vino-300/70 bg-white p-5">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-vino-600">
                  Referente de marca
                </p>
                <p className="mt-1.5 font-serif text-lg font-bold text-tinta">Venzzio</p>
                <p className="mt-1 text-xs leading-relaxed text-gris">
                  Proyecto comercial orientado a propuestas modernas y gestión digital estructurada.
                </p>
              </div>

              <div className="rounded-2xl border border-vino-300/70 bg-white p-5">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-vino-600">
                  Referente de marca
                </p>
                <p className="mt-1.5 font-serif text-lg font-bold text-tinta">Proflimsa</p>
                <p className="mt-1 text-xs leading-relaxed text-gris">
                  Experiencia empresarial vinculada a gestión operativa, servicio y rigor profesional.
                </p>
              </div>
            </div>
          </article>

          {/* 04 · Contacto directo + ÚNICO enlace externo dofollow a https://charlielingan.com */}
          <article className="rounded-3xl border border-vino-800 bg-vino-950 p-6 text-vino-100 shadow-md sm:p-9">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-2xl font-bold text-vino-300">04</span>
              <h2 className="font-serif text-2xl font-bold text-white">
                Contacto directo y sitio personal oficial
              </h2>
            </div>

            <p className="mt-4 text-base leading-relaxed text-vino-100/90">
              Si tienes consultas sobre la titularidad de esta plataforma, sugerencias para mejorar
              nuestras guías de estudio, correcciones editoriales o propuestas de colaboración
              comercial, puedes escribir directamente al correo oficial:
            </p>

            <div className="mt-5 rounded-2xl border border-white/15 bg-white/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-vino-300">
                Correo electrónico oficial
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block font-serif text-xl font-bold text-white underline decoration-vino-300 underline-offset-4 hover:text-vino-200"
              >
                info@charlielingan.com
              </a>
            </div>

            <div className="mt-6 border-t border-white/15 pt-6">
              <p className="text-base leading-relaxed text-vino-100/90">
                Para conocer en mayor detalle la biografía, visión emprendedora y el conjunto de
                proyectos independientes dirigidos por su fundador más allá de esta biblioteca de
                biomagnetismo, puedes visitar la{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-semibold text-white underline decoration-vino-300 decoration-2 underline-offset-4 hover:text-vino-200"
                >
                  web oficial de Charlie Lingan
                </a>
                .
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 pt-2">
              <Link
                href="/"
                className="inline-flex items-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                ← Volver a la biblioteca
              </Link>
              <Link
                href="/pack"
                className="inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-vino-800 hover:bg-vino-50 transition-colors"
              >
                Explorar Pack de Salud 2027 →
              </Link>
            </div>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
}
