"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Share2, RotateCcw, X, PartyPopper } from "lucide-react";
import { isOwnedSlug } from "@/lib/ownership";
import { useInvitation } from "@/context/InvitationContext";
import { defaultInvitationData, TemplateId } from "@/lib/invitation-data";
import { ShareLinkBox } from "@/components/dashboard/ShareLinkBox";

export default function InvitationPageControls({
  slug,
  template,
  isFresh,
}: {
  slug: string;
  template: TemplateId;
  isFresh: boolean;
}) {
  const router = useRouter();
  // Intentionally the ROOT draft context, not the read-only override above —
  // Start Over resets the creator's own in-progress draft, not this page's
  // (read-only) rendered data.
  const { setLaunched, setData } = useInvitation();
  const [owned, setOwned] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    setOwned(isOwnedSlug(slug));
    if (isFresh) setShareOpen(true);
  }, [slug, isFresh]);

  if (!owned) return null;

  const shareUrl = typeof window !== "undefined" ? `${window.location.origin}/invitation/${slug}` : "";
  const isEmerald = template === "emerald";

  function handleStartOver() {
    if (
      window.confirm(
        "Start over? This clears your current draft and takes you back to template selection. This generated invitation and its link keep working either way."
      )
    ) {
      setData(defaultInvitationData);
      setLaunched(false);
      router.push("/dashboard");
    }
  }

  return (
    <>
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5 sm:absolute">
        <button
          onClick={() => setShareOpen(true)}
          aria-label="Share this invitation"
          title="Share this invitation"
          className={`flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-sm shadow-lg transition-transform touch-manipulation active:scale-90 ${
            isEmerald
              ? "border-emerald/30 bg-white/80 text-emerald-deep"
              : "border-gold/40 bg-ink/80 text-gold"
          }`}
        >
          <Share2 className="h-4 w-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={handleStartOver}
          aria-label="Start over"
          title="Start over"
          className={`flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-sm shadow-lg transition-transform touch-manipulation active:scale-90 ${
            isEmerald
              ? "border-emerald/30 bg-white/80 text-emerald-deep"
              : "border-gold/40 bg-ink/80 text-gold"
          }`}
        >
          <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>

      {shareOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 px-6 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#111110] p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {isFresh && (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40">
                    <PartyPopper className="h-4 w-4 text-gold" strokeWidth={1.4} />
                  </span>
                )}
                <p className="font-serif text-lg italic text-gold-ivory">
                  {isFresh ? "Your Invitation is Ready" : "Share Your Invitation"}
                </p>
              </div>
              <button
                onClick={() => setShareOpen(false)}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/60"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            {isFresh && (
              <p className="mb-4 text-xs font-light leading-relaxed text-white/45">
                Copy this link now and send it to your guests — it works on any device, no app
                or login needed.
              </p>
            )}
            <ShareLinkBox url={shareUrl} />
          </div>
        </div>
      )}
    </>
  );
}
