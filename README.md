# Invitation Studio — Digital Wedding Invitation

A premium, mobile-first wedding invitation builder with two distinct
templates, built with Next.js App Router, Tailwind CSS, and Framer Motion.

## Setup

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## ⚠️ Before you deploy: read this about storage

Generated invitations are saved on the server, keyed by a short slug, so the
public link can stay clean (`/invitation/john-jane`) instead of carrying the
whole invitation in the URL. The included storage (`lib/store.ts`) writes
JSON files to a `.data/` folder on disk. That's genuinely fine for:

- local development
- traditional always-on Node hosting — a VPS, Docker, Railway, Render,
  `next start` on your own server, etc.

It will **not** reliably work on serverless platforms with an ephemeral or
read-only filesystem (this includes Vercel's default deployment target) —
writes may not persist between requests or across function instances, so
a freshly generated link could 404 for someone else a moment later.

If you're deploying to serverless, swap `lib/store.ts` for a real
database or key-value store (Vercel KV, Upstash Redis, Supabase, Postgres,
etc.) before going live. Every other file in the app only calls that file's
four exported functions (`saveInvitation`, `getInvitation`, `slugExists`,
`generateUniqueSlug`), so it's the only file that needs to change — see the
comment at the top of `lib/store.ts` for details.

## How it works

**1. Dashboard (`/dashboard`)** — the entry point. Opening the site fresh
always lands here — a sidebar with four sections:
- **Templates** — pick between two designs (see below)
- **Preview** — a live, view-only look at your *current draft*, in
  whichever template you last selected. This always reflects what you're
  actively filling in on the Create page — it is completely independent of
  whether you've generated an invitation yet, and generating one elsewhere
  never changes what this tab shows.
- **About** — what the tool does and how
- **FAQ** — answers about editing, sharing, and privacy

**2. Create (`/create?template=...`)** — after picking a template, fill in
your details: names, date, story, timeline, gallery, venue, RSVP copy. Every
field is optional — leave anything blank and it falls back to generic
content (see below). You can edit freely here, as many times as you like;
the Preview tab updates live as you type.

**3. Generate** — tapping **Generate Invitation** saves your invitation to
the server, gets back a clean slug built from your names (e.g. `john-jane`,
or `john-jane-x7k2p` if that slug's taken), and takes you straight to
`/invitation/john-jane` with a **share link already open and ready to
copy**. From that point on, nothing about that invitation can be edited —
not by you, not by anyone you send the link to.

Visiting the site root (`/`) never skips straight to an invitation; it
always shows the Dashboard, so "opening the site" and "viewing a specific
generated invitation" are two clearly separate places.

**4. Share any time** — on `/invitation/[slug]`, a Share button (bottom
corner, visible only to the browser that generated it) reopens that same
link box. The link is always just `yourdomain.com/invitation/john-jane` —
nothing else — because the actual content lives on the server, not in the
URL. A **Start Over** button next to Share resets your local draft and
returns you to the Dashboard; the generated invitation and its link keep
working regardless.

If you need to change something after generating, go back to Dashboard →
Templates and go through the flow again — that produces a new invitation
with its own new link, rather than modifying the old one.

## No hardcoded names, anywhere

Every template renders through `getCoupleNames` / `getCoupleHeading` /
`getCoupleInitials` in `lib/invitation-data.ts` — nothing displays a
specific person's name unless you typed it in. Leave the name fields empty
and:
- The hero shows **"Wedding Invitation"** instead of two blank names
- The door/envelope monogram and footer initials show a **♥** instead of
  fabricated initials
- Story cards fall back to their role ("The Groom" / "The Bride") and a
  **♥** avatar instead of a blank name
- The footer hashtag falls back to a generic **#OURWEDDINGDAY**

Form field placeholders use generic examples ("e.g. John Doe") purely as
typing hints — they're never the actual default content.

## Performance & mobile notes

- The root route (`/`) renders the Dashboard directly with no client-side
  redirect and no loading gate.
- `/invitation/[slug]` is a Server Component that reads storage directly
  and renders the invitation server-side — no client-side fetch, no
  loading spinner for guests opening a link.
- Full-screen sections use `min-h-app` / `min-h-hero` (defined in
  `globals.css`) instead of raw `min-h-screen` / `100svh`. These fall back
  to plain `100vh` on browsers/webviews that don't support dynamic
  viewport units, avoiding the extra blank space or clipped content that
  shows up in some mobile in-app browsers.
- Primary tap targets (the ribbon, the wax seal, the flip card, all CTA
  buttons) use `touch-manipulation` to remove the ~300ms tap delay and
  accidental double-tap-zoom some mobile browsers/webviews add by default.
- `app/layout.tsx` sets an explicit `viewport` (width=device-width,
  viewport-fit=cover) so content isn't cut off behind notches/safe areas
  in mobile webviews.

## The two templates

| | Golden Charcoal (classic) | Emerald Bloom (new) |
|---|---|---|
| Palette | Charcoal black + metallic gold | Ivory + emerald green |
| Entrance | Ribbon-tied double doors that swing open | Wax-sealed envelope that cracks open |
| Date reveal | Scratch-off gold foil card | Tap-to-flip card |
| Typography | Playfair Display | Cormorant Garamond |
| Gallery | Grid | Horizontal scroll |
| Timeline | Dotted vertical line | Numbered badges |

Both read from the exact same content model — pick whichever look fits,
fill in your details once, and the sections render themselves.

## Structure

- `lib/invitation-data.ts` — the data model, generic default content, the
  `TemplateId` type, and the name-display helpers
- `lib/store.ts` — server-side storage for generated invitations (see the
  storage warning above)
- `lib/share.ts` — builds the `groom-bride` slug from a couple's names
- `lib/ownership.ts` — client-side (`localStorage`) check for "did this
  browser generate this invitation" — what gates the Share/Start Over
  controls and the Dashboard's "you already have one" banner
- `context/InvitationContext.tsx` — `InvitationProvider` (root) manages the
  creator's own in-progress draft in `localStorage`;
  `InvitationDataOverrideProvider` is a lightweight read-only provider used
  to render one specific fetched invitation record without touching that
  draft at all
- `app/api/invitations/route.ts` — `POST` endpoint: saves a finished
  invitation and returns its slug
- `app/dashboard/page.tsx` — thin route wrapper around
  `components/dashboard/DashboardHome.tsx` (sidebar: Templates / Preview /
  About / FAQ)
- `app/create/` — the per-template invitation form (`CreateForm.tsx`,
  wrapped in `page.tsx` for the `useSearchParams` Suspense requirement)
- `app/invitation/[slug]/` — the generated invitation itself: `page.tsx` is
  an async Server Component that fetches the record straight from
  `lib/store.ts` and renders it read-only; `InvitationPageControls.tsx` is
  the small client-side overlay (Share / Start Over) that only appears for
  the browser that generated it
- `app/page.tsx` — root route: always the Dashboard
- `components/dashboard/` — reusable form inputs (`FormControls.tsx`),
  section cards (`Panel.tsx`), the shared editor (`InvitationEditor.tsx`),
  and the copyable link UI (`ShareLinkBox.tsx`)
- `components/templates/classic/` — the Golden Charcoal template
  (`ClassicInvitation.tsx` assembles `components/*.tsx` + `DoorEntrance.tsx`)
- `components/templates/emerald/` — the Emerald Bloom template, fully
  self-contained (its own entrance, sections, and ornament styles)

## Adding a third template

1. Add its id to `TemplateId` in `lib/invitation-data.ts`.
2. Create `components/templates/<name>/` with your own section components
   (they can all just call `useInvitation()` for content — no new data
   fields needed unless your design needs extra content).
3. Assemble them in a `<Name>Invitation.tsx`.
4. Render it from `app/invitation/[slug]/page.tsx` and from the Preview tab
   in `components/dashboard/DashboardHome.tsx`, alongside the existing
   `ClassicInvitation` / `EmeraldInvitation` branches.
5. Add a card for it in `DashboardHome.tsx`'s `TemplatesView`.
