import { getBookingById } from "@/app/book/actions";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleCanvas from "@/components/ParticleCanvas";
import Cursor from "@/components/Cursor";
import Link from "next/link";

const SERVICES: Record<string, string> = {
  web: "Web Development",
  mobile: "Mobile Apps",
  shopify: "Shopify Apps",
  saas: "SaaS Development",
  ai: "AI Integration",
  other: "Other / Custom",
};

const BUDGETS: Record<string, string> = {
  "$1k-$5k": "$1,000 – $5,000",
  "$5k-$15k": "$5,000 – $15,000",
  "$15k-$50k": "$15,000 – $50,000",
  "$50k+": "$50,000+",
};

const TIMELINES: Record<string, string> = {
  asap: "ASAP (Within 2 weeks)",
  "1-3mo": "1–3 months",
  "3-6mo": "3–6 months",
  "6mo+": "6 months+",
};

function fmt12h(time: string) {
  if (!time || time.includes("Flexible")) return "Flexible (Email Quote)";
  const [h, m] = time.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  return `${h > 12 ? h - 12 : h || 12}:${String(m).padStart(2, "0")} ${ap}`;
}

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  const booking = id ? await getBookingById(id) : null;

  if (!booking) {
    return (
      <>
        <Cursor />
        <ParticleCanvas />
        <Navbar />
        <main style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: 1, padding: "80px 24px" }}>
          <div style={{ textAlign: "center", maxWidth: 440 }}>
            <div style={{ fontSize: 52, marginBottom: 20 }}>🔍</div>
            <h1 style={{ fontFamily: "var(--font-sg), sans-serif", fontSize: 28, color: "#fff", marginBottom: 12 }}>
              Quote Request Not Found
            </h1>
            <p style={{ color: "#6b6b8a", fontSize: 14, marginBottom: 24, lineHeight: 1.6 }}>
              We could not find a quote request matching this ID. You can submit your requirements anytime.
            </p>
            <Link
              href="/quote"
              style={{
                display: "inline-block",
                background: "linear-gradient(135deg,#ea580c,#c2410c)",
                color: "#fff",
                padding: "12px 28px",
                borderRadius: 100,
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              ← Get a Quote
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const isEmailOnly = !booking.preferred_time || booking.preferred_time.includes("Flexible");

  const dateStr = isEmailOnly
    ? "Flexible / Direct Email"
    : new Date(booking.preferred_date + "T00:00:00").toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });

  // Extract any attached file from project_desc
  let cleanDesc = booking.project_desc || "";
  let attachedFile: { name: string; url: string } | null = null;
  const attachmentMatch = cleanDesc.match(/\[Attachment:\s*([^|]+)\s*\|\s*([^\]]+)\]/);
  if (attachmentMatch) {
    attachedFile = { name: attachmentMatch[1].trim(), url: attachmentMatch[2].trim() };
    cleanDesc = cleanDesc.replace(attachmentMatch[0], "").trim();
  }

  return (
    <>
      <Cursor />
      <ParticleCanvas />
      <Navbar />

      <main style={{ minHeight: "100vh", paddingTop: 120, paddingBottom: 80, position: "relative", zIndex: 1 }}>
        <div style={{
          position: "fixed", top: "30%", left: "50%", transform: "translate(-50%,-50%)",
          width: 600, height: 300,
          background: "radial-gradient(ellipse, rgba(234,88,12,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 clamp(16px, 4vw, 40px)", textAlign: "center" }}>

          {/* Success icon */}
          <div style={{
            width: 88, height: 88, borderRadius: "50%",
            background: "rgba(74,222,128,0.1)",
            border: "2px solid rgba(74,222,128,0.35)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 28px",
            boxShadow: "0 0 50px rgba(74,222,128,0.2)",
            color: "#4ade80",
          }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "#4ade80", marginBottom: 14, fontWeight: 700 }}>
            Quote Request Received
          </div>
          <h1 style={{
            fontFamily: "var(--font-sg), sans-serif",
            fontSize: "clamp(32px,4vw,52px)",
            fontWeight: 700, letterSpacing: "-1.5px", lineHeight: 1.1,
            color: "#fff", marginBottom: 16,
          }}>
            You&apos;re all set,<br />
            <span style={{ color: "#fb923c" }}>{booking.full_name.split(" ")[0]}!</span>
          </h1>
          <p style={{ fontSize: 16, color: "#9090aa", lineHeight: 1.65, marginBottom: 44 }}>
            We&apos;ve received your requirements and will send a comprehensive technical proposal & quote to{" "}
            <span style={{ color: "#fff", fontWeight: 600 }}>{booking.email}</span>{" "}
            within 2 hours.
          </p>

          {/* Quote summary card */}
          <div style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 20, padding: "clamp(24px, 4vw, 36px) clamp(16px, 4vw, 40px)",
            textAlign: "left", marginBottom: 40,
            backdropFilter: "blur(10px)",
          }}>
            <div style={{ fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "var(--cyan)", marginBottom: 24, fontWeight: 600 }}>
              Quote Request Summary
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "20px 28px" }}>
              {[
                { icon: "👤", label: "Client Name",     value: booking.full_name },
                { icon: "✉️", label: "Email Address",  value: booking.email },
                { icon: "🛠️", label: "Requested Service", value: SERVICES[booking.service] ?? booking.service },
                { icon: "💰", label: "Budget Range",   value: BUDGETS[booking.budget] ?? booking.budget },
                { icon: "⏱️", label: "Timeline",       value: TIMELINES[booking.timeline] ?? booking.timeline },
                booking.company ? { icon: "🏢", label: "Company", value: booking.company } : null,
                booking.phone ? { icon: "📞", label: "Phone", value: booking.phone } : null,
                !isEmailOnly ? { icon: "📅", label: "Walkthrough Date", value: dateStr } : null,
                !isEmailOnly ? { icon: "⏰", label: "Walkthrough Time", value: `${fmt12h(booking.preferred_time)} (${booking.timezone})` } : null,
              ].filter(Boolean).map(item => (
                <div key={item!.label}>
                  <div style={{ fontSize: 11, color: "#6b6b8a", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 18, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{item!.icon}</span> {item!.label}
                  </div>
                  <div style={{ fontSize: 14, color: "#fff", fontWeight: 500 }}>{item!.value}</div>
                </div>
              ))}
            </div>

            {/* Attached Document */}
            {attachedFile && (
              <div style={{ marginTop: 20, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontSize: 11, color: "#6b6b8a", marginBottom: 8 }}>📎 Attached Document</div>
                <a
                  href={attachedFile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "rgba(234,88,12,0.1)",
                    border: "1px solid rgba(234,88,12,0.3)",
                    padding: "8px 14px",
                    borderRadius: 8,
                    color: "var(--cyan)",
                    fontSize: 13,
                    textDecoration: "none",
                    fontWeight: 500,
                  }}
                >
                  📄 {attachedFile.name} ↗
                </a>
              </div>
            )}

            {cleanDesc && (
              <div style={{ marginTop: 20, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontSize: 11, color: "#6b6b8a", marginBottom: 8 }}>📝 Project Scope & Details</div>
                <div style={{ fontSize: 14, color: "#ccc", lineHeight: 1.65 }}>{cleanDesc}</div>
              </div>
            )}

            {/* Quote Reference ID */}
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 11, color: "#6b6b8a" }}>Quote Reference ID</span>
              <code style={{ fontSize: 11, color: "var(--cyan)", fontFamily: "monospace", background: "rgba(255,255,255,0.04)", padding: "3px 8px", borderRadius: 6 }}>
                {booking.id}
              </code>
            </div>
          </div>

          {/* What happens next */}
          <div style={{ marginBottom: 48 }}>
            <div style={{ fontSize: 13, color: "#6b6b8a", marginBottom: 20, fontWeight: 500 }}>What happens next?</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { step: "1", text: "Our technical architect analyzes your scope, tech stack requirements, and deliverables." },
                { step: "2", text: "You receive a transparent proposal with milestone estimates and timeline options via email." },
                { step: "3", text: isEmailOnly ? "You review the estimate and can approve or request scope adjustments anytime." : "We connect at your selected walkthrough slot to answer questions and align on the roadmap." },
              ].map(item => (
                <div key={item.step} style={{ display: "flex", alignItems: "flex-start", gap: 14, textAlign: "left", background: "rgba(255,255,255,0.02)", borderRadius: 12, padding: "14px 18px", border: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(234,88,12,0.15)", border: "1px solid rgba(234,88,12,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fb923c", flexShrink: 0 }}>
                    {item.step}
                  </div>
                  <span style={{ fontSize: 14, color: "#9090aa", lineHeight: 1.5 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "linear-gradient(135deg,#ea580c,#c2410c)",
              color: "#fff", padding: "14px 32px", borderRadius: 100,
              fontSize: 15, fontWeight: 600, textDecoration: "none",
              boxShadow: "0 0 30px rgba(234,88,12,0.35)",
            }}>
              ← Back to Home
            </Link>
            <Link href="/quote" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "transparent", border: "1px solid rgba(255,255,255,0.1)",
              color: "#9090aa", padding: "14px 32px", borderRadius: 100,
              fontSize: 15, textDecoration: "none",
            }}>
              Request Another Quote
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
