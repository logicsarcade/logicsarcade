import JsonLd from "@/components/JsonLd";
import { webPageSchema, breadcrumbSchema } from "@/lib/schema";
import ContactForm from "./ContactForm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleCanvas from "@/components/ParticleCanvas";
import Cursor from "@/components/Cursor";
import Link from "next/link";

export const metadata = {
  title: "Contact LogicsArcade",
  description:
    "Contact LogicsArcade for inquiries, partnerships, or support. Email info@logicsarcade.com or send us a message directly.",
  openGraph: {
    title: "Contact LogicsArcade",
    description:
      "Get in touch with LogicsArcade for software engineering inquiries, partnerships, or general questions.",
    locale: "en_US",
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Contact LogicsArcade",
            description:
              "Contact LogicsArcade for inquiries, partnerships, or support.",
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
            maxWidth: 760,
            margin: "0 auto",
            padding: "40px clamp(16px, 4vw, 40px) 0",
          }}
        >
          <div style={{ marginBottom: 36 }}>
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
              Get in <span style={{ color: "#fb923c" }}>touch</span>
            </h1>
            <p style={{ fontSize: 16, color: "#9090aa", lineHeight: 1.6, marginBottom: 12 }}>
              Have a question or want to discuss an idea? Reach us at{" "}
              <a href="mailto:info@logicsarcade.com" style={{ color: "var(--cyan)", textDecoration: "none" }}>
                info@logicsarcade.com
              </a>{" "}
              or send a message below. Looking for a detailed project estimate?{" "}
              <Link href="/quote" style={{ color: "#fb923c", textDecoration: "none", fontWeight: 500 }}>
                Request a quote →
              </Link>
            </p>
          </div>

          <ContactForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
