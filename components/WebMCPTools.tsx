"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SERVICES } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

interface WebMCPTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContext {
  registerTool?: (tool: WebMCPTool) => void;
  unregisterTool?: (name: string) => void;
}

export default function WebMCPTools() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;
    if (typeof navigator === "undefined") return;

    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!mc || typeof mc.registerTool !== "function") return;

    const registered: string[] = [];
    const register = (tool: WebMCPTool) => {
      try {
        mc.registerTool!(tool);
        registered.push(tool.name);
      } catch {
        // Ignore duplicate registration errors across soft navigations
      }
    };

    register({
      name: "list_services",
      description:
        "List LogicsArcade software engineering services, tech stacks, and starting prices in USD.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: () => ({
        services: SERVICES.map((s) => ({
          slug: s.slug,
          name: s.name,
          startingPriceUSD: Number(s.startingPrice),
          priceDisplay: s.priceDisplay,
          tagline: s.tagline,
          tech: s.tech,
          url: `${SITE_URL}/services/${s.slug}`,
        })),
      }),
    });

    register({
      name: "get_pricing",
      description:
        "Get transparent starting prices in USD for LogicsArcade software development services.",
      inputSchema: {
        type: "object",
        properties: {
          slug: {
            type: "string",
            description: "Optional service slug (e.g. web-development, mobile-apps, shopify-apps, saas-development)",
          },
        },
        additionalProperties: false,
      },
      execute: (args) => {
        const slug = typeof args?.slug === "string" ? args.slug : undefined;
        const items = slug ? SERVICES.filter((s) => s.slug === slug) : SERVICES;
        return {
          currency: "USD",
          pricingUrl: `${SITE_URL}/pricing`,
          services: items.map((s) => ({
            slug: s.slug,
            name: s.name,
            startingPrice: Number(s.startingPrice),
            priceDisplay: s.priceDisplay,
            quoteUrl: `${SITE_URL}/quote?service=${s.slug}`,
          })),
        };
      },
    });

    register({
      name: "open_quote_form",
      description:
        "Navigate to the LogicsArcade project quote request form, optionally pre-selecting a service.",
      inputSchema: {
        type: "object",
        properties: {
          service: {
            type: "string",
            description: "Optional service slug (web-development, mobile-apps, shopify-apps, saas-development, ai-integrations, devops-cloud, seo)",
          },
        },
        additionalProperties: false,
      },
      execute: (args) => {
        const service = typeof args?.service === "string" ? args.service : "";
        const target = service ? `/quote?service=${encodeURIComponent(service)}` : "/quote";
        router.push(target);
        return { navigatedTo: `${SITE_URL}${target}` };
      },
    });

    register({
      name: "get_contact_info",
      description: "Get LogicsArcade contact email, quote URL, pricing URL, and legal links.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: () => ({
        email: "info@logicsarcade.com",
        contactUrl: `${SITE_URL}/contact`,
        quoteUrl: `${SITE_URL}/quote`,
        pricingUrl: `${SITE_URL}/pricing`,
        privacyUrl: `${SITE_URL}/privacy`,
        termsUrl: `${SITE_URL}/terms`,
      }),
    });

    return () => {
      if (typeof mc.unregisterTool === "function") {
        for (const name of registered) {
          try {
            mc.unregisterTool(name);
          } catch {
            // Ignore cleanup errors
          }
        }
      }
    };
  }, [pathname, router]);

  return null;
}
