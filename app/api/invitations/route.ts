import { NextRequest, NextResponse } from "next/server";
import { generateUniqueSlug, saveInvitation } from "@/lib/store";
import { buildInvitationSlug } from "@/lib/share";
import { InvitationData, defaultInvitationData } from "@/lib/invitation-data";

function isValidInvitationData(value: unknown): value is InvitationData {
  if (!value || typeof value !== "object") return false;
  const v = value as Partial<InvitationData>;
  return Boolean(v.couple && typeof v.couple === "object" && v.template);
}

export async function POST(req: NextRequest) {
  let body: { data?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!isValidInvitationData(body.data)) {
    return NextResponse.json({ error: "Missing or malformed invitation data" }, { status: 400 });
  }

  // merge over defaults so any fields the client omitted don't break rendering
  const data: InvitationData = { ...defaultInvitationData, ...body.data };

  const baseSlug = buildInvitationSlug(data);
  const slug = await generateUniqueSlug(baseSlug);
  await saveInvitation(slug, data);

  return NextResponse.json({ slug });
}
