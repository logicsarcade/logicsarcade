export interface Service {
  slug: string;
  icon: string;
  name: string;
  startingPrice: string; // numeric USD string for Offer schema
  priceDisplay: string;  // human-readable starting price
  tagline: string;       // one line under the title on the detail page
  desc: string;          // short text used on cards
  overview: string[];    // paragraphs
  features: { title: string; desc: string }[];
  deliverables: string[];
  tech: string[];
  faqs: { q: string; a: string }[];
}

// To add a service later: add one object here. The home section, /services,
// /services/[slug], the sitemap and the 404 search all pick it up automatically.
export const SERVICES: Service[] = [
  {
    slug: "web-development",
    icon: "🌐",
    name: "Web Development",
    startingPrice: "3000",
    priceDisplay: "From $3,000",
    tagline: "Custom Next.js & full-stack web applications engineered for speed, conversions, and scale.",
    desc: "Custom Next.js web development agency for startups and brands. High-performance, production-ready React applications with dedicated timezone alignment.",
    overview: [
      "We design and build custom full-stack web applications, business platforms, interactive dashboards, and client portals for startups and growing companies. Built with Next.js, React, Node.js, and TypeScript, every application is architected for sub-second page loads, enterprise security, and effortless scaling.",
      "From initial product scoping to production deployment, we optimize for Core Web Vitals, conversion rates, and search engine discoverability. Our agile engineering sprints ensure you receive weekly code demos, transparent GitHub commits, and direct communication in your timezone.",
    ],
    features: [
      { title: "Custom Next.js & React Apps", desc: "Tailor-made web applications engineered around your exact business logic and user flows, never cookie-cutter templates." },
      { title: "Core Web Vitals & Performance", desc: "Sub-second server-side rendering (SSR), static generation, image optimization, and edge caching for peak Google rankings." },
      { title: "Production-Grade Security", desc: "Role-based access control (RBAC), OAuth/SSO authentication, input validation, and enterprise-grade data encryption as standard practice." },
      { title: "Agile Engineering Sprints", desc: "Daily standup visibility, weekly video demos, and real-time collaboration via Slack, Linear, and GitHub with dedicated timezone overlap." },
    ],
    deliverables: [
      "Responsive UI/UX design and component development",
      "Robust REST & GraphQL APIs with PostgreSQL/MongoDB",
      "Custom admin management panel or headless CMS",
      "Automated CI/CD pipelines and AWS/Vercel deployment",
      "Full source code ownership, documentation, and handover",
    ],
    tech: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "MongoDB", "Tailwind CSS", "GraphQL"],
    faqs: [
      { q: "How do you handle project communication and updates?", a: "We provide dedicated project managers and senior engineers with extensive working hours overlap. We communicate via dedicated Slack channels, Loom async updates, and scheduled weekly Zoom sprint reviews." },
      { q: "Do you sign NDAs and who owns the intellectual property (IP)?", a: "Yes, we sign mutual NDAs before reviewing proprietary requirements. You retain 100% intellectual property ownership of all source code, design assets, and database schemas from day one upon milestone completion." },
      { q: "Can you modernize or rebuild our existing web application without downtime?", a: "Absolutely. We perform zero-downtime incremental migrations, moving legacy architectures (e.g. older WordPress or monolithic apps) over to high-speed Next.js while protecting your current SEO rankings, URLs, and database integrity." },
    ],
  },
  {
    slug: "mobile-apps",
    icon: "📱",
    name: "Mobile Apps",
    startingPrice: "5000",
    priceDisplay: "From $5,000",
    tagline: "Cross-platform iOS and Android mobile app development for startups and brands.",
    desc: "React Native mobile app development company. Launch native iOS and Android apps with a single shared codebase, 60fps animations, and App Store approval.",
    overview: [
      "We build high-performance mobile applications for iOS and Android using React Native, enabling startups and established brands to reach both platforms simultaneously with one unified codebase. Save up to 50% on development and maintenance costs without sacrificing native smoothness, biometrics, or hardware capabilities.",
      "Our team manages the entire mobile product lifecycle: human-centered UX design, responsive frontend engineering, backend cloud integration, rigorous device testing, and guaranteed Apple App Store and Google Play Store submission and approval.",
    ],
    features: [
      { title: "Single Codebase, Both Platforms", desc: "Ship to both iOS and Android simultaneously with over 90% shared code, reducing time-to-market and ongoing maintenance overhead." },
      { title: "Native Device Capabilities", desc: "Flawless integration with Face ID/Touch ID, Apple Pay/Google Pay, GPS location, camera, push notifications, and offline data sync." },
      { title: "Silicon Valley Design Standard", desc: "Intuitive touch gestures, 60fps micro-interactions, and accessible interfaces tested across modern iPhones, iPads, and Android flagships." },
      { title: "Guaranteed Store Approval", desc: "End-to-end guidance through Apple App Store and Google Play guidelines, handling metadata, provisioning, and reviewer requirements." },
    ],
    deliverables: [
      "Mobile UX wireframing and interactive Figma prototypes",
      "Production-ready iOS and Android React Native builds",
      "Secure cloud backend, GraphQL/REST APIs, and database sync",
      "Push notification integration (OneSignal, Firebase)",
      "App Store and Google Play launch management",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Firebase", "Apple Pay", "Google Pay", "Redux", "GraphQL"],
    faqs: [
      { q: "Why choose React Native over building two separate native apps?", a: "React Native compiles to native iOS and Android UI elements, delivering native 60fps performance while sharing the same business logic. For 95% of consumer and business apps, it cuts your build cost and timeline in half compared to hiring separate Swift and Kotlin teams." },
      { q: "Do you handle the App Store and Google Play submission process?", a: "Yes. We configure all provisioning profiles, signing certificates, app privacy manifests, store screenshots, and submission questionnaires, and we support you through any reviewer feedback until your app is live." },
      { q: "Can the mobile app work offline?", a: "Yes. We implement robust local SQLite or WatermelonDB caching with automatic conflict-free synchronization so your users can access data and perform actions without an active internet connection." },
    ],
  },
  {
    slug: "shopify-apps",
    icon: "🛍️",
    name: "Shopify Apps",
    startingPrice: "2500",
    priceDisplay: "From $2,500",
    tagline: "Custom Shopify app development, private apps, and Online Store 2.0 theme engineering.",
    desc: "Custom Shopify app development agency for brands and Shopify Plus merchants. Private apps, custom integrations, and public App Store SaaS products.",
    overview: [
      "We engineer custom Shopify apps, private merchant integrations, and bespoke Online Store 2.0 theme solutions for high-volume ecommerce brands and Shopify Plus merchants. Replace dozens of bloated third-party plugins with a lean, custom-tailored solution that accelerates page speed and unlocks proprietary checkout workflows.",
      "Whether you need a private app to connect Shopify to your ERP/3PL warehouse, a custom product customizer, or a full public SaaS app built for the official Shopify App Store using Next.js, Node.js, and Polaris UI, our certified developers build compliant, secure solutions."
    ],
    features: [
      { title: "Private & Custom Shopify Apps", desc: "Extend your Shopify admin with custom business logic, automated fulfillment rules, and internal tools built on Shopify's latest GraphQL APIs." },
      { title: "Shopify Plus & Checkout Extensibility", desc: "Custom checkout rules, post-purchase upsells, tiered B2B pricing, and custom discounts utilizing Shopify Checkout Extensibility." },
      { title: "3PL, ERP & Inventory Sync", desc: "Automate bi-directional data pipelines between Shopify and NetSuite, QuickBooks, ShipStation, Klaviyo, and custom warehouse systems." },
      { title: "Public App Store SaaS Engineering", desc: "Build revenue-generating public Shopify apps equipped with OAuth, App Bridge, Billing API, and Polaris UI for the Shopify App Store." },
    ],
    deliverables: [
      "Custom Shopify app architecture and API integration",
      "Shopify Polaris UI and App Bridge frontend",
      "Webhook processing engine with automated retry queues",
      "Checkout Extensibility extensions and theme app extensions",
      "Shopify App Store submission audit and ongoing maintenance",
    ],
    tech: ["Shopify GraphQL API", "Shopify App Bridge", "Polaris UI", "Node.js", "Next.js", "Liquid", "PostgreSQL", "Redis"],
    faqs: [
      { q: "When should an ecommerce brand build a custom Shopify app?", a: "When off-the-shelf apps fail to support your unique business rules, when monthly app subscription fees become prohibitive, or when multiple third-party scripts bloat your store and lower your conversion rate. A custom private app runs on your own server and executes your exact workflow." },
      { q: "Are your Shopify apps compatible with Checkout Extensibility?", a: "Yes. We build exclusively on Shopify's modern developer platform: Checkout Extensibility, Functions, Theme App Extensions, and Webhooks, avoiding deprecated scripts and ensuring longevity through Shopify updates." },
      { q: "Can you help us build and launch a public app on the Shopify App Store?", a: "Yes. We have built apps featured in the Shopify App Store. We handle OAuth flow, mandatory compliance webhooks, billing subscriptions, and security guidelines required to pass Shopify's strict review." },
    ],
  },
  {
    slug: "saas-development",
    icon: "⚡",
    name: "SaaS Development",
    startingPrice: "5000",
    priceDisplay: "From $5,000",
    tagline: "SaaS MVP development services for startups, founders, and entrepreneurs.",
    desc: "SaaS MVP development agency. Rapidly validate and launch your subscription product in 4–8 weeks with multi-tenancy, Stripe billing, and scalable cloud architecture.",
    overview: [
      "We partner with non-technical founders, early-stage startups, and product teams to engineer market-ready SaaS MVPs that attract customers and impress investors. Instead of spending 12 months in development, we scope, build, and launch your core product in 4 to 8 weeks on a predictable, fixed budget.",
      "Every SaaS build is constructed on modern multi-tenant foundations: secure user authentication, role-based authorization, self-serve Stripe recurring billing, interactive analytical dashboards, and an automated cloud infrastructure that scales effortlessly from your first 10 beta testers to 100,000 active users."
    ],
    features: [
      { title: "Rapid 4–8 Week MVP Delivery", desc: "Focus strictly on the high-value features that solve your users' core problem, minimizing runway spend and maximizing validation velocity." },
      { title: "Multi-Tenant Architecture", desc: "Enterprise-grade tenant data isolation, subdomains or custom domains, and granular role-based permissions (RBAC)." },
      { title: "Stripe Recurring Billing", desc: "Self-serve customer portal, free trial management, tiered subscriptions, seat-based pricing, and automatic tax calculation." },
      { title: "Investor-Ready Code Quality", desc: "Clean TypeScript codebase, thorough documentation, and clean architecture that passes technical due diligence with flying colors." },
    ],
    deliverables: [
      "Product roadmap, technical spec, and sprint planning",
      "Interactive Figma UX/UI design system",
      "Full-stack Next.js web application with multi-tenancy",
      "Stripe payment integration and customer billing portal",
      "Automated CI/CD deployment on AWS / Vercel with monitoring",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Stripe API", "Redis", "Docker", "AWS"],
    faqs: [
      { q: "What is your typical timeline and cost to build a SaaS MVP?", a: "A focused SaaS MVP typically takes between 4 to 8 weeks depending on scope. We provide transparent, milestone-based pricing so founders know exactly what will be delivered without unexpected billable hour creep." },
      { q: "Who owns the code and intellectual property?", a: "You own 100% of all intellectual property, source code, database models, and design assets. We push directly to your private GitHub repository and hand over complete technical documentation." },
      { q: "Can you help maintain and scale the SaaS after launch?", a: "Yes. Many of our founder partners retain us on a flexible monthly sprint agreement to implement customer feedback, build new features, and monitor cloud scaling as their user base grows." },
    ],
  },
  {
    slug: "ai-integrations",
    icon: "🤖",
    name: "AI Integrations",
    startingPrice: "3500",
    priceDisplay: "From $3,500",
    tagline: "Custom AI integrations, LLM workflows, and intelligent automation built for business ROI.",
    desc: "Integrate OpenAI, Claude, and custom vector search into your web and mobile applications. Automate business workflows with practical, hallucination-resistant AI.",
    overview: [
      "We help companies, ecommerce brands, and SaaS providers transform their operational efficiency by integrating state-of-the-art Large Language Models (OpenAI GPT-4, Anthropic Claude) directly into their products, client portals, and internal workflows.",
      "We focus on measurable business ROI, not gimmicks. Using Retrieval-Augmented Generation (RAG) and private vector embeddings, we ground AI outputs strictly in your proprietary documentation and CRM data, ensuring accurate, hallucination-resistant results while safeguarding corporate data privacy."
    ],
    features: [
      { title: "Proprietary Document Search (RAG)", desc: "Empower your team or customers to query internal knowledge bases, PDFs, and data sheets with verified citations." },
      { title: "Custom AI Agents & Workflows", desc: "Automate repetitive, multi-step customer inquiries, lead qualification, and data enrichment tasks without manual human intervention." },
      { title: "Data Privacy & SOC2 Compliance", desc: "Zero-retention model configurations, encrypted data pipelines, and private vector storage ensuring your company IP is never used to train public models." },
      { title: "Cost & Latency Optimization", desc: "Semantic prompt caching, intelligent model routing, and token management to keep operational API costs predictable and low." },
    ],
    deliverables: [
      "AI feasibility analysis and architectural blueprint",
      "Vector database setup (Pinecone, pgvector, Weaviate)",
      "Secure LLM API integration (OpenAI, Claude, Llama)",
      "Interactive chat or copilot UI component",
      "Prompt engineering and latency optimization",
    ],
    tech: ["OpenAI API", "Claude API", "LangChain", "Pinecone", "pgvector", "Python", "Node.js", "TypeScript"],
    faqs: [
      { q: "How do you guarantee that our confidential company data stays private?", a: "We utilize enterprise zero-data-retention APIs from OpenAI and Anthropic where your prompts and files are contractually excluded from model training. Sensitive vector embeddings are stored inside your own encrypted database." },
      { q: "How do you prevent the AI from hallucinating or providing inaccurate answers?", a: "We implement Retrieval-Augmented Generation (RAG) which strictly constrains the model's responses to verified snippets retrieved from your own knowledge base, accompanied by source links and fallback human routing when confidence is low." },
      { q: "What is the ongoing cost of running an AI integration?", a: "LLM providers charge per token (fractions of a cent per request). We optimize token usage via prompt engineering, semantic caching, and smaller specialized models so high-volume workflows cost only a few dollars per month." },
    ],
  },
  {
    slug: "devops-cloud",
    icon: "🔒",
    name: "DevOps & Cloud",
    startingPrice: "2000",
    priceDisplay: "From $2,000",
    tagline: "Reliable AWS cloud architecture, CI/CD automation, and infrastructure management.",
    desc: "Cloud DevOps consulting for startups. AWS & Google Cloud infrastructure, automated Docker CI/CD pipelines, and 99.9% uptime architecture.",
    overview: [
      "We design, configure, and maintain robust cloud infrastructure on AWS and Google Cloud for startups and growing software companies. Eliminate deployment bottlenecks, security vulnerabilities, and mysterious server crashes with automated, repeatable infrastructure-as-code.",
      "From zero-downtime GitHub Actions CI/CD pipelines to container orchestration with Docker and ECS, we build scalable architectures equipped with 24/7 automated monitoring, proactive alerts, and automatic database backups so your engineering team can ship with complete confidence."
    ],
    features: [
      { title: "Automated CI/CD Pipelines", desc: "Automated test suites, preview environments, and zero-downtime production deployments triggered automatically on every pull request." },
      { title: "Scalable AWS & GCP Architecture", desc: "Auto-scaling web tiers, managed PostgreSQL/Redis databases, and CloudFront/Cloudflare global CDN distribution." },
      { title: "24/7 Monitoring & Proactive Alerts", desc: "Real-time Datadog/CloudWatch metrics and instant PagerDuty/Slack alerts that catch errors and traffic spikes before your users notice." },
      { title: "Security Hardening & Backups", desc: "VPC network isolation, IAM least-privilege policies, automated encrypted daily backups, and disaster recovery runbooks." },
    ],
    deliverables: [
      "Complete cloud architecture diagram and specification",
      "Automated GitHub Actions or GitLab CI/CD pipelines",
      "Docker containerization and environment configuration",
      "Monitoring dashboards, logging, and error tracking",
      "Disaster recovery documentation and runbooks",
    ],
    tech: ["AWS", "Google Cloud", "Docker", "GitHub Actions", "Terraform", "PostgreSQL", "Nginx", "Linux"],
    faqs: [
      { q: "Can you migrate our application from Heroku or a basic VPS to AWS without downtime?", a: "Yes. We execute phased zero-downtime migrations: provisioning the new AWS environment, establishing live database replication, performing staging verification, and cleanly switching DNS with zero disruption to active users." },
      { q: "How do you help reduce unnecessary cloud hosting costs?", a: "We conduct an infrastructure audit to eliminate idle compute instances, implement database connection pooling, configure auto-scaling rules that scale down during off-peak hours, and leverage reserved instances or spot instances for up to 40% cost reduction." },
      { q: "Do you offer ongoing cloud maintenance and incident support?", a: "Yes. We offer monthly DevOps retainer plans covering security patch updates, monitoring oversight, backup verification, and priority emergency response." },
    ],
  },
  {
    slug: "seo",
    icon: "📈",
    name: "SEO Services",
    startingPrice: "1500",
    priceDisplay: "From $1,500",
    tagline: "Technical SEO, Core Web Vitals, and search architecture that drive high-intent organic traffic.",
    desc: "Technical SEO agency for Next.js, web apps, and ecommerce. Rank higher in Google search with Core Web Vitals optimization, schema markup, and content strategy.",
    overview: [
      "We help companies, startups, and ecommerce stores capture high-intent organic traffic from Google. As a technical software engineering team, we don't just hand you a PDF audit — we directly diagnose and fix the technical bottlenecks holding your search rankings back.",
      "From Next.js server-side rendering (SSR) optimization and Core Web Vitals remediation to structured schema markup (JSON-LD), internal linking architecture, and targeted low-difficulty keyword roadmaps, we turn your website into a compounding customer acquisition engine."
    ],
    features: [
      { title: "Next.js & Technical SEO Optimization", desc: "Resolve JavaScript rendering, hydration errors, crawling bottlenecks, canonicalization, and XML sitemap synchronization." },
      { title: "Core Web Vitals Engineering", desc: "Diagnose and optimize Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS) for a 95+ Lighthouse score." },
      { title: "Structured Data & Rich Snippets", desc: "Implement rich Organization, Product, FAQPage, BreadcrumbList, and Review schema (JSON-LD) for enhanced search visibility." },
      { title: "Low-Difficulty Keyword Roadmap", desc: "Identify high-conversion, low-competition long-tail search queries in your niche that rank on Google within weeks, not years." },
    ],
    deliverables: [
      "Comprehensive technical SEO code & architecture audit",
      "Direct code-level Core Web Vitals remediation",
      "Custom JSON-LD schema markup integration",
      "XML sitemap and robots.txt configuration",
      "Targeted keyword research and content roadmap",
      "Google Search Console & GA4 tracking setup",
    ],
    tech: ["Google Search Console", "Google Analytics 4", "Lighthouse", "Schema.org", "Next.js SEO", "Ahrefs", "Semrush"],
    faqs: [
      { q: "Why is technical SEO especially critical for modern Next.js and JavaScript websites?", a: "Search engine crawlers can struggle to index client-rendered JavaScript if server-side rendering (SSR) or static generation (SSG) is misconfigured. We ensure your pages deliver pre-rendered HTML, clean metadata, and lightning-fast responses so Google crawls and indexes every URL instantly." },
      { q: "How long does it take to see organic traffic growth?", a: "Fixing technical errors and indexing issues often delivers ranking improvements within 2 to 4 weeks. By targeting low-difficulty, high-intent long-tail keywords, your pages can begin ranking on Google page 1 within 60 to 90 days." },
      { q: "Do you fix the code issues yourselves or just provide recommendations?", a: "Unlike traditional marketing agencies that only give you an audit spreadsheet, our developers directly implement the code fixes, meta tags, schema markup, image optimizations, and speed improvements directly in your repository." },
    ],
  },
];

export const PROCESS = [
  { title: "Discovery & Architecture", desc: "We deep-dive into your goals, user personas, and technical constraints. Define the exact roadmap and scope with no wasted sprints." },
  { title: "Interactive UX/UI Design", desc: "High-fidelity Figma prototypes with modern design aesthetics, brand-aligned visual design, and user-tested conversion flows." },
  { title: "Agile Sprints & Weekly Demos", desc: "Rapid 1-2 week development sprints with daily Slack visibility, transparent GitHub commits, and live weekly Zoom demos in your timezone." },
  { title: "Launch, Scale & 100% Handover", desc: "Production cloud deployment, automated monitoring, full IP source code transfer, documentation, and ongoing post-launch support." },
];

export function getService(slug: string) {
  return SERVICES.find(s => s.slug === slug);
}
