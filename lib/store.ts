import { promises as fs } from "fs";
import path from "path";
import { InvitationData } from "./invitation-data";

/**
 * Minimal server-side storage for generated invitations, keyed by slug.
 *
 * This default implementation writes JSON files under `.data/invitations/`
 * on the server's filesystem. That's fine for local development and for
 * traditional always-on Node hosting (a VPS, Docker, Railway, Render,
 * `next start` on your own server, etc.) — the files persist for as long
 * as that server/process's disk does.
 *
 * It is NOT reliable on serverless platforms with ephemeral/read-only
 * filesystems (e.g. Vercel's default deployment) — writes there may not
 * survive between requests or across function instances. For a serverless
 * deploy, replace the four functions below with calls to a real database
 * or key-value store (Vercel KV, Upstash Redis, Supabase, Postgres, etc.)
 * — every other file in this project only calls these four functions, so
 * that's the only file you need to change.
 */

const DATA_DIR = path.join(process.cwd(), ".data", "invitations");

export interface InvitationRecord {
  slug: string;
  data: InvitationData;
  createdAt: string;
}

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

function slugPath(slug: string) {
  return path.join(DATA_DIR, `${slug}.json`);
}

export async function slugExists(slug: string): Promise<boolean> {
  try {
    await fs.access(slugPath(slug));
    return true;
  } catch {
    return false;
  }
}

export async function saveInvitation(
  slug: string,
  data: InvitationData
): Promise<InvitationRecord> {
  await ensureDir();
  const record: InvitationRecord = { slug, data, createdAt: new Date().toISOString() };
  await fs.writeFile(slugPath(slug), JSON.stringify(record), "utf-8");
  return record;
}

export async function getInvitation(slug: string): Promise<InvitationRecord | null> {
  try {
    const raw = await fs.readFile(slugPath(slug), "utf-8");
    return JSON.parse(raw) as InvitationRecord;
  } catch {
    return null;
  }
}

/** Appends a short random suffix if the preferred slug is already taken. */
export async function generateUniqueSlug(preferred: string): Promise<string> {
  await ensureDir();
  const base = preferred || "wedding-invitation";
  if (!(await slugExists(base))) return base;
  for (let i = 0; i < 25; i++) {
    const candidate = `${base}-${Math.random().toString(36).slice(2, 7)}`;
    if (!(await slugExists(candidate))) return candidate;
  }
  return `${base}-${Date.now()}`;
}
