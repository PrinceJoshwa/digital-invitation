"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Sparkles, Loader2 } from "lucide-react";
import { useInvitation } from "@/context/InvitationContext";
import { InvitationEditor } from "@/components/dashboard/InvitationEditor";
import { TemplateId } from "@/lib/invitation-data";
import { rememberGeneratedSlug } from "@/lib/ownership";

const TEMPLATE_NAMES: Record<TemplateId, string> = {
  classic: "Golden Charcoal",
  emerald: "Emerald Bloom",
};

function isTemplateId(v: string | null): v is TemplateId {
  return v === "classic" || v === "emerald";
}

export default function CreateForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data, hydrated, updateData, setLaunched } = useInvitation();
  const [template, setTemplate] = useState<TemplateId | null>(null);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Resolve which template this form is for, and immediately reflect that
  // choice into the live draft — this is what keeps the Preview tab (and
  // this page's own state) showing the right template while the person is
  // still filling things in, not just after they hit Generate.
  useEffect(() => {
    if (!hydrated) return;
    const param = searchParams.get("template");
    if (!isTemplateId(param)) {
      router.replace("/dashboard");
      return;
    }
    setTemplate(param);
    updateData({ template: param });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  async function handleGenerate() {
    if (!template || generating) return;
    setError(null);
    setGenerating(true);
    try {
      const finalData = { ...data, template };
      const res = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: finalData }),
      });
      const json = await res.json();
      if (!res.ok || !json.slug) {
        throw new Error(json.error || "Something went wrong");
      }
      rememberGeneratedSlug(json.slug);
      setLaunched(true);
      router.push(`/invitation/${json.slug}?new=1`);
    } catch {
      setError("Couldn't generate your invitation — please try again.");
      setGenerating(false);
    }
  }

  if (!hydrated || !template) {
    return (
      <div className="flex min-h-app items-center justify-center bg-[#0a0a0a]">
        <span className="font-sans text-xs tracking-[0.3em] text-gold/50">LOADING…</span>
      </div>
    );
  }

  return (
    <div className="min-h-app bg-[#0a0a0a] pb-28 text-white">
      <header className="flex items-center gap-3 border-b border-white/10 px-4 py-4 sm:px-6">
        <Link
          href="/dashboard"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-colors hover:text-gold"
          aria-label="Back to templates"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
        </Link>
        <div>
          <p className="font-serif text-base italic leading-none text-gold-ivory">
            {TEMPLATE_NAMES[template]}
          </p>
          <p className="mt-1 text-[10px] tracking-[0.15em] text-white/35">
            FILL IN YOUR DETAILS
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-xl px-4 py-8 sm:px-6">
        <p className="mb-6 text-center text-xs font-light leading-relaxed text-white/40">
          Everything below is optional — edit freely until you're happy, then generate. Once
          generated, this invitation is locked and can't be edited further.
        </p>
        <InvitationEditor />
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0a0a0a]/95 px-6 py-4 backdrop-blur">
        {error && <p className="mb-2 text-center text-[11px] text-red-400">{error}</p>}
        <button
          onClick={handleGenerate}
          disabled={generating}
          className="mx-auto flex w-full max-w-xl items-center justify-center gap-2 rounded-full bg-gold-shine py-3.5 font-sans text-xs font-semibold tracking-[0.2em] text-[#241a05] shadow-gold transition-transform touch-manipulation active:scale-95 disabled:opacity-70"
        >
          {generating ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> GENERATING
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" /> GENERATE INVITATION
            </>
          )}
        </button>
      </div>
    </div>
  );
}
