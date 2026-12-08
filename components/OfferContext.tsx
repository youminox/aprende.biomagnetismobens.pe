"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { DEADLINE } from "@/lib/config";

interface OfferContextValue {
  isClosed: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  mounted: boolean;
}

const OfferContext = createContext<OfferContextValue>({
  isClosed: false,
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  mounted: false,
});

export function OfferProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<OfferContextValue>({
    isClosed: false,
    days: 24,
    hours: 0,
    minutes: 0,
    seconds: 0,
    mounted: false,
  });

  useEffect(() => {
    const target = new Date(DEADLINE).getTime();

    const forceClosed =
      process.env.NODE_ENV !== "production" &&
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("estado") === "cerrado";

    const update = () => {
      const now = Date.now();
      const diff = target - now;
      if (forceClosed || diff <= 0) {
        setState({
          isClosed: true,
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          mounted: true,
        });
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setState({ isClosed: false, days, hours, minutes, seconds, mounted: true });
    };

    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <OfferContext.Provider value={state}>{children}</OfferContext.Provider>
  );
}

export function useOffer() {
  return useContext(OfferContext);
}

export function Countdown({ compact = false }: { compact?: boolean }) {
  const { isClosed, days, hours, minutes, seconds, mounted } = useOffer();
  if (isClosed) return null;

  const pad = (n: number) => String(n).padStart(2, "0");

  if (!mounted) {
    return (
      <span className="font-mono text-sm tracking-tight opacity-80">
        Hasta el 31 de diciembre de 2026
      </span>
    );
  }

  if (compact) {
    return (
      <span className="font-mono font-semibold tabular-nums">
        {days}d {pad(hours)}h {pad(minutes)}m {pad(seconds)}s
      </span>
    );
  }

  const units = [
    { label: "Días", val: pad(days) },
    { label: "Horas", val: pad(hours) },
    { label: "Min", val: pad(minutes) },
    { label: "Seg", val: pad(seconds) },
  ];

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3" aria-label="Tiempo restante de la oferta">
      {units.map((u) => (
        <div
          key={u.label}
          className="flex flex-col items-center rounded-xl bg-white/10 px-3 py-1.5 backdrop-blur-sm border border-white/15 min-w-[54px]"
        >
          <span className="font-mono text-lg sm:text-xl font-bold tabular-nums leading-none">
            {u.val}
          </span>
          <span className="text-[11px] uppercase tracking-wider opacity-80 mt-0.5">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function OfferOpen({ children }: { children: React.ReactNode }) {
  const { isClosed } = useOffer();
  if (isClosed) return null;
  return <>{children}</>;
}

export function OfferClosed({ children }: { children: React.ReactNode }) {
  const { isClosed } = useOffer();
  if (!isClosed) return null;
  return <>{children}</>;
}
