import { SITE_URL } from "@/lib/site";
import { SERVICES } from "@/lib/services";

export const dynamic = "force-static";

export function GET() {
  const serviceLines = SERVICES.map(
    (s) => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${s.tagline} (${s.priceDisplay} USD)`
  ).join("\n");

  const body = `# LogicsArcade

> Full-stack software engineering studio building custom Next.js web applications, React Native mobile apps, Shopify apps, SaaS MVPs, AI integrations, and cloud infrastructure.

## Key Pages

- [Home](${SITE_URL}/): Overview of LogicsArcade engineering capabilities, featured portfolio work, and process.
- [Services](${SITE_URL}/services): Full catalog of software engineering services.
- [Pricing](${SITE_URL}/pricing): Transparent starting prices in USD and milestone-based engagement models.
- [Get a Quote](${SITE_URL}/quote): Interactive project scoping & quote request form with file attachment support.
- [Contact](${SITE_URL}/contact): Direct email, contact channels, and project inquiry form.
- [Blog](${SITE_URL}/blog): Technical guides on Next.js, Shopify app development, React Native, and SaaS MVPs.
- [Privacy Policy](${SITE_URL}/privacy): Data protection and privacy practices.
- [Terms & Conditions](${SITE_URL}/terms): Terms of service and IP ownership policies.

## Services & Starting Prices

${serviceLines}

## Contact & Business Details

- Email: info@logicsarcade.com
- Website: ${SITE_URL}
- MCP Server Card: ${SITE_URL}/.well-known/mcp/server-card.json
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
