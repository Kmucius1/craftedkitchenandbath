"use client";

import { useEffect, useMemo, useState } from "react";
import { captureAttributionFromLocation, getStoredAttribution, storeAttributionIfAbsent } from "@/lib/campaign";

// Talks to the Crafted CRM: real open consultation times from Tylor's calendar,
// and the booking itself (which lands in the CRM and on his Outlook calendar).
const CRM = (process.env.NEXT_PUBLIC_CRM_URL || "https://crm.craftedkitchenandbath.com").replace(/\/$/, "");

type Slot = { start: string; label: string };
type Person = { firstName: string; fullName: string; email: string | null; phone: string | null; service: string | null; city: string | null };

const BLUE = "#2771B0";
const INK = "#1A202C";
const MUTED = "#4A5568";
const display = "var(--font-display), 'Montserrat', system-ui, sans-serif";

const PROJECTS = ["Kitchen remodel", "Bathroom remodel", "Kitchen & bathroom", "Whole-home interior", "Flooring", "Something else"];

const dayKey = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date(iso));
const dayLabel = (iso: string) => {
  const d = new Date(iso);
  return {
    dow: new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short" }).format(d),
    date: new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", month: "short", day: "numeric" }).format(d),
  };
};
const timeLabel = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" }).format(new Date(iso));

