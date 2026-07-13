"use client";

import { Plus, Trash2 } from "lucide-react";

export function Panel({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#111110] p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="font-serif text-xl italic text-gold-ivory">{title}</h2>
        {description && <p className="mt-1 text-xs text-white/40">{description}</p>}
      </div>
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}

export function RepeaterItem({
  onRemove,
  children,
}: {
  onRemove: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <button
        type="button"
        onClick={onRemove}
        className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full text-white/30 transition-colors hover:bg-red-500/10 hover:text-red-400"
        aria-label="Remove"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
      {children}
    </div>
  );
}

export function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-gold/30 py-3 text-xs font-medium tracking-[0.1em] text-gold/70 transition-colors hover:border-gold/50 hover:bg-gold/[0.04]"
    >
      <Plus className="h-3.5 w-3.5" /> {label.toUpperCase()}
    </button>
  );
}
