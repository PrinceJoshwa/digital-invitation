export function Divider() {
  return (
    <div className="mx-auto flex w-full max-w-[220px] items-center gap-3 py-2">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/50" />
      <svg width="14" height="14" viewBox="0 0 14 14" className="shrink-0">
        <path
          d="M7 0 L8.6 5.4 L14 7 L8.6 8.6 L7 14 L5.4 8.6 L0 7 L5.4 5.4 Z"
          fill="#D4AF37"
        />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/50" />
    </div>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="block font-sans text-[10px] font-medium tracking-[0.45em] text-gold/70">
      {children}
    </span>
  );
}
