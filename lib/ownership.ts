const OWNED_KEY = "owned-invitation-slugs";
const LAST_KEY = "last-invitation-slug";

function readOwned(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(OWNED_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

/** Call right after a successful generate — marks this browser as the owner. */
export function rememberGeneratedSlug(slug: string) {
  if (typeof window === "undefined") return;
  try {
    const owned = readOwned();
    if (!owned.includes(slug)) owned.push(slug);
    window.localStorage.setItem(OWNED_KEY, JSON.stringify(owned));
    window.localStorage.setItem(LAST_KEY, slug);
  } catch {
    /* ignore */
  }
}

export function isOwnedSlug(slug: string): boolean {
  return readOwned().includes(slug);
}

export function getLastGeneratedSlug(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(LAST_KEY);
  } catch {
    return null;
  }
}
