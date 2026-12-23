import Link from "next/link";
import Image from "next/image";
import { INSTAGRAM, LINKS, WHATSAPP_HOME } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="bg-vino-950 text-vino-100 mt-auto border-t border-vino-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Image
              src="/img/logo-light.webp"
              alt="Biomagnetismo Bens"
              width={165}
              height={55}
              className="h-9 w-auto object-contain mb-4"
            />
            <p className="text-sm text-vino-200/85 max-w-xs leading-relaxed">
              Espacio educativo de Bencio Lingán sobre biomagnetismo, lectura
              emocional y bienestar integral desde cero.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-vino-300 mb-3">
              Explora
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Inicio · Biblioteca de aprendizaje
                </Link>
              </li>
              <li>
                <Link href="/pack" className="hover:text-white transition-colors">
                  Pack de Salud 2027 (7 libros en PDF)
                </Link>
              </li>
              <li>
                <Link
                  href="/carlos-eden-lingan-borja"
                  className="hover:text-white transition-colors"
                >
                  Titularidad y transparencia
                </Link>
              </li>
              <li>
                <a
                  href={LINKS.curso}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Curso completo de biomagnetismo
                </a>
              </li>
              <li>
                <a
                  href={LINKS.manual}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Manual completo de biomagnetismo
                </a>
              </li>
              <li>
                <a
                  href={LINKS.imanes}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Imanes para Casa
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-vino-300 mb-3">
              Contacto y consulta
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={LINKS.reserva}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Reservar sesión presencial en Lima (Surco)
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_HOME}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp directo (+51 972 776 329)
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram @biomagnetismobens
                </a>
              </li>
              <li>
                <a
                  href={LINKS.tienda}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Web principal: biomagnetismobens.pe
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col gap-3 text-xs text-vino-200/75">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="max-w-2xl leading-relaxed">
              Material educativo. No sustituye la evaluación, diagnóstico ni el
              tratamiento indicado por profesionales de salud.
            </p>
            <p className="shrink-0">© 2026 Bencio Lingán · Biomagnetismo Bens</p>
          </div>
          <p className="text-vino-100/90">
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja"
              className="font-semibold text-white underline decoration-vino-300/70 underline-offset-2 hover:text-vino-50"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