export default function BookingWidget() {
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [person, setPerson] = useState<Person | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", service: PROJECTS[0], city: "", notes: "", company: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const captured = captureAttributionFromLocation();
    if (captured) storeAttributionIfAbsent(captured);
    const t = new URLSearchParams(window.location.search).get("t");
    fetch(`${CRM}/api/public/booking${t ? `?t=${encodeURIComponent(t)}` : ""}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: { slots: Slot[]; person: Person | null }) => {
        setSlots(data.slots ?? []);
        if (data.slots?.length) setDay(dayKey(data.slots[0].start));
        if (data.person) {
          setPerson(data.person);
          const service = PROJECTS.find((p) => data.person?.service && p.toLowerCase().startsWith(data.person.service.toLowerCase().split(" ")[0]));
          setForm((f) => ({
            ...f,
            fullName: data.person?.fullName ?? f.fullName,
            email: data.person?.email ?? f.email,
            phone: data.person?.phone ?? f.phone,
            city: data.person?.city ?? f.city,
            service: service ?? f.service,
          }));
        }
      })
      .catch(() => setLoadFailed(true));
  }, []);

  const days = useMemo(() => {
    const map = new Map<string, Slot[]>();
    for (const s of slots ?? []) {
      const k = dayKey(s.start);
      map.set(k, [...(map.get(k) ?? []), s]);
    }
    return [...map.entries()];
  }, [slots]);

  const chosen = (slots ?? []).find((s) => s.start === slot) ?? null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!slot) {
      setError("Pick a day and time above.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`${CRM}/api/public/booking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, start: slot, token: new URLSearchParams(window.location.search).get("t"), attribution: getStoredAttribution() }),
      });
      const data = await res.json();
      if (data.ok) {
        setDone(data.label || chosen?.label || "your chosen time");
      } else {
        setError(data.error || "Something went wrong. Please call (727) 383-7550.");
        if (data.slots) {
          setSlots(data.slots);
          setSlot(null);
        }
      }
    } catch {
      setError("Could not reach our calendar. Please call (727) 383-7550.");
    } finally {
      setBusy(false);
    }
  }

  const card: React.CSSProperties = {
    background: "#FFFFFF",
    borderRadius: 16,
    boxShadow: "0 18px 50px rgba(26,32,44,0.14)",
    padding: "28px clamp(20px, 4vw, 32px)",
    border: "1px solid rgba(0,0,0,0.06)",
  };
  const input: React.CSSProperties = {
    width: "100%",
    padding: "12px 14px",
    border: "1px solid rgba(0,0,0,0.14)",
    borderRadius: 10,
    fontSize: 16,
    color: INK,
    background: "#FFFFFF",
    boxSizing: "border-box",
  };
  const label: React.CSSProperties = { display: "block", fontSize: 13, fontWeight: 600, color: MUTED, margin: "0 0 6px" };

  if (done) {
    return (
      <div style={card} role="status">
        <p style={{ fontSize: 13, letterSpacing: "0.16em", textTransform: "uppercase", color: BLUE, fontWeight: 700, margin: "0 0 12px" }}>You’re booked</p>
        <h2 style={{ fontFamily: display, fontSize: 28, fontWeight: 500, color: INK, margin: "0 0 12px", lineHeight: 1.25 }}>{done}</h2>
        <p style={{ fontSize: 16, color: MUTED, lineHeight: 1.6, margin: 0 }}>
          A confirmation is on its way to {form.email}. Tylor will reach out beforehand to confirm the details. Need to change it? Call{" "}
          <a href="tel:+17273837550" style={{ color: BLUE, fontWeight: 600 }}>(727) 383-7550</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} style={card} aria-labelledby="book-heading">
      <h2 id="book-heading" style={{ fontFamily: display, fontSize: 24, fontWeight: 500, color: INK, margin: "0 0 4px" }}>
        {person?.firstName ? `${person.firstName}, pick a time that works` : "Pick a time that works"}
      </h2>
      <p style={{ fontSize: 14, color: MUTED, margin: "0 0 18px" }}>Free, no-obligation · about 1 hour · Eastern time</p>

      {/* Day + time */}
      {slots === null && !loadFailed && <div style={{ height: 120, borderRadius: 10, background: "#EEF0F4" }} aria-label="Loading open times" />}
      {loadFailed && (
        <p style={{ fontSize: 15, color: MUTED }}>
          Our calendar didn’t load. Call <a href="tel:+17273837550" style={{ color: BLUE, fontWeight: 600 }}>(727) 383-7550</a> and we’ll book you in.
        </p>
      )}
      {slots && !slots.length && (
        <p style={{ fontSize: 15, color: MUTED }}>
          Tylor’s calendar is full for the next two weeks. Leave your details below and we’ll call you with the next opening.
        </p>
      )}
      {days.length > 0 && (
        <>
          <div role="radiogroup" aria-label="Day" style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 6, marginBottom: 12 }}>
            {days.map(([k, list]) => {
              const { dow, date } = dayLabel(list[0].start);
              const on = day === k;
              return (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => { setDay(k); setSlot(null); }}
                  style={{
                    flex: "0 0 auto", minWidth: 68, padding: "10px 8px", borderRadius: 10, cursor: "pointer",
                    border: `1.5px solid ${on ? BLUE : "rgba(0,0,0,0.12)"}`, background: on ? "#EBF4FF" : "#FFFFFF", color: INK,
                  }}
                >
                  <span style={{ display: "block", fontSize: 12, color: on ? BLUE : MUTED, fontWeight: 600 }}>{dow}</span>
                  <span style={{ display: "block", fontSize: 15, fontWeight: 700 }}>{date}</span>
                </button>
              );
            })}
          </div>
          <div role="radiogroup" aria-label="Time" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))", gap: 8, marginBottom: 20 }}>
            {(days.find(([k]) => k === day)?.[1] ?? []).map((s) => {
              const on = slot === s.start;
              return (
                <button
                  key={s.start}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setSlot(s.start)}
                  style={{
                    padding: "11px 6px", borderRadius: 10, cursor: "pointer", fontSize: 15, fontWeight: 600,
                    border: `1.5px solid ${on ? BLUE : "rgba(0,0,0,0.12)"}`, background: on ? BLUE : "#FFFFFF", color: on ? "#FFFFFF" : INK,
                  }}
                >
                  {timeLabel(s.start)}
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Details */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div style={{ gridColumn: "1 / -1" }}>
          <label htmlFor="b-name" style={label}>Full name</label>
          <input id="b-name" required autoComplete="name" style={input} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        </div>
        <div>
          <label htmlFor="b-email" style={label}>Email</label>
          <input id="b-email" type="email" required autoComplete="email" style={input} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label htmlFor="b-phone" style={label}>Phone</label>
          <input id="b-phone" type="tel" required autoComplete="tel" style={input} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div>
          <label htmlFor="b-service" style={label}>Project</label>
          <select id="b-service" style={input} value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
            {PROJECTS.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="b-city" style={label}>City</label>
          <input id="b-city" autoComplete="address-level2" style={input} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="e.g. Palm Harbor" />
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <label htmlFor="b-notes" style={label}>Anything we should know? (optional)</label>
          <textarea id="b-notes" rows={2} style={{ ...input, resize: "vertical" }} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        </div>
        <input aria-hidden tabIndex={-1} autoComplete="off" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} style={{ position: "absolute", left: -9999, width: 1, height: 1 }} />
      </div>

      {error && <p role="alert" style={{ color: "#B42318", fontSize: 14, margin: "14px 0 0" }}>{error}</p>}

      <button
        type="submit"
        disabled={busy}
        style={{
          width: "100%", marginTop: 18, padding: "16px 20px", borderRadius: 12, border: "none", cursor: busy ? "wait" : "pointer",
          background: BLUE, color: "#FFFFFF", fontSize: 17, fontWeight: 700, letterSpacing: "0.01em",
        }}
      >
        {busy ? "Booking…" : chosen ? `Book ${chosen.label.replace(" at ", ", ")}` : "Book my free consultation"}
      </button>
      <p style={{ fontSize: 12, color: "#6B7280", margin: "10px 0 0", textAlign: "center" }}>
        We’ll only use your details to plan your consultation. No spam, ever.
      </p>
    </form>
  );
}
