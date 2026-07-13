"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutTemplate,
  Info,
  HelpCircle,
  Sparkles,
  Heart,
  Link2,
  Lock,
  Wand2,
  ArrowRight,
  ArrowLeft,
  Eye,
} from "lucide-react";
import { useInvitation } from "@/context/InvitationContext";
import { TemplateId } from "@/lib/invitation-data";
import { getLastGeneratedSlug } from "@/lib/ownership";
import ClassicInvitation from "@/components/templates/classic/ClassicInvitation";
import EmeraldInvitation from "@/components/templates/emerald/EmeraldInvitation";

type NavId = "templates" | "preview" | "about" | "faq";

const NAV: { id: NavId; label: string; icon: typeof LayoutTemplate }[] = [
  { id: "templates", label: "Templates", icon: LayoutTemplate },
  { id: "preview", label: "Preview", icon: Eye },
  { id: "about", label: "About", icon: Info },
  { id: "faq", label: "FAQ", icon: HelpCircle },
];

export default function DashboardHome() {
  const [active, setActive] = useState<NavId>("templates");

  return (
    <div className="min-h-app bg-[#0a0a0a] text-white">
      <header className="border-b border-white/10 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40">
            <Sparkles className="h-4 w-4 text-gold" strokeWidth={1.3} />
          </span>
          <div>
            <p className="font-serif text-base italic leading-none text-gold-ivory">
              Invitation Studio
            </p>
            <p className="mt-1 text-[10px] tracking-[0.15em] text-white/35">
              CRAFT YOUR DIGITAL WEDDING INVITATION
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8 sm:px-6">
        {/* Sidebar */}
        <aside className="hidden w-52 shrink-0 sm:block">
          <nav className="sticky top-8 flex flex-col gap-1">
            {NAV.map((n) => {
              const ActiveIcon = n.icon;
              return (
                <button
                  key={n.id}
                  onClick={() => setActive(n.id)}
                  className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors ${
                    active === n.id
                      ? "bg-gold/[0.1] text-gold"
                      : "text-white/50 hover:bg-white/5 hover:text-white/80"
                  }`}
                >
                  <ActiveIcon className="h-4 w-4" strokeWidth={1.5} />
                  {n.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Mobile nav */}
        <div className="fixed inset-x-0 top-[65px] z-30 flex gap-2 overflow-x-auto border-b border-white/10 bg-[#0a0a0a]/95 px-4 py-2.5 backdrop-blur no-scrollbar sm:hidden">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => setActive(n.id)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] transition-colors ${
                active === n.id
                  ? "border-gold/50 text-gold"
                  : "border-white/10 text-white/60"
              }`}
            >
              {n.label}
            </button>
          ))}
        </div>

        <main className="flex-1 pt-10 sm:pt-0">
          {active === "templates" && <TemplatesView />}
          {active === "preview" && <PreviewView />}
          {active === "about" && <AboutView />}
          {active === "faq" && <FaqView />}
        </main>
      </div>
    </div>
  );
}

