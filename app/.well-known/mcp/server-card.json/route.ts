import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const card = {
    $schema: "https://static.modelcontextprotocol.io/schemas/server-card/v1.json",
    name: "com.logicsarcade/mcp",
    title: "LogicsArcade Software Engineering Studio",
    description:
      "Discover LogicsArcade software engineering services, transparent USD pricing, and project quote submission details.",
    version: "1.0.0",
    transport: {
      type: "streamable-http",
      endpoint: `${SITE_URL}/api/mcp`,
    },
    endpoint: `${SITE_URL}/api/mcp`,
    capabilities: {
      tools: {
        listChanged: false,
      },
      resources: {
        subscribe: false,
        listChanged: false,
      },
    },
    documentationUrl: `${SITE_URL}/llms.txt`,
    contact: {
      email: "info@logicsarcade.com",
      url: `${SITE_URL}/contact`,
    },
  };

  return Response.json(card, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
