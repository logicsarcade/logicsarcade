import JsonLd from "@/components/JsonLd";
import { blogListSchema, webPageSchema, breadcrumbSchema } from "@/lib/schema";
import RealtimeSync from "@/components/RealtimeSync";
import { getPublishedBlogs } from "@/lib/blog-queries";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import ParticleCanvas from "@/components/ParticleCanvas";
import BlogList from "./BlogList";

// Fallback refresh every 5 min (instant refresh happens on every admin save)
export const revalidate = 300;

export const metadata = {
  title: "Software Engineering & Startup Insights Blog | LogicsArcade",
  description:
    "Practical engineering guides, Shopify app tutorials, React Native architecture, and SaaS MVP insights for US founders and developers.",
  keywords: [
    "software engineering blog",
    "shopify app development tutorial",
    "saas mvp development guide",
    "react native startup architecture",
    "next.js performance optimization",
  ],
  openGraph: {
    title: "Software Engineering & Startup Insights Blog | LogicsArcade",
    description:
      "Engineering guides, Shopify app tutorials, and SaaS MVP building insights for US founders.",
    locale: "en_US",
  },
};

export default async function BlogPage() {
  const blogs = await getPublishedBlogs();
  return (
    <>
      <RealtimeSync tables={["blogs"]} />
      <JsonLd data={[webPageSchema({ name: "Blog — LogicsArcade", description: "Tech insights, tutorials, and industry news from the LogicsArcade team.", path: "/blog", type: "CollectionPage" }), blogListSchema(blogs), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])]} />
      <Cursor />
      <ParticleCanvas />
      <Navbar />
      <main style={{ minHeight: "100vh", paddingTop: 100, paddingBottom: 80, position: "relative", zIndex: 1 }}>
        <div style={{ position: "fixed", top: "20%", right: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(234,88,12,0.1) 0%,transparent 70%)", pointerEvents: "none" }} />
        <BlogList blogs={blogs} />
      </main>
      <Footer />
    </>
  );
}