function TemplatesView() {
  const router = useRouter();
  const { launched, hydrated } = useInvitation();
  const [lastSlug, setLastSlug] = useState<string | null>(null);

  useEffect(() => {
    setLastSlug(getLastGeneratedSlug());
  }, [launched]);

  return (
    <div>
      {hydrated && launched && lastSlug && (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-gold/25 bg-gold/[0.06] px-5 py-4">
          <p className="text-xs text-gold-ivory/80">
            You already have a generated invitation on this browser.
          </p>
          <Link
            href={`/invitation/${lastSlug}`}
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-gold-shine px-3.5 py-2 text-xs font-semibold text-[#241a05]"
          >
            <Eye className="h-3.5 w-3.5" /> View it
          </Link>
        </div>
      )}
      <div className="mb-8">
        <h1 className="font-serif text-2xl italic text-gold-ivory">Choose a Template</h1>
        <p className="mt-2 max-w-lg text-sm font-light text-white/45">
          Pick the look that fits your day. You'll fill in your details next, and nothing goes
          live until you generate it.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <TemplateCard
          id="classic"
          name="Golden Charcoal"
          description="Deep charcoal and metallic gold, opened with a ribbon-tied door reveal and a scratch-to-reveal date card."
          features={["Door-opening entrance", "Scratch-to-reveal date", "Bold, moody gold palette"]}
          onSelect={() => router.push("/create?template=classic")}
          preview={<ClassicPreview />}
        />
        <TemplateCard
          id="emerald"
          name="Emerald Bloom"
          description="Soft ivory and emerald green, opened with a wax-sealed envelope and a flip-to-reveal date card."
          features={["Wax-seal envelope entrance", "Flip-card date reveal", "Light, botanical palette"]}
          onSelect={() => router.push("/create?template=emerald")}
          preview={<EmeraldPreview />}
        />
      </div>
    </div>
  );
}

function TemplateCard({
  name,
  description,
  features,
  onSelect,
  preview,
  ctaLabel = "USE THIS TEMPLATE",
  CtaIcon = ArrowRight,
}: {
  id: string;
  name: string;
  description: string;
  features: string[];
  onSelect: () => void;
  preview: React.ReactNode;
  ctaLabel?: string;
  CtaIcon?: typeof ArrowRight;
}) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111110]">
      {preview}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-serif text-lg italic text-gold-ivory">{name}</h3>
        <p className="text-xs font-light leading-relaxed text-white/45">{description}</p>
        <ul className="flex flex-col gap-1.5">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-[11px] text-white/40">
              <span className="h-1 w-1 rounded-full bg-gold/60" />
              {f}
            </li>
          ))}
        </ul>
        <button
          onClick={onSelect}
          className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gold-shine py-3 font-sans text-xs font-semibold tracking-[0.15em] text-[#241a05] transition-transform touch-manipulation active:scale-95"
        >
          {ctaLabel} <CtaIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

function ClassicPreview() {
  return (
    <div className="relative flex h-44 items-center justify-center overflow-hidden bg-[#0a0a0a]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background:repeating-linear-gradient(0deg,#D4AF37_0px,#D4AF37_1px,transparent_1px,transparent_3px)]" />
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="font-sans text-[8px] tracking-[0.4em] text-gold/60">TOGETHER WITH</span>
        <span className="font-serif text-2xl italic text-gold-gradient-static">John &amp; Jane</span>
        <span className="mt-1 h-px w-10 bg-gold/40" />
      </div>
    </div>
  );
}

function EmeraldPreview() {
  return (
    <div className="relative flex h-44 items-center justify-center overflow-hidden bg-ivory">
      <div className="pointer-events-none absolute -left-6 top-4 h-24 w-24 rounded-full bg-emerald/10 blur-2xl" />
      <div className="pointer-events-none absolute -right-6 bottom-4 h-24 w-24 rounded-full bg-emerald/10 blur-2xl" />
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="font-sans text-[8px] tracking-[0.4em] text-emerald/60">TOGETHER WITH</span>
        <span className="font-cormorant text-3xl italic text-emerald-gradient-static">John &amp; Jane</span>
        <span className="mt-1 h-px w-10 bg-emerald/30" />
      </div>
    </div>
  );
}

function PreviewView() {
  const { hydrated } = useInvitation();
  const [viewing, setViewing] = useState<TemplateId | null>(null);

  if (!hydrated) {
    return (
      <div className="flex h-64 items-center justify-center">
        <span className="font-sans text-xs tracking-[0.3em] text-white/30">LOADING…</span>
      </div>
    );
  }

  if (viewing) {
    return (
      <div>
        <button
          onClick={() => setViewing(null)}
          className="mb-4 flex items-center gap-1.5 text-xs text-white/40 transition-colors hover:text-white/70"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to both previews
        </button>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-2xl italic text-gold-ivory">
              {viewing === "emerald" ? "Emerald Bloom" : "Golden Charcoal"}
            </h1>
            <p className="mt-1 max-w-lg text-sm font-light text-white/45">
              A live, view-only look at your current draft — nothing here can be edited.
            </p>
          </div>

          <div className="inline-flex shrink-0 rounded-full border border-white/10 bg-[#111110] p-1">
            <button
              onClick={() => setViewing("classic")}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                viewing === "classic"
                  ? "bg-gold-shine text-[#241a05]"
                  : "text-white/50 hover:text-white/80"
              }`}
            >
              Golden Charcoal
            </button>
            <button
              onClick={() => setViewing("emerald")}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                viewing === "emerald"
                  ? "bg-gold-shine text-[#241a05]"
                  : "text-white/50 hover:text-white/80"
              }`}
            >
              Emerald Bloom
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10">
          {viewing === "emerald" ? <EmeraldInvitation embedded /> : <ClassicInvitation embedded />}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-serif text-2xl italic text-gold-ivory">Preview</h1>
        <p className="mt-2 max-w-lg text-sm font-light text-white/45">
          See how your current details look in each template — view only, nothing here can be
          edited. Switch between them any time without leaving this page.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <TemplateCard
          id="classic"
          name="Golden Charcoal"
          description="Deep charcoal and metallic gold, opened with a ribbon-tied door reveal and a scratch-to-reveal date card."
          features={["Door-opening entrance", "Scratch-to-reveal date", "Bold, moody gold palette"]}
          onSelect={() => setViewing("classic")}
          preview={<ClassicPreview />}
          ctaLabel="PREVIEW"
          CtaIcon={Eye}
        />
        <TemplateCard
          id="emerald"
          name="Emerald Bloom"
          description="Soft ivory and emerald green, opened with a wax-sealed envelope and a flip-to-reveal date card."
          features={["Wax-seal envelope entrance", "Flip-card date reveal", "Light, botanical palette"]}
          onSelect={() => setViewing("emerald")}
          preview={<EmeraldPreview />}
          ctaLabel="PREVIEW"
          CtaIcon={Eye}
        />
      </div>
    </div>
  );
}

