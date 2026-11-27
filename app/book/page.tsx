import type { Metadata } from "next";
import Image from "next/image";
import { pageOg } from "@/lib/seo";
import BookingWidget from "@/components/BookingWidget";
import { getGoogleReviews } from "@/lib/reviews";

export const metadata: Metadata = {
  title: "Book Your Free Design Consultation",
  description:
    "Pick a time on Tylor’s calendar for a free, no-obligation kitchen or bathroom design consultation with Crafted Kitchen & Bath. Serving Tampa Bay. Licensed CGC1541816.",
  alternates: { canonical: "/book" },
  openGraph: pageOg("/book"),
};

const BLUE = "#2771B0";
const INK = "#1A202C";
const MUTED = "#4A5568";
const display = "var(--font-display), 'Montserrat', system-ui, sans-serif";
const W = "/images/wp";

// Real Crafted projects (same library as /our-work).
const gallery = [
  { src: `${W}/Hunter-Kitchen-hires.png`, title: "Open-Concept Coastal Kitchen", place: "Oldsmar" },
  { src: `${W}/IMG_6153-scaled.jpeg`, title: "Spa-Inspired Master Bath", place: "Tampa" },
  { src: `${W}/IMG_2580-scaled.jpeg`, title: "Two-Tone Chef’s Kitchen", place: "Palm Harbor" },
  { src: `${W}/IMG_0801-scaled.jpg`, title: "Sage Vanity, Brass Fixtures", place: "Safety Harbor" },
  { src: `${W}/IMG_6133-scaled.jpeg`, title: "Walnut Kitchen, Waterfall Island", place: "Pinellas County" },
  { src: `${W}/IMG_1243-scaled.jpg`, title: "Walk-In Shower, Shiplap Walls", place: "Clearwater" },
  { src: `${W}/IMG_6137-scaled.jpeg`, title: "Waterfront Kitchen", place: "Tampa Bay" },
  { src: `${W}/IMG_6061-1-scaled.jpg`, title: "Modern Bath, Marble Shower", place: "Tampa Bay" },
];

const steps = [
  { n: "1", title: "Pick a time", body: "Choose an open slot on Tylor’s calendar. It takes 30 seconds." },
  { n: "2", title: "Talk through your ideas", body: "Tylor walks through your space, style and budget, and shows you materials." },
  { n: "3", title: "Get a clear plan", body: "You leave with a scope, a ballpark and next steps. No pressure, no obligation." },
];

const trust = ["Licensed · CGC1541816", "250+ Tampa Bay homes", "Free, no obligation"];

