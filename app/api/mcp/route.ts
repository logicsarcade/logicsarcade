import { NextRequest } from "next/server";
import { SERVICES } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

const TOOLS = [
  {
    name: "list_services",
    description:
      "List LogicsArcade software engineering services, tech stacks, and starting prices in USD.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "get_pricing",
    description: "Get transparent starting prices and engagement details for LogicsArcade services.",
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
  },
  {
    name: "get_contact_info",
    description: "Get LogicsArcade contact email, quote submission URL, and business hours.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id = null, method, params } = body ?? {};

    if (method === "initialize") {
      return Response.json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2025-03-26",
          serverInfo: { name: "com.logicsarcade/mcp", version: "1.0.0" },
          capabilities: { tools: { listChanged: false } },
        },
      });
    }

    if (method === "tools/list") {
      return Response.json({
        jsonrpc: "2.0",
        id,
        result: { tools: TOOLS },
      });
    }

    if (method === "tools/call") {
      const toolName = params?.name;
      const args = params?.arguments ?? {};

      if (toolName === "list_services") {
        return Response.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  SERVICES.map((s) => ({
                    slug: s.slug,
                    name: s.name,
                    startingPriceUSD: Number(s.startingPrice),
                    priceDisplay: s.priceDisplay,
                    url: `${SITE_URL}/services/${s.slug}`,
                    tech: s.tech,
                  })),
                  null,
                  2
                ),
              },
            ],
          },
        });
      }

      if (toolName === "get_pricing") {
        const filtered = args.slug
          ? SERVICES.filter((s) => s.slug === args.slug)
          : SERVICES;
        return Response.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  filtered.map((s) => ({
                    service: s.name,
                    startingPrice: Number(s.startingPrice),
                    currency: "USD",
                    priceDisplay: s.priceDisplay,
                    quoteUrl: `${SITE_URL}/quote?service=${s.slug}`,
                  })),
                  null,
                  2
                ),
              },
            ],
          },
        });
      }

      if (toolName === "get_contact_info") {
        return Response.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [
              {
                type: "text",
                text: JSON.stringify(
                  {
                    email: "info@logicsarcade.com",
                    quoteUrl: `${SITE_URL}/quote`,
                    contactUrl: `${SITE_URL}/contact`,
                    pricingUrl: `${SITE_URL}/pricing`,
                  },
                  null,
                  2
                ),
              },
            ],
          },
        });
      }

      return Response.json(
        { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${toolName}` } },
        { status: 404 }
      );
    }

    return Response.json(
      { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } },
      { status: 400 }
    );
  } catch {
    return Response.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      { status: 400 }
    );
  }
}
