import JsonLd from "@/components/JsonLd";
import { webPageSchema, breadcrumbSchema, servicesListSchema } from "@/lib/schema";
import { SERVICES } from "@/lib/services";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticleCanvas from "@/components/ParticleCanvas";
import Cursor from "@/components/Cursor";
import Link from "next/link";

export const metadata = {
  title: "Pricing & Engagement Models | LogicsArcade",
  description:
    "Transparent starting prices for custom Next.js web development, React Native mobile apps, Shopify apps, SaaS MVPs, AI integrations, and DevOps.",
  openGraph: {
    title: "Pricing & Engagement Models | LogicsArcade",
    description:
      "Transparent starting prices and milestone-based engagement models for software engineering.",
    locale: "en_US",
  },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Pricing & Engagement Models | LogicsArcade",
            description:
              "Transparent starting prices for custom web, mobile, Shopify, SaaS, AI, and DevOps engineering.",
            path: "/pricing",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
          servicesListSchema(),
        ]}
      />
      <Cursor />
      <ParticleCanvas />
      <Navbar />

      <main
        style={{
          minHeight: "100vh",
          paddingTop: 120,
          paddingBottom: 80,
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          style={{
            maxWidth: 1120,
            margin: "0 auto",
            padding: "0 clamp(16px, 5vw, 60px)",
          }}
        >
          <div style={{ marginBottom: 48 }}>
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
                fontWeight: 600,
              }}
            >
              Transparent Pricing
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
              Clear pricing for <span style={{ color: "#fb923c" }}>every stage</span>
            </h1>
            <p style={{ fontSize: 16, color: "#9090aa", maxWidth: 640, lineHeight: 1.65 }}>
              Every engagement includes mutual NDA protection, 100% source code ownership, weekly sprint demos, and milestone-based billing in USD.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: 24,
              marginBottom: 56,
            }}
          >
            {SERVICES.map((s) => (
              <div
                key={s.slug}
                style={{
                  background: "var(--navy)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontSize: 24, marginBottom: 12 }}>{s.icon}</div>
                  <h2
                    style={{
                      fontFamily: "var(--font-sg), sans-serif",
                      fontSize: 20,
                      fontWeight: 600,
                      color: "#fff",
                      marginBottom: 8,
                    }}
                  >
                    {s.name}
                  </h2>
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 700,
                      color: "#fb923c",
                      marginBottom: 12,
                    }}
                  >
                    {s.priceDisplay} USD
                  </div>
                  <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6, marginBottom: 20 }}>
                    {s.desc}
                  </p>
                </div>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <Link
                    href={`/quote?service=${encodeURIComponent(s.slug)}`}
                    style={{
                      background: "linear-gradient(135deg, #ea580c, #c2410c)",
                      color: "#fff",
                      padding: "10px 20px",
                      borderRadius: 100,
                      fontSize: 13,
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    Get a Quote
                  </Link>
                  <Link
                    href={`/services/${s.slug}`}
                    style={{
                      color: "var(--cyan)",
                      fontSize: 13,
                      fontWeight: 500,
                      textDecoration: "none",
                    }}
                  >
                    Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
