"use client";

import Link from "next/link";
import Image from "next/image";
import { LINKS } from "@/lib/config";
import { OfferOpen } from "./OfferContext";

export default function Header({
  ctaHref = "/pack",
  ctaLabel = "Ver Pack 2027",
  hideCta = false,
}: {
  ctaHref?: string;
  ctaLabel?: string;
  hideCta?: boolean;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-vino-300/60 bg-papel/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-16">
        <Link href="/" className="flex items-center gap-3 group" aria-label="Inicio — Aprende Biomagnetismo Bens">
          <Image
            src="/img/logo-dark.webp"
            alt="Biomagnetismo Bens"
            width={150}
            height={50}
            className="h-8 w-auto object-contain"
            priority
          />
          <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-widest text-vino-600 border-l border-vino-300 pl-3">
            Aprende
          </span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6 text-sm font-semibold">
          <Link
            href="/"
            className="text-gris hover:text-vino-600 transition-colors hidden sm:inline"
          >
            Biblioteca
          </Link>
          <Link
            href="/pack"
            className="text-gris hover:text-vino-600 transition-colors hidden sm:inline"
          >
            Pack 2027
          </Link>
          <a
            href={LINKS.reserva}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gris hover:text-vino-600 transition-colors hidden md:inline"
          >
            Reservar cita
          </a>
          {!hideCta && (
            <OfferOpen>
              <Link
                href={ctaHref}
                className="rounded-full bg-vino-600 px-4 py-2 text-sm font-semibold text-white hover:bg-vino-800 transition-colors shadow-sm"
              >
                {ctaLabel}
              </Link>
            </OfferOpen>
          )}
        </nav>
      </div>
    </header>
  );
}
