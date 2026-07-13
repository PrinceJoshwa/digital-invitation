import Link from "next/link";
import { getInvitation } from "@/lib/store";
import { InvitationDataOverrideProvider } from "@/context/InvitationContext";
import ClassicInvitation from "@/components/templates/classic/ClassicInvitation";
import EmeraldInvitation from "@/components/templates/emerald/EmeraldInvitation";
import InvitationPageControls from "./InvitationPageControls";

export default async function InvitationPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { new?: string };
}) {
  const record = await getInvitation(params.slug);

  if (!record) {
    return (
      <div className="flex min-h-app flex-col items-center justify-center gap-4 bg-[#0a0a0a] px-6 text-center text-white">
        <p className="font-serif text-xl italic text-gold-ivory">Invitation not found</p>
        <p className="max-w-xs font-sans text-xs font-light leading-relaxed text-white/40">
          This link may be mistyped, or the invitation may no longer exist. Double check it, or
          ask the couple to resend it.
        </p>
        <Link
          href="/dashboard"
          className="mt-2 rounded-full bg-gold-shine px-5 py-2.5 font-sans text-xs font-semibold text-[#241a05]"
        >
          Go to Invitation Studio
        </Link>
      </div>
    );
  }

  return (
    <div className="relative">
      <InvitationDataOverrideProvider data={record.data}>
        {record.data.template === "emerald" ? <EmeraldInvitation /> : <ClassicInvitation />}
      </InvitationDataOverrideProvider>
      <InvitationPageControls
        slug={params.slug}
        template={record.data.template}
        isFresh={searchParams.new === "1"}
      />
    </div>
  );
}
