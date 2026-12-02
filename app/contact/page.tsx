import JsonLd from "@/components/JsonLd";
import { webPageSchema, breadcrumbSchema } from "@/lib/schema";
import RealtimeSync from "@/components/RealtimeSync";
import { getBlockedDates } from "@/app/book/actions";
import BookingForm from "@/app/book/BookingForm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleCanvas from "@/components/ParticleCanvas";
import Cursor from "@/components/Cursor";
import Link from "next/link";

export const metadata = {
  title: "Contact LogicsArcade | Request a Free Project Quote",
  description:
    "Contact LogicsArcade for custom web, mobile, Shopify, and SaaS engineering. Email info@logicsarcade.com or submit your project brief for a free quote within 2 hours.",
  openGraph: {
    title: "Contact LogicsArcade | Request a Free Project Quote",
    description:
      "Get in touch with LogicsArcade for custom software engineering, milestone estimates, and architecture scoping.",
    locale: "en_US",
  },
};

export default async function ContactPage() {
  const blockedDates = await getBlockedDates();

  return (
    <>
      <RealtimeSync tables={["blocked_dates"]} />
      <JsonLd
        data={[
          webPageSchema({
            name: "Contact LogicsArcade | Request a Free Project Quote",
            description:
              "Contact LogicsArcade for custom web, mobile, Shopify, and SaaS engineering.",
            path: "/contact",
            type: "ContactPage",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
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
            maxWidth: 820,
            margin: "0 auto",
            padding: "40px clamp(16px, 4vw, 40px) 0",
          }}
        >
          <div style={{ marginBottom: 40 }}>
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 13,
                color: "#6b6b8a",
                textDecoration: "none",
                marginBottom: 24,
              }}
            >
              ← Back to LogicsArcade
            </Link>
            <div
              style={{
                fontSize: 11,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "var(--cyan)",
                marginBottom: 14,
                fontWeight: 500,
              }}
            >
              Contact Us
            </div>
            <h1
              style={{
                fontFamily: "var(--font-sg), sans-serif",
                fontSize: "clamp(34px,4vw,54px)",
                fontWeight: 700,
                letterSpacing: "-1.5px",
                lineHeight: 1.08,
                color: "#fff",
                marginBottom: 16,
              }}
            >
              Contact <span style={{ color: "#fb923c" }}>LogicsArcade</span>
            </h1>
            <p style={{ fontSize: 16, color: "#9090aa", lineHeight: 1.6, marginBottom: 20 }}>
              Reach us directly at{" "}
              <a href="mailto:info@logicsarcade.com" style={{ color: "var(--cyan)", textDecoration: "none" }}>
                info@logicsarcade.com
              </a>{" "}
              or submit your project details below to receive a custom technical proposal and quote within 2 hours.
            </p>
          </div>

          <BookingForm blockedDates={blockedDates} />
        </div>
      </main>
      <Footer />
    </>
  );
}
