export function EmeraldDivider() {
  return (
    <div className="mx-auto flex w-full max-w-[220px] items-center gap-3 py-2">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-emerald/40" />
      <svg width="16" height="16" viewBox="0 0 16 16" className="shrink-0">
        <path
          d="M8 1c-3 2-3 5-3 7 0-2-2-3.5-4-3.5C2.5 6.5 4 9 8 9s5.5-2.5 7-4.5c-2 0-4 1.5-4 3.5 0-2 0-5-3-7z"
          fill="#2F5233"
          opacity="0.7"
        />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-emerald/40" />
    </div>
  );
}

export function EmeraldEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="block font-sans text-[10px] font-medium tracking-[0.45em] text-emerald/70">
      {children}
    </span>
  );
}
