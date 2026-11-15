import JsonLd from "@/components/JsonLd";
import { webPageSchema, servicesListSchema, breadcrumbSchema } from "@/lib/schema";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import ParticleCanvas from "@/components/ParticleCanvas";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES, PROCESS } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Software Engineering & MVP Development Services for Startups | LogicsArcade",
  description:
    "Full-stack software engineering services for startups and scaling brands: Next.js web applications, React Native mobile apps, custom Shopify apps, and SaaS MVPs with agile sprint delivery.",
  keywords: [
    "software engineering services",
    "mvp development services for startups",
    "custom web development agency",
    "react native app development company",
    "custom shopify app development agency",
    "hire dedicated development team",
  ],
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/services`,
    title: "Software Engineering & MVP Development Services for Startups | LogicsArcade",
    description:
      "Full-stack software engineering services for startups and scaling brands: Next.js, React Native, Shopify apps, and SaaS MVPs.",
    locale: "en_US",
    siteName: "LogicsArcade",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Engineering & MVP Development Services | LogicsArcade",
    description: "Next.js, React Native, Shopify apps, and SaaS MVP development for startups.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            name: "Software Engineering & MVP Development Services for Startups | LogicsArcade",
            description:
              "Full-stack software engineering services for startups and brands: Next.js web applications, React Native mobile apps, custom Shopify apps, and SaaS MVPs with agile sprint delivery.",
            path: "/services",
            type: "CollectionPage",
          }),
          servicesListSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />
      <Cursor />
      <ParticleCanvas />
      <Navbar />
      <main style={{ position: "relative", zIndex: 1, paddingTop: 140 }}>
        <div className="svc-wrap">
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "#6b6b8a", marginBottom: 28 }}>
            <Link href="/" style={{ color: "#6b6b8a", textDecoration: "none" }}>Home</Link>
            <span style={{ margin: "0 8px" }}>/</span>
            <span style={{ color: "#9090aa" }}>Services</span>
          </nav>

          <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "var(--cyan)", marginBottom: 16, fontWeight: 500 }}>
            Engineering Services • Full-Stack Development
          </div>
          <h1 style={{ fontFamily: "var(--font-sg), sans-serif", fontSize: "clamp(34px,5vw,60px)", fontWeight: 700, letterSpacing: "-2px", lineHeight: 1.08, color: "#fff", maxWidth: 780 }}>
            Full-stack development & MVP services for <span style={{ color: "#fb923c" }}>startups & brands</span>
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 17, lineHeight: 1.7, maxWidth: 640, marginTop: 20 }}>
            From initial concept to launch and scale, our engineering team covers custom Next.js web applications, React Native mobile apps, Shopify private apps, and cloud infrastructure with dedicated sprint collaboration.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20, marginTop: 56 }}>
            {SERVICES.map(s => <ServiceCard key={s.slug} s={s} />)}
          </div>

          {/* How we work */}
          <div style={{ marginTop: 110 }}>
            <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "var(--cyan)", marginBottom: 14, fontWeight: 500 }}>How We Work</div>
            <h2 style={{ fontFamily: "var(--font-sg), sans-serif", fontSize: "clamp(26px,3vw,40px)", fontWeight: 700, letterSpacing: "-1px", color: "#fff", marginBottom: 32 }}>
              A clear process, every time
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
              {PROCESS.map((p, i) => (
                <div key={p.title} style={{ background: "var(--glass)", border: "1px solid var(--glass-border)", borderRadius: 20, padding: "28px 26px" }}>
                  <div style={{ fontFamily: "var(--font-sg), sans-serif", fontSize: 14, color: "var(--cyan)", marginBottom: 12 }}>0{i + 1}</div>
                  <div style={{ fontFamily: "var(--font-sg), sans-serif", fontSize: 18, fontWeight: 600, color: "#fff", marginBottom: 8 }}>{p.title}</div>
                  <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.65 }}>{p.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div style={{
            margin: "110px 0 120px", textAlign: "center", padding: "56px 24px", borderRadius: 28,
            background: "linear-gradient(135deg, rgba(234,88,12,0.16), rgba(249,115,22,0.05))",
            border: "1px solid var(--glass-border)",
          }}>
            <h2 style={{ fontFamily: "var(--font-sg), sans-serif", fontSize: "clamp(26px,3.2vw,40px)", fontWeight: 700, letterSpacing: "-1px", color: "#fff" }}>Not sure which service you need?</h2>
            <p style={{ color: "var(--muted)", fontSize: 16, margin: "14px auto 28px", maxWidth: 480, lineHeight: 1.7 }}>
              Tell us about your idea on a free strategy call and we will suggest the best way forward.
            </p>
            <Link href="/book" className="svc-btn svc-btn-primary">Book a Free Call →</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
