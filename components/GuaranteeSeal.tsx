export default function GuaranteeSeal() {
  return (
    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="spin-slow absolute inset-0 h-full w-full text-vino-600"
      >
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeDasharray="6 6"
        />
      </svg>
      <div className="flex h-[74px] w-[74px] items-center justify-center rounded-full border border-vino-300 bg-white font-serif text-xl font-bold text-vino-600 shadow-sm">
        7 días
      </div>
    </div>
  );
}
