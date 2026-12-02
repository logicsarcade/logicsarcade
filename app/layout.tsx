import type { Metadata } from "next";
import "./globals.css";
import { Space_Grotesk, Inter } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import favicon from "../icons/favicon.ico";
import favicon16 from "../icons/favicon-16x16.png";
import favicon32 from "../icons/favicon-32x32.png";
import appleIcon from "../icons/apple-touch-icon.png";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import WebMCPTools from "@/components/WebMCPTools";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-sg", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "LogicsArcade — Custom Web, Mobile & Shopify App Development Studio",
    template: "%s | LogicsArcade",
  },
  description:
    "Full-stack software engineering studio building high-performance Next.js web applications, React Native mobile apps, custom Shopify apps, and scalable SaaS MVPs for US startups, founders, and growing brands.",
  keywords: [
    "custom shopify app development agency",
    "next.js web development agency",
    "react native app development company for startups",
    "saas mvp development services",
    "mvp software development company",
    "hire dedicated developers usa timezone",
    "shopify plus custom development",
    "full-stack react development agency",
    "ai workflow automation integration",
    "cross-platform mobile app developers",
  ],
  authors: [{ name: "LogicsArcade Engineering Team", url: SITE_URL }],
  creator: "LogicsArcade",
  publisher: "LogicsArcade",
  icons: {
    icon: [
      { url: favicon.src },
      { url: favicon16.src, sizes: "16x16", type: "image/png" },
      { url: favicon32.src, sizes: "32x32", type: "image/png" },
    ],
    shortcut: favicon.src,
    apple: appleIcon.src,
  },
  alternates: { canonical: "./" },
  openGraph: {
    siteName: "LogicsArcade",
    type: "website",
    locale: "en_US",
    title: "LogicsArcade — Custom Web, Mobile & Shopify App Development Studio",
    description:
      "Full-stack software engineering studio building high-performance Next.js web apps, React Native mobile apps, custom Shopify apps, and scalable SaaS MVPs for US startups and founders.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "LogicsArcade — Custom Web, Mobile & Shopify App Development Studio",
    description:
      "Custom software engineering for US startups: Next.js, React Native, Shopify apps, and scalable SaaS MVPs with US timezone alignment.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-US" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <GoogleAnalytics />
        <WebMCPTools />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        {children}
      </body>
    </html>
  );
}
