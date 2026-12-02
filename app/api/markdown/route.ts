import { NextRequest } from "next/server";
import { SERVICES, PROCESS, getService } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

function mdResponse(markdown: string, status = 200) {
  return new Response(markdown, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: `</llms.txt>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"`,
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}

export async function GET(req: NextRequest) {
  const path = (req.nextUrl.searchParams.get("path") || "/").replace(/\/+$/, "") || "/";

  if (path === "/") {
    const servicesMd = SERVICES.map(
      (s) => `- **${s.name}** (${s.priceDisplay} USD): ${s.desc} ([Details](${SITE_URL}/services/${s.slug}))`
    ).join("\n");

    const processMd = PROCESS.map(
      (p, i) => `${i + 1}. **${p.title}**: ${p.desc}`
    ).join("\n");

    return mdResponse(`# LogicsArcade — Custom Web, Mobile & Shopify App Development Studio

Full-stack software engineering studio building high-performance Next.js web applications, React Native mobile apps, custom Shopify apps, and scalable SaaS MVPs.

## Services & Starting Prices

${servicesMd}

## Engineering Process

${processMd}

## Key Links

- [Pricing](${SITE_URL}/pricing)
- [Get a Quote](${SITE_URL}/quote)
- [Contact](${SITE_URL}/contact)
- [All Services](${SITE_URL}/services)
- [Blog](${SITE_URL}/blog)
- [Privacy Policy](${SITE_URL}/privacy)
- [Terms & Conditions](${SITE_URL}/terms)

## Contact

- Email: info@logicsarcade.com
- Website: ${SITE_URL}
`);
  }

  if (path === "/services") {
    const list = SERVICES.map(
      (s) => `## ${s.name}\n\n- **Starting Price:** ${s.priceDisplay} USD\n- **Summary:** ${s.tagline}\n- **Tech Stack:** ${s.tech.join(", ")}\n- **URL:** ${SITE_URL}/services/${s.slug}`
    ).join("\n\n");
    return mdResponse(`# LogicsArcade Services\n\n${list}\n`);
  }

  if (path.startsWith("/services/")) {
    const slug = path.replace("/services/", "");
    const svc = getService(slug);
    if (svc) {
      const features = svc.features.map((f) => `- **${f.title}:** ${f.desc}`).join("\n");
      const deliverables = svc.deliverables.map((d) => `- ${d}`).join("\n");
      const faqs = svc.faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n");
      return mdResponse(`# ${svc.name}\n\n> ${svc.tagline}\n\n**Starting Price:** ${svc.priceDisplay} USD\n\n${svc.overview.join("\n\n")}\n\n## Features\n\n${features}\n\n## Deliverables\n\n${deliverables}\n\n## Tech Stack\n\n${svc.tech.join(", ")}\n\n## FAQs\n\n${faqs}\n\n[Request a Quote](${SITE_URL}/quote?service=${svc.slug})\n`);
    }
  }

  if (path === "/pricing") {
    const rows = SERVICES.map(
      (s) => `| ${s.name} | ${s.priceDisplay} USD | ${SITE_URL}/quote?service=${s.slug} |`
    ).join("\n");
    return mdResponse(`# LogicsArcade Pricing\n\nTransparent starting prices in USD with milestone-based billing, mutual NDA, and 100% source code ownership.\n\n| Service | Starting Price | Quote |\n| --- | --- | --- |\n${rows}\n`);
  }

  if (path === "/contact" || path === "/quote") {
    return mdResponse(`# Contact & Request a Quote — LogicsArcade\n\n- **Email:** info@logicsarcade.com\n- **Quote Form:** ${SITE_URL}/quote\n- **Contact Page:** ${SITE_URL}/contact\n\nSubmit your project scope, budget, timeline, and optional requirements document (PDF, DOCX, XLSX, PNG, ZIP) at ${SITE_URL}/quote to receive a technical proposal within 2 hours.\n`);
  }

  return mdResponse(`# LogicsArcade\n\nRequested page: ${SITE_URL}${path}\n\n- [Home](${SITE_URL}/)\n- [Services](${SITE_URL}/services)\n- [Pricing](${SITE_URL}/pricing)\n- [Contact](${SITE_URL}/contact)\n- [llms.txt](${SITE_URL}/llms.txt)\n`);
}
