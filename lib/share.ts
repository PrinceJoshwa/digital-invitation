import { InvitationData } from "./invitation-data";

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Builds a friendly `groom-bride` base slug from whatever names exist. */
export function buildInvitationSlug(data: InvitationData): string {
  const parts = [data.couple.groomName, data.couple.brideName]
    .map(slugify)
    .filter((s) => s.length > 0);
  return parts.length > 0 ? parts.join("-") : "wedding-invitation";
}
