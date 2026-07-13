"use client";

import { useInvitation } from "@/context/InvitationContext";
import { createId, InvitationData } from "@/lib/invitation-data";
import {
  TextField,
  TextAreaField,
  ImageField,
  DateTimeField,
} from "@/components/dashboard/FormControls";
import { Panel, RepeaterItem, AddButton } from "@/components/dashboard/Panel";

function toLocalInputValue(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function InvitationEditor({ onChange }: { onChange?: () => void }) {
  const { data, updateData } = useInvitation();

  function touch<T extends Partial<InvitationData>>(patch: T) {
    updateData(patch);
    onChange?.();
  }

  return (
    <div className="space-y-6">
      <section id="hero" className="scroll-mt-24">
        <Panel title="Couple & Hero" description="The very first thing guests read. Every field is optional.">
          <div className="grid grid-cols-2 gap-4">
            <TextField
              label="Groom's name"
              value={data.couple.groomName}
              onChange={(v) => touch({ couple: { ...data.couple, groomName: v } })}
              placeholder="e.g. John Doe"
            />
            <TextField
              label="Bride's name"
              value={data.couple.brideName}
              onChange={(v) => touch({ couple: { ...data.couple, brideName: v } })}
              placeholder="e.g. Jane Doe"
            />
          </div>
          <TextField
            label="Eyebrow line"
            value={data.hero.eyebrow}
            onChange={(v) => touch({ hero: { ...data.hero, eyebrow: v } })}
            hint="Small tracked-out line above the names"
          />
          <TextAreaField
            label="Blessing line"
            value={data.hero.blessing}
            onChange={(v) => touch({ hero: { ...data.hero, blessing: v } })}
          />
          <TextAreaField
            label="Romantic quote"
            value={data.quote}
            onChange={(v) => touch({ quote: v })}
            rows={3}
          />
        </Panel>
      </section>

      <section id="date" className="scroll-mt-24">
        <Panel
          title="Date & Countdown"
          description="Drives the scratch card reveal and the live countdown."
        >
          <DateTimeField
            label="Wedding date & time"
            value={toLocalInputValue(data.eventDateISO)}
            onChange={(v) => touch({ eventDateISO: v.length === 16 ? `${v}:00` : v })}
          />
        </Panel>
      </section>

      <section id="media" className="scroll-mt-24">
        <Panel title="Media Showcase" description="A featured video or highlight image.">
          <ImageField
            label="Poster image"
            value={data.media.posterImage}
            onChange={(v) => touch({ media: { ...data.media, posterImage: v } })}
          />
          <TextField
            label="Video link (optional)"
            value={data.media.videoUrl}
            onChange={(v) => touch({ media: { ...data.media, videoUrl: v } })}
            placeholder="https://youtube.com/..."
          />
          <TextField
            label="Caption"
            value={data.media.label}
            onChange={(v) => touch({ media: { ...data.media, label: v } })}
          />
        </Panel>
      </section>

      <section id="story" className="scroll-mt-24">
        <Panel title="Our Story" description="Introduce the bride and groom — add as many people as you like.">
          {data.story.map((person, i) => (
            <RepeaterItem
              key={person.id}
              onRemove={() => touch({ story: data.story.filter((p) => p.id !== person.id) })}
            >
              <div className="grid grid-cols-2 gap-3">
                <TextField
                  label="Name"
                  value={person.name}
                  onChange={(v) => {
                    const next = [...data.story];
                    next[i] = { ...person, name: v };
                    touch({ story: next });
                  }}
                />
                <TextField
                  label="Role"
                  value={person.role}
                  onChange={(v) => {
                    const next = [...data.story];
                    next[i] = { ...person, role: v };
                    touch({ story: next });
                  }}
                />
              </div>
              <ImageField
                label="Photo"
                aspect="aspect-square"
                value={person.photo}
                onChange={(v) => {
                  const next = [...data.story];
                  next[i] = { ...person, photo: v };
                  touch({ story: next });
                }}
              />
              <TextAreaField
                label="Note"
                value={person.note}
                onChange={(v) => {
                  const next = [...data.story];
                  next[i] = { ...person, note: v };
                  touch({ story: next });
                }}
              />
            </RepeaterItem>
          ))}
          <AddButton
            label="Add person"
            onClick={() =>
              touch({
                story: [...data.story, { id: createId(), name: "", role: "", note: "", photo: "" }],
              })
            }
          />
        </Panel>
      </section>

      <section id="timeline" className="scroll-mt-24">
        <Panel title="Program" description="The run of show for your event.">
          {data.timeline.map((ev, i) => (
            <RepeaterItem
              key={ev.id}
              onRemove={() => touch({ timeline: data.timeline.filter((t) => t.id !== ev.id) })}
            >
              <div className="grid grid-cols-2 gap-3">
                <TextField
                  label="Time"
                  value={ev.time}
                  onChange={(v) => {
                    const next = [...data.timeline];
                    next[i] = { ...ev, time: v };
                    touch({ timeline: next });
                  }}
                />
                <TextField
                  label="Event title"
                  value={ev.title}
                  onChange={(v) => {
                    const next = [...data.timeline];
                    next[i] = { ...ev, title: v };
                    touch({ timeline: next });
                  }}
                />
              </div>
              <TextField
                label="Note"
                value={ev.note}
                onChange={(v) => {
                  const next = [...data.timeline];
                  next[i] = { ...ev, note: v };
                  touch({ timeline: next });
                }}
              />
            </RepeaterItem>
          ))}
          <AddButton
            label="Add event"
            onClick={() =>
              touch({ timeline: [...data.timeline, { id: createId(), time: "", title: "", note: "" }] })
            }
          />
        </Panel>
      </section>

      <section id="gallery" className="scroll-mt-24">
        <Panel title="Gallery" description="Photos guests will see in the gallery grid.">
          <div className="grid grid-cols-2 gap-3">
            {data.gallery.map((src, i) => (
              <div key={i} className="relative">
                <ImageField
                  label={`Photo ${i + 1}`}
                  aspect="aspect-square"
                  value={src}
                  onChange={(v) => {
                    const next = [...data.gallery];
                    next[i] = v;
                    touch({ gallery: next });
                  }}
                />
                <button
                  type="button"
                  onClick={() => touch({ gallery: data.gallery.filter((_, idx) => idx !== i) })}
                  className="absolute -top-1 right-0 text-[10px] text-white/30 hover:text-red-400"
                >
                  remove
                </button>
              </div>
            ))}
          </div>
          <AddButton label="Add photo" onClick={() => touch({ gallery: [...data.gallery, ""] })} />
        </Panel>
      </section>

      <section id="venue" className="scroll-mt-24">
        <Panel title="Venue" description="Where the celebration takes place.">
          <TextField
            label="Venue name"
            value={data.venue.name}
            onChange={(v) => touch({ venue: { ...data.venue, name: v } })}
          />
          <TextAreaField
            label="Address"
            value={data.venue.address}
            onChange={(v) => touch({ venue: { ...data.venue, address: v } })}
            rows={2}
          />
          <TextField
            label="Google Maps link"
            value={data.venue.mapUrl}
            onChange={(v) => touch({ venue: { ...data.venue, mapUrl: v } })}
            placeholder="https://maps.google.com/..."
          />
        </Panel>
      </section>

      <section id="rsvp" className="scroll-mt-24">
        <Panel title="RSVP & Footer">
          <TextField
            label="RSVP heading"
            value={data.rsvp.heading}
            onChange={(v) => touch({ rsvp: { ...data.rsvp, heading: v } })}
          />
          <TextField
            label="RSVP subtext"
            value={data.rsvp.subtext}
            onChange={(v) => touch({ rsvp: { ...data.rsvp, subtext: v } })}
          />
          <TextField
            label="Hashtag"
            value={data.footer.hashtag}
            onChange={(v) => touch({ footer: { ...data.footer, hashtag: v } })}
          />
          <TextField
            label="Footer note"
            value={data.footer.note}
            onChange={(v) => touch({ footer: { ...data.footer, note: v } })}
          />
        </Panel>
      </section>
    </div>
  );
}