function AboutView() {
  const items = [
    {
      icon: Wand2,
      title: "Pick a template, fill it in",
      body: "Choose a design, add your names, date, story, and photos. Every field is optional — leave anything blank and it falls back to sample content.",
    },
    {
      icon: Lock,
      title: "Generate once, locked for good",
      body: "When you tap Generate, your invitation is final. To change anything afterwards, you start over from template selection — this keeps the experience simple and prevents half-finished edits from going out.",
    },
    {
      icon: Link2,
      title: "One clean link, works everywhere",
      body: "Your finished invitation gets a short link built from your names, like /invitation/john-jane. No login, no app — anyone who opens it sees exactly what you made, on any device.",
    },
    {
      icon: Heart,
      title: "Built for the little details",
      body: "A live countdown, an interactive reveal, a run-of-show timeline, a gallery, and an RSVP form — all wrapped in an animated, premium presentation.",
    },
  ];

  return (
    <div className="max-w-2xl">
      <h1 className="font-serif text-2xl italic text-gold-ivory">About Invitation Studio</h1>
      <p className="mt-3 text-sm font-light leading-relaxed text-white/50">
        Invitation Studio helps you turn your wedding details into a premium, animated digital
        invitation in minutes — no design skills, no code. Your finished invitation gets a
        short, clean link built from your names, so it's easy to read and easy to share.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item.title} className="rounded-xl border border-white/10 bg-[#111110] p-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30">
              <item.icon className="h-4 w-4 text-gold" strokeWidth={1.5} />
            </span>
            <p className="mt-3 font-serif text-base italic text-gold-ivory">{item.title}</p>
            <p className="mt-1.5 text-xs font-light leading-relaxed text-white/45">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FaqView() {
  const faqs = [
    {
      q: "Can I edit my invitation after generating it?",
      a: "No — once you tap Generate, the invitation is locked so what you share is always final. To make changes, come back to Templates and start over; your new invitation gets its own link.",
    },
    {
      q: "Will people I share the link with be able to edit it?",
      a: "No. Shared links are always read-only. Only the person who generated the invitation, on the browser they generated it from, sees any editing controls.",
    },
    {
      q: "Is my invitation stored anywhere?",
      a: "Yes — once generated, your invitation is saved on the server so it can be reached by its short link. Your in-progress draft, before generating, stays in your own browser only.",
    },
    {
      q: "Why is the link short even with photos in it?",
      a: "Uploaded photos are stored along with the rest of your invitation, not stuffed into the URL — so the link itself always stays short and readable, no matter how many photos you add.",
    },
  ];

  return (
    <div className="max-w-2xl">
      <h1 className="font-serif text-2xl italic text-gold-ivory">Frequently Asked</h1>
      <div className="mt-6 flex flex-col divide-y divide-white/10 rounded-xl border border-white/10 bg-[#111110]">
        {faqs.map((f) => (
          <div key={f.q} className="p-5">
            <p className="font-serif text-base italic text-gold-ivory">{f.q}</p>
            <p className="mt-2 text-xs font-light leading-relaxed text-white/45">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
