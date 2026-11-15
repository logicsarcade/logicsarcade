import JsonLd from "@/components/JsonLd";
import { webPageSchema, breadcrumbSchema } from "@/lib/schema";
import RealtimeSync from "@/components/RealtimeSync";
import { getBlockedDates } from "./actions";
import BookingForm from "./BookingForm";
import Navbar from "@/components/Navbar";
import ParticleCanvas from "@/components/ParticleCanvas";
import Cursor from "@/components/Cursor";
import Link from "next/link";

export const metadata = {
  title: "Book a Free Product Strategy & Scoping Call | LogicsArcade",
  description:
    "Schedule a free 30-minute product architecture and scoping consultation with LogicsArcade. Get expert technical advice, rough budget estimates, and MVP timelines with dedicated sprint collaboration.",
  keywords: [
    "hire software developers call",
    "mvp scoping consultation",
    "software development quote",
    "free technical consultation for startups",
    "hire dedicated developers",
  ],
  openGraph: {
    title: "Book a Free Product Strategy & Scoping Call | LogicsArcade",
    description:
      "Get expert technical advice, rough budget estimates, and MVP timelines with dedicated sprint collaboration.",
    locale: "en_US",
  },
};

export default async function BookPage() {
  const blockedDates = await getBlockedDates();

  return (
    <>
      <RealtimeSync tables={["blocked_dates"]} />
      <JsonLd
        data={[
          webPageSchema({
            name: "Book a Free Product Strategy & Scoping Call | LogicsArcade",
            description:
              "Schedule a free 30-minute product architecture and scoping consultation with LogicsArcade. Get expert technical advice, rough budget estimates, and MVP timelines with dedicated sprint collaboration.",
            path: "/book",
            type: "ContactPage",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Book a Call", path: "/book" },
          ]),
        ]}
      />
      <Cursor />
      <ParticleCanvas />
      <Navbar />

      <main
        style={{
          minHeight: "100vh",
          paddingTop: 100,
          paddingBottom: 80,
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "fixed",
            top: "20%",
            right: "-10%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(234,88,12,0.1) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "fixed",
            bottom: "10%",
            left: "-5%",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(249,115,22,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 clamp(16px, 4vw, 40px)" }}>
          {/* Breadcrumb */}
          <div
            style={{
              marginBottom: 36,
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
              color: "#6b6b8a",
            }}
          >
            <Link href="/" style={{ color: "#6b6b8a", textDecoration: "none" }}>
              Home
            </Link>
            <span>›</span>
            <span style={{ color: "var(--cyan)" }}>Book a Call</span>
          </div>

          <div className="book-split">
            <div style={{ flex: "1 1 auto", maxWidth: 520 }}>
              {/* Page header */}
              <div style={{ marginBottom: 40 }}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "rgba(234,88,12,0.08)",
                    border: "1px solid rgba(234,88,12,0.25)",
                    borderRadius: 100,
                    padding: "6px 16px",
                    fontSize: 12,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    color: "var(--cyan)",
                    marginBottom: 24,
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      background: "var(--cyan)",
                      borderRadius: "50%",
                      display: "inline-block",
                      animation: "pulse 2s infinite",
                    }}
                  />
                  Free 30-Minute Call
                </div>
                <h1
                  style={{
                    fontFamily: "var(--font-sg), sans-serif",
                    fontSize: "clamp(36px,5vw,60px)",
                    fontWeight: 700,
                    letterSpacing: "-2px",
                    lineHeight: 1.05,
                    color: "#fff",
                    marginBottom: 16,
                  }}
                >
                  Let&apos;s talk about
                  <br />
                  <span style={{ color: "#fb923c" }}>your project</span>
                </h1>
                <p
                  style={{
                    fontSize: 16,
                    color: "#6b6b8a",
                    maxWidth: 500,
                    lineHeight: 1.65,
                  }}
                >
                  Tell us what you&apos;re building. We&apos;ll come prepared
                  with ideas, a rough scope, and honest advice — no sales pitch.
                </p>
              </div>

              {/* Trust badges */}
              <div
                style={{
                  display: "flex",
                  gap: 32,
                  marginBottom: 56,
                  flexWrap: "wrap",
                }}
              >
                {[
                  { icon: "⚡", text: "Response within 2 hours" },
                  { icon: "🔒", text: "Mutual NDA & 100% IP ownership" },
                  { icon: "🌍", text: "Global & remote-friendly" },
                ].map((b) => (
                  <div
                    key={b.text}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontSize: 13,
                      color: "#6b6b8a",
                    }}
                  >
                    <span style={{ fontSize: 16 }}>{b.icon}</span>
                    {b.text}
                  </div>
                ))}
              </div>
            </div>
            {/* Form card */}
            <div
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 24,
                padding: "clamp(24px, 4vw, 48px) clamp(16px, 4vw, 48px)",
                backdropFilter: "blur(10px)",
                width: "100%",
                maxWidth: 620,
              }}
            >
              <BookingForm blockedDates={blockedDates} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