export default async function BookPage() {
  const { reviews, aggregateRating: rating, totalCount: total } = await getGoogleReviews(3);

  return (
    <>
      {/* ── HERO + BOOKING ─────────────────────────────────────────────── */}
      <section style={{ position: "relative", background: "#0F1B2B", overflow: "hidden" }}>
        <Image src={`${W}/IMG_2580-scaled.jpeg`} alt="" fill priority sizes="100vw" style={{ objectFit: "cover", opacity: 0.28 }} />
        <div
          style={{
            position: "relative",
            maxWidth: 1180,
            margin: "0 auto",
            padding: "clamp(112px, 15vw, 150px) 24px clamp(48px, 7vw, 80px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "clamp(28px, 5vw, 64px)",
            alignItems: "center",
          }}
        >
          <div style={{ color: "#F4F7FB" }}>
            <p style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#8EC5F2", fontWeight: 700, margin: "0 0 16px" }}>
              Free Design Consultation
            </p>
            <h1 style={{ fontFamily: display, fontWeight: 300, fontSize: "clamp(34px, 5.4vw, 58px)", lineHeight: 1.12, margin: "0 0 18px" }}>
              Let’s design the kitchen or bath you’ve been picturing.
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: "#D6E2F0", margin: "0 0 26px", maxWidth: 520 }}>
              Book a free, one-on-one consultation with Tylor Craft, owner of Crafted Kitchen &amp; Bath. Bring your ideas; we’ll bring 250+ finished Tampa Bay projects of experience.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
              <Image src="/images/team/tylor.jpg" alt="Tylor Craft, owner" width={64} height={64} style={{ borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(255,255,255,0.6)" }} />
              <div>
                <p style={{ margin: 0, fontWeight: 700, fontSize: 16 }}>Tylor Craft</p>
                <p style={{ margin: 0, fontSize: 14, color: "#B9C8DA" }}>Owner · Crafted Kitchen &amp; Bath</p>
              </div>
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", gap: "10px 18px" }}>
              {trust.map((t) => (
                <li key={t} style={{ fontSize: 14, color: "#D6E2F0", display: "flex", alignItems: "center", gap: 8 }}>
                  <span aria-hidden style={{ width: 8, height: 8, borderRadius: 8, background: "#8EC5F2", display: "inline-block" }} />
                  {t}
                </li>
              ))}
            </ul>
            {rating ? (
              <p style={{ marginTop: 18, fontSize: 15, color: "#F4F7FB" }}>
                <span style={{ color: "#F5C451", letterSpacing: 2 }} aria-hidden>★★★★★</span>{" "}
                <b>{rating.toFixed(1)}</b> on Google{total ? ` · ${total} reviews` : ""}
              </p>
            ) : null}
          </div>
          <div id="book">
            <BookingWidget />
          </div>
        </div>
      </section>

      {/* ── GALLERY ────────────────────────────────────────────────────── */}
      <section style={{ background: "#F7F8FA", padding: "clamp(56px, 8vw, 96px) 24px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <p style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: BLUE, fontWeight: 700, margin: "0 0 10px" }}>Recent Work</p>
          <h2 style={{ fontFamily: display, fontWeight: 300, fontSize: "clamp(28px, 4vw, 42px)", color: INK, margin: "0 0 28px" }}>
            Real homes, finished by our crew
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(clamp(150px, 22vw, 260px), 1fr))", gap: 12 }}>
            {gallery.map((g) => (
              <figure key={g.src} style={{ margin: 0, position: "relative", aspectRatio: "4 / 3", overflow: "hidden", borderRadius: 12, background: "#E8ECF0" }}>
                <Image src={g.src} alt={`${g.title}, ${g.place} FL`} fill sizes="(max-width: 700px) 100vw, 33vw" style={{ objectFit: "cover" }} />
                <figcaption
                  style={{
                    position: "absolute", left: 0, right: 0, bottom: 0, padding: "28px 14px 12px",
                    background: "linear-gradient(transparent, rgba(15,27,43,0.78))", color: "#FFFFFF", fontSize: 14,
                  }}
                >
                  <b>{g.title}</b> · {g.place}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT TO EXPECT ─────────────────────────────────────────────── */}
      <section style={{ background: "#FFFFFF", padding: "clamp(56px, 8vw, 96px) 24px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <h2 style={{ fontFamily: display, fontWeight: 300, fontSize: "clamp(28px, 4vw, 42px)", color: INK, margin: "0 0 28px" }}>
            What happens at your consultation
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18 }}>
            {steps.map((s) => (
              <div key={s.n} style={{ border: "1px solid rgba(0,0,0,0.08)", borderRadius: 14, padding: 24 }}>
                <span style={{ display: "inline-flex", width: 40, height: 40, borderRadius: 40, background: "#EBF4FF", color: BLUE, fontWeight: 800, alignItems: "center", justifyContent: "center", marginBottom: 14 }}>{s.n}</span>
                <h3 style={{ fontFamily: display, fontSize: 20, fontWeight: 600, color: INK, margin: "0 0 8px" }}>{s.title}</h3>
                <p style={{ fontSize: 16, lineHeight: 1.6, color: MUTED, margin: 0 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ────────────────────────────────────────────────────── */}
      {reviews.length > 0 && (
        <section style={{ background: "#F7F8FA", padding: "clamp(56px, 8vw, 96px) 24px" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            <h2 style={{ fontFamily: display, fontWeight: 300, fontSize: "clamp(28px, 4vw, 42px)", color: INK, margin: "0 0 28px" }}>
              What homeowners say
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
              {reviews.slice(0, 3).map((r) => (
                <blockquote key={r.author} style={{ margin: 0, background: "#FFFFFF", borderRadius: 14, padding: 24, border: "1px solid rgba(0,0,0,0.06)" }}>
                  <p style={{ color: "#F5A524", letterSpacing: 2, margin: "0 0 10px" }} aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(Math.round(r.rating))}</p>
                  <p style={{ fontSize: 16, lineHeight: 1.6, color: INK, margin: "0 0 14px" }}>
                    “{r.quote.length > 260 ? `${r.quote.slice(0, 257).trim()}…` : r.quote}”
                  </p>
                  <footer style={{ fontSize: 14, color: MUTED, fontWeight: 600 }}>{r.author}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FINAL CTA ──────────────────────────────────────────────────── */}
      <section style={{ background: BLUE, padding: "clamp(48px, 7vw, 72px) 24px", textAlign: "center" }}>
        <h2 style={{ fontFamily: display, fontWeight: 300, fontSize: "clamp(26px, 4vw, 38px)", color: "#FFFFFF", margin: "0 0 18px" }}>
          Your new space starts with one conversation.
        </h2>
        <a href="#book" style={{ display: "inline-block", background: "#FFFFFF", color: BLUE, fontWeight: 700, fontSize: 17, padding: "15px 30px", borderRadius: 12, textDecoration: "none" }}>
          Pick my consultation time
        </a>
        <p style={{ color: "#DCEBFA", fontSize: 15, margin: "16px 0 0" }}>
          Prefer to talk? Call <a href="tel:+17273837550" style={{ color: "#FFFFFF", fontWeight: 700 }}>(727) 383-7550</a>
        </p>
      </section>
    </>
  );
}
