"use client";

import { useEffect, useState } from "react";
import { HOTMART_PACK_URL, PRICE, trackCheckout } from "@/lib/config";
import { useOffer } from "./OfferContext";

export function WhatsAppFloat({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="¿Dudas? Escríbeme por WhatsApp"
      className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#1F7A4D] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#18603C] transition-transform hover:scale-105"
    >
      <span aria-hidden="true">💬</span>
      <span className="hidden sm:inline">¿Dudas? Escríbeme</span>
    </a>
  );
}

export function StickyMobileCTA() {
  const { isClosed } = useOffer();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const doc = document.documentElement;
      const nearBottom = y + window.innerHeight >= doc.scrollHeight - 420;
      setVisible(y > 520 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isClosed || !visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden border-t border-vino-200 bg-white/95 backdrop-blur-md px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-vino-600">
            7 libros · 50% off
          </p>
          <p className="text-lg font-bold text-tinta leading-none">
            US$ {PRICE.toFixed(2)}
          </p>
        </div>
        <a
          href={HOTMART_PACK_URL}
          onClick={() => trackCheckout("sticky-mobile")}
          className="rounded-full bg-vino-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-vino-800"
        >
          Quiero mi pack →
        </a>
      </div>
    </div>
  );
}
