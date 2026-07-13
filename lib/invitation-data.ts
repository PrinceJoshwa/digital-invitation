export type TemplateId = "classic" | "emerald";

export interface StoryPerson {
  id: string;
  name: string;
  role: string;
  note: string;
  photo: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  note: string;
}

export interface InvitationData {
  template: TemplateId;
  couple: {
    groomName: string;
    brideName: string;
  };
  hero: {
    eyebrow: string;
    blessing: string;
  };
  quote: string;
  /** ISO datetime string, e.g. 2026-05-16T12:30:00 — drives scratch card + countdown */
  eventDateISO: string;
  media: {
    label: string;
    posterImage: string;
    videoUrl: string;
  };
  story: StoryPerson[];
  timeline: TimelineEvent[];
  gallery: string[];
  venue: {
    name: string;
    address: string;
    mapUrl: string;
  };
  rsvp: {
    heading: string;
    subtext: string;
  };
  footer: {
    hashtag: string;
    note: string;
  };
}

export const defaultInvitationData: InvitationData = {
  template: "classic",
  couple: {
    groomName: "",
    brideName: "",
  },
  hero: {
    eyebrow: "TOGETHER WITH THEIR FAMILIES",
    blessing:
      "request the honour of your presence as they begin their forever, together.",
  },
  quote:
    "Two souls, one story — written in the quiet language only they understand, now spoken aloud for all who love them to hear.",
  eventDateISO: "2026-05-16T12:30:00",
  media: {
    label: "OUR FILM",
    posterImage: "",
    videoUrl: "",
  },
  story: [
    {
      id: "person1",
      name: "",
      role: "The Groom",
      note: "Share a little about him here — his personality, how you met, what makes him, him.",
      photo: "",
    },
    {
      id: "person2",
      name: "",
      role: "The Bride",
      note: "Share a little about her here — her personality, how you met, what makes her, her.",
      photo: "",
    },
  ],
  timeline: [
    { id: "t1", time: "4:00 PM", title: "Guest Arrival", note: "Welcome drinks & photo wall" },
    { id: "t2", time: "5:00 PM", title: "Wedding Ceremony", note: "Exchange of vows" },
    { id: "t3", time: "7:00 PM", title: "Dinner Reception", note: "Feast, music & first dance" },
  ],
  gallery: [],
  venue: {
    name: "",
    address: "",
    mapUrl: "",
  },
  rsvp: {
    heading: "Send a Message",
    subtext: "We can't wait to celebrate with you",
  },
  footer: {
    hashtag: "",
    note: "With love, from our families to yours.",
  },
};

export function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/**
 * Templates must never hardcode names — everything renders through these
 * helpers so an unfilled invitation shows a generic, sensible fallback
 * instead of sample names every visitor would otherwise see.
 */
export function getCoupleNames(data: Pick<InvitationData, "couple">) {
  const groom = data.couple.groomName.trim();
  const bride = data.couple.brideName.trim();
  return { groom, bride, hasBoth: Boolean(groom && bride), hasAny: Boolean(groom || bride) };
}

export function getCoupleHeading(data: Pick<InvitationData, "couple">): string {
  const { groom, bride, hasAny } = getCoupleNames(data);
  if (!hasAny) return "Wedding Invitation";
  if (groom && bride) return `${groom} & ${bride}`;
  return groom || bride;
}

export function getCoupleInitials(data: Pick<InvitationData, "couple">): string {
  const { groom, bride, hasAny } = getCoupleNames(data);
  if (!hasAny) return "♥";
  const g = groom ? groom[0].toUpperCase() : "";
  const b = bride ? bride[0].toUpperCase() : "";
  return [g, b].filter(Boolean).join(" & ");
}
