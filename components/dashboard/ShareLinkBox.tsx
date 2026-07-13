"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function ShareLinkBox({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // clipboard API unavailable — the input below still lets people select & copy manually
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-stretch gap-2">
        <input
          readOnly
          value={url}
          onFocus={(e) => e.currentTarget.select()}
          className="w-full truncate rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-white/70 outline-none"
        />
        <button
          type="button"
          onClick={handleCopy}
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-gold-shine px-3.5 text-xs font-semibold text-[#241a05]"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="text-[11px] leading-relaxed text-white/35">
        Anyone with this link sees your invitation exactly as it is — they can never edit it.
        It's a snapshot: if you start over and generate a new version, this link keeps showing
        today's version, so share a fresh one if you want people to see the update.
      </p>
    </div>
  );
}
