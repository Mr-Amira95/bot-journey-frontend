export interface HeroContent {
  badge: string;
  headline: string;
  headlineAccent: string;
  subtitle: string;
  cta1Label: string;
  cta1Url: string;
  cta2Label: string;
  cta2Url: string;
  kpi1Value: string; kpi1Label: string;
  kpi2Value: string; kpi2Label: string;
  kpi3Value: string; kpi3Label: string;
}

export interface Step {
  id: string;
  num: string;
  title: string;
  description: string;
}

export interface HowItWorksContent {
  badge: string;
  title: string;
  steps: Step[];
}

export interface UseCase {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export interface WorkflowStep {
  id: string;
  label: string;
  sublabel: string;
}

export interface AgenticAIContent {
  badge: string;
  title: string;
  subtitle: string;
  useCases: UseCase[];
  workflowSteps: WorkflowStep[];
}

export interface Industry {
  id: string;
  name: string;
  tagline: string;
  description: string;
  capabilities: string[];
  color: string;
}

export interface IndustriesContent {
  badge: string;
  title: string;
  subtitle: string;
  items: Industry[];
}

export interface Project {
  id: string;
  industry: string;
  location: string;
  title: string;
  description: string;
  outcomeValue: string;
  outcomeLabel: string;
  features: string[];
  color: string;
  published: boolean;
}

export interface ProjectsContent {
  badge: string;
  title: string;
  subtitle: string;
  items: Project[];
}

export interface WhyFeature {
  id: string;
  title: string;
  statValue: string;
  statSuffix: string;
  statLabel: string;
  bullets: string[];
}

export interface WhyUsContent {
  badge: string;
  title: string;
  subtitle: string;
  features: WhyFeature[];
}

export interface FAQQandA {
  id: string;
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  key: string;
  label: string;
  items: FAQQandA[];
}

export interface FAQContent {
  pageTitle: string;
  pageSubtitle: string;
  searchPlaceholder: string;
  homepageBadge: string;
  homepageTitle: string;
  homepageSubtitle: string;
  homepageItems: FAQQandA[];
  categories: FAQCategory[];
}

export interface CTAContent {
  badge: string;
  title: string;
  subtitle: string;
  button1Label: string;
  button2Label: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  readTime: string;
  excerpt: string;
  publishedAt: string;
  published: boolean;
}

export interface BlogContent {
  title: string;
  subtitle: string;
  posts: BlogPost[];
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  contactEmail: string;
  phone: string;
  address: string;
  linkedIn: string;
  twitter: string;
  calendlyUrl: string;
}

export interface CMSContent {
  hero: HeroContent;
  howItWorks: HowItWorksContent;
  agenticAI: AgenticAIContent;
  industries: IndustriesContent;
  projects: ProjectsContent;
  whyUs: WhyUsContent;
  faq: FAQContent;
  cta: CTAContent;
  blog: BlogContent;
  settings: SiteSettings;
}

export const DEFAULT_CONTENT: CMSContent = {
  hero: {
    badge: "Certified Databricks Partner — MENA",
    headline: "Turn Your Data into",
    headlineAccent: "Decisions",
    subtitle: "BotJourney builds enterprise-grade AI dashboards powered by Databricks. Connect your data, surface insights instantly, and let AI agents handle the analysis — so your teams focus on action.",
    cta1Label: "Book a Free Demo",
    cta1Url: "#contact",
    cta2Label: "View Our Work",
    cta2Url: "/projects",
    kpi1Value: "+23%", kpi1Label: "Revenue",
    kpi2Value: "94.2%", kpi2Label: "Efficiency",
    kpi3Value: "47", kpi3Label: "Data Sources",
  },

  howItWorks: {
    badge: "Simple 4-step process",
    title: "From Raw Data to Real Insights",
    steps: [
      { id: "1", num: "01", title: "Connect", description: "Connect your databases, CRMs, and ERPs in minutes using pre-built connectors for every major platform." },
      { id: "2", num: "02", title: "Transform", description: "Raw data processed at massive scale via Databricks — our certified partner platform for Unity Catalog, Delta Lake, and SQL Warehouses." },
      { id: "3", num: "03", title: "Visualize", description: "Generate beautiful, custom dashboards instantly tailored to your team's exact workflow and needs." },
      { id: "4", num: "04", title: "Ask", description: "Ask questions in plain language and get instant, accurate answers with charts and actionable insight." },
    ],
  },

  agenticAI: {
    badge: "Agentic AI",
    title: "AI Agents That Work For You",
    subtitle: "Beyond dashboards — autonomous agents that monitor, decide, and act on your behalf 24/7.",
    useCases: [
      { id: "ops", title: "Operations Monitor Agent", description: "Watches KPIs 24/7, detects anomalies, and triggers alerts or automated escalations — no human babysitting required.", tags: ["Auto-escalation", "Anomaly detection", "SLA tracking"] },
      { id: "support", title: "Customer Support Copilot", description: "Reads tickets, checks order history, drafts responses, and resolves tier-1 issues autonomously — escalating only what needs a human.", tags: ["Ticket triage", "Auto-resolution", "Sentiment analysis"] },
      { id: "analytics", title: "Analytics Copilot", description: "Ask business questions in plain language. The agent pulls from your data lake, runs queries, and explains findings in context.", tags: ["Natural language queries", "Data lake access", "Insight summaries"] },
      { id: "procurement", title: "Procurement Workflow Agent", description: "Monitors supplier performance, auto-generates purchase orders when inventory drops below threshold, and flags pricing outliers.", tags: ["Auto-PO generation", "Supplier scoring", "Inventory triggers"] },
    ],
    workflowSteps: [
      { id: "w1", label: "Data / Trigger", sublabel: "Event, schedule, or user input" },
      { id: "w2", label: "Agent Reasons", sublabel: "Plans, decides, selects tools" },
      { id: "w3", label: "Agent Acts", sublabel: "Calls APIs, queries data, sends messages" },
      { id: "w4", label: "Result Delivered", sublabel: "Report, action, or alert surfaced" },
    ],
  },

  industries: {
    badge: "Industry Expertise",
    title: "Built for Every Sector",
    subtitle: "Deep domain knowledge across six industries — we speak your language and understand your data challenges.",
    items: [
      { id: "gov", name: "Government & Public Sector", tagline: "Digital transformation that serves citizens", description: "We help ministries and government entities unify data silos, build real-time KPI dashboards, and automate reporting across departments — aligned with Vision 2030 mandates.", capabilities: ["Cross-ministry data unification", "Executive performance dashboards", "Regulatory compliance reporting", "Citizen services analytics"], color: "#E26B3D" },
      { id: "finance", name: "Banking & Financial Services", tagline: "Precision analytics for high-stakes decisions", description: "From real-time P&L tracking to risk surveillance and Basel reporting, we deliver financial intelligence platforms that keep pace with market velocity.", capabilities: ["Regulatory & compliance reporting", "Risk & liquidity dashboards", "Real-time P&L monitoring", "Anti-fraud AI agents"], color: "#4f6ef7" },
      { id: "health", name: "Healthcare", tagline: "Better outcomes through smarter data", description: "We build patient flow systems, procurement analytics, and clinical KPI platforms that reduce operational waste and improve care quality across hospital networks.", capabilities: ["Patient flow optimization", "Bed & resource allocation", "Procurement cost analytics", "Clinical outcomes tracking"], color: "#2d9a6b" },
      { id: "retail", name: "Retail & FMCG", tagline: "Shelf to checkout, fully visible", description: "Multi-location inventory intelligence, demand forecasting, and customer behavior analytics that help retailers stock smarter and sell more.", capabilities: ["Demand forecasting", "Store performance benchmarking", "Customer behavior analytics", "Supply chain visibility"], color: "#e05c97" },
      { id: "energy", name: "Energy & Utilities", tagline: "Operational excellence at industrial scale", description: "IoT-connected plant monitoring, predictive maintenance scheduling, and energy output optimization for O&G, utilities, and renewable energy companies.", capabilities: ["Plant performance monitoring", "Predictive maintenance AI", "Energy output KPIs", "Asset lifecycle analytics"], color: "#f59e0b" },
      { id: "realestate", name: "Real Estate & Development", tagline: "Portfolio intelligence for bold decisions", description: "Market pricing intelligence, sales velocity tracking, and project milestone dashboards built for developers navigating Vision 2030 mega-projects.", capabilities: ["Portfolio performance tracking", "Market pricing intelligence", "Project milestone dashboards", "Sales velocity analytics"], color: "#7c5cbf" },
    ],
  },

  projects: {
    badge: "Client Projects",
    title: "Real Results for Enterprise Clients",
    subtitle: "A selection of Databricks-powered data intelligence platforms we've built for enterprise clients across Saudi Arabia and the MENA region.",
    items: [
      { id: "gov", industry: "Government & Public Sector", location: "Riyadh, Saudi Arabia", title: "National Digital Transformation Platform", description: "Unified data intelligence hub connecting 12+ ministries and government entities, enabling real-time KPI monitoring and cross-department performance reporting.", outcomeValue: "63%", outcomeLabel: "Faster reporting cycles", features: ["Cross-department data unification", "Executive decision dashboards", "Real-time KPI monitoring"], color: "#E26B3D", published: true },
      { id: "bank", industry: "Banking & Financial Services", location: "Riyadh, Saudi Arabia", title: "Enterprise Banking Intelligence Suite", description: "Real-time financial analytics platform for a leading Saudi bank, powering regulatory reporting, risk management, and branch performance benchmarking.", outcomeValue: "3.2×", outcomeLabel: "Faster financial close", features: ["Regulatory compliance reporting", "Real-time P&L tracking", "Risk & liquidity dashboards"], color: "#4472CA", published: true },
      { id: "health", industry: "Healthcare", location: "Riyadh, Saudi Arabia", title: "Hospital Operations Intelligence", description: "End-to-end hospital performance analytics covering patient flow, staff allocation, bed occupancy, and procurement — built for a major healthcare network.", outcomeValue: "28%", outcomeLabel: "Reduction in wait times", features: ["Patient flow optimization", "Staff & resource allocation", "Procurement analytics"], color: "#2d9a6b", published: true },
      { id: "realestate", industry: "Real Estate & Development", location: "Riyadh, Saudi Arabia", title: "Portfolio & Market Intelligence Platform", description: "Comprehensive real estate analytics for a Vision 2030 mega-project developer, tracking sales velocity, market pricing, and project delivery milestones.", outcomeValue: "41%", outcomeLabel: "Faster sales decisions", features: ["Portfolio performance tracking", "Market pricing intelligence", "Project milestone dashboards"], color: "#7c5cbf", published: true },
      { id: "retail", industry: "Retail & FMCG", location: "Riyadh, Saudi Arabia", title: "Retail Performance & Supply Chain Hub", description: "Multi-brand retail analytics covering 200+ store locations across the Kingdom, with real-time inventory, sales, and customer behavior intelligence.", outcomeValue: "19%", outcomeLabel: "Revenue uplift per store", features: ["Store performance benchmarking", "Inventory demand forecasting", "Customer behavior analytics"], color: "#E26B3D", published: true },
      { id: "energy", industry: "Energy & Utilities", location: "Riyadh, Saudi Arabia", title: "Energy Operations Command Center", description: "Real-time plant monitoring and predictive maintenance platform for a leading Saudi utility company, reducing unplanned downtime and optimizing energy output.", outcomeValue: "34%", outcomeLabel: "Reduction in downtime", features: ["Plant performance monitoring", "Predictive maintenance AI", "Energy output optimization"], color: "#f59e0b", published: true },
    ],
  },

  whyUs: {
    badge: "Why Choose Us",
    title: "The BotJourney Advantage",
    subtitle: "We don't just build dashboards — we build data intelligence platforms that change how your organisation operates.",
    features: [
      { id: "fast", title: "Fastest Time to Value", statValue: "3", statSuffix: "×", statLabel: "Faster than traditional implementations", bullets: ["Pre-built Databricks connectors", "Zero-code dashboard templates", "Dedicated onboarding team"] },
      { id: "custom", title: "100% Custom Branded", statValue: "100", statSuffix: "%", statLabel: "Custom branded experience", bullets: ["Pixel-perfect brand matching", "White-label options available", "Mobile-first responsive layouts"] },
      { id: "insights", title: "AI-Powered Insights", statValue: "10", statSuffix: "×", statLabel: "Faster decision-making", bullets: ["Natural language queries", "Automated anomaly detection", "Proactive insight alerts"] },
    ],
  },

  faq: {
    pageTitle: "Frequently Asked Questions",
    pageSubtitle: "Everything you need to know about BotJourney — our services, technology, process, and what it's like to work with us.",
    searchPlaceholder: "Search questions...",
    homepageBadge: "FAQ",
    homepageTitle: "Common Questions",
    homepageSubtitle: "Straightforward answers to the questions we hear most from enterprise clients before they engage with us.",
    homepageItems: [
      { id: "h1", question: "What services does BotJourney offer?", answer: "BotJourney builds custom enterprise data intelligence platforms powered by Databricks. Our services include dashboard development, AI agent deployment, data pipeline engineering, and ongoing platform management." },
      { id: "h2", question: "How long does a typical implementation take?", answer: "Most clients go live within 4–8 weeks. Our pre-built Databricks connectors and zero-code dashboard templates dramatically reduce implementation time compared to traditional BI projects." },
      { id: "h3", question: "Do you support Arabic and RTL interfaces?", answer: "Yes — all platforms we build are fully bilingual (Arabic/English) with proper RTL layout support, ensuring your Saudi and MENA-based teams have a native experience." },
      { id: "h4", question: "What data sources can you connect?", answer: "We connect to virtually any data source: SQL/NoSQL databases, cloud data warehouses (Snowflake, BigQuery, Redshift), CRMs (Salesforce, Dynamics), ERPs (SAP, Oracle), and flat files — all through Databricks Unity Catalog." },
      { id: "h5", question: "Is my data secure?", answer: "Absolutely. All data stays within your Databricks environment — BotJourney never stores or accesses your raw data. We follow enterprise security standards including role-based access control, audit logging, and data encryption at rest and in transit." },
      { id: "h6", question: "How is pricing structured?", answer: "Pricing depends on the scope of your platform — number of data sources, dashboards, and AI agents. We offer fixed-price project engagements and ongoing managed service retainers. Contact us for a tailored quote." },
      { id: "h7", question: "What kind of support do you offer post-launch?", answer: "We offer tiered support packages including SLA-backed response times, dedicated account management, monthly platform health reviews, and proactive monitoring of your Databricks environment." },
    ],
    categories: [
      {
        id: "cat-general", key: "general", label: "General",
        items: [
          { id: "g1", question: "What is BotJourney?", answer: "BotJourney is a data intelligence and AI consultancy based in Saudi Arabia. We help enterprises in the Middle East turn their raw data into competitive advantage — through Databricks-powered analytics platforms, Agentic AI solutions, and industry-specific consulting. We're not a generic tech vendor; we're a specialist partner who understands your business context." },
          { id: "g2", question: "Who is BotJourney for?", answer: "We work with mid-to-large enterprises across government, banking, healthcare, retail, energy, and real estate sectors. Our clients are typically organizations that have data but struggle to extract meaningful, fast insights from it — or those looking to automate complex business processes using AI." },
          { id: "g3", question: "Where is BotJourney based?", answer: "We are headquartered in Riyadh, Saudi Arabia, and serve clients across the GCC and broader MENA region. All our delivery, support, and consultation happens in-region, with teams who understand the local business environment." },
          { id: "g4", question: "Is BotJourney a product or a services company?", answer: "We are a services and solutions company. We don't sell generic software licenses. Instead, we design, build, and deploy fully tailored data intelligence platforms and AI solutions — then hand them over to you as a fully operational system. We also offer ongoing managed support if you'd like us to continue running and evolving the platform." },
          { id: "g5", question: "What makes BotJourney different from other tech consultancies?", answer: "Three things set us apart: First, we combine deep domain expertise in specific industries with technical excellence — we understand your sector's data challenges before we write a single line of code. Second, we are a certified Databricks partner, which means enterprise-grade data infrastructure is our core. Third, we move fast — most clients have a working MVP within two weeks of kickoff." },
          { id: "g6", question: "Can you show me examples of past work?", answer: "Yes. Visit our Projects page to see case studies from clients in government, banking, healthcare, retail, and real estate — each with real outcomes and delivered capabilities. All client identities are protected, but the context and results are real." },
        ],
      },
      {
        id: "cat-services", key: "services", label: "Services & Process",
        items: [
          { id: "s1", question: "What services do you offer?", answer: "We offer four core service lines: Databricks-powered data intelligence platforms (dashboards, pipelines, analytics), Agentic AI solutions (autonomous agents that monitor, decide, and act), Industry Consulting (sector-specific strategy and data architecture advisory), and Managed Support (ongoing platform operations and evolution post-delivery)." },
          { id: "s2", question: "How does an engagement typically start?", answer: "It starts with a focused discovery call — usually 60–90 minutes — where we understand your current data landscape, business goals, and the outcomes that matter most. From there we produce a scoped proposal within 48 hours. No lengthy RFP processes unless required by your procurement rules." },
          { id: "s3", question: "How long does a typical project take?", answer: "For a standard data intelligence platform with dashboards and AI assistant, we typically deliver a working MVP in 2 weeks and a full production system in 6–10 weeks. Agentic AI implementations vary by complexity, but we always agree on milestones and timelines upfront. We do not drag out engagements." },
          { id: "s4", question: "Do you handle full-stack delivery or just consulting?", answer: "Full-stack delivery. We handle everything from data architecture and pipeline engineering to front-end dashboard design and AI integration. If you prefer to have your internal team own certain layers, we can scope accordingly — but we are fully capable of end-to-end delivery." },
          { id: "s5", question: "Can you integrate with our existing systems?", answer: "Absolutely. We routinely integrate with ERP systems (SAP, Oracle), CRM platforms, government data registries, cloud data warehouses, and custom databases. Databricks is specifically designed for this kind of multi-source integration, which is one reason we chose it as our core platform." },
          { id: "s6", question: "Can we start small and scale up?", answer: "Yes, and we actually recommend it. Many clients begin with a focused pilot — one department, one data domain, one use case. Once value is demonstrated, we expand. This approach reduces risk, builds internal confidence, and creates a proven foundation before wider rollout." },
        ],
      },
      {
        id: "cat-ai", key: "agenticAI", label: "Agentic AI & Technology",
        items: [
          { id: "a1", question: "What is Agentic AI and how is it different from a chatbot?", answer: "A chatbot responds to questions. An AI agent takes action. Agentic AI systems can autonomously monitor live data, reason about anomalies, trigger workflows, send alerts, escalate issues, and complete multi-step tasks — all without human prompting. Think of it as an always-on analyst and operator working in parallel with your team." },
          { id: "a2", question: "What AI technologies do you work with?", answer: "We work with large language models (including GPT-4, Claude, and open-source alternatives), Databricks AI and MLflow for model management, and custom orchestration frameworks for building reliable multi-agent workflows. We select the right tools for your requirements — we're not locked into a single vendor's AI stack." },
          { id: "a3", question: "How do you ensure the AI is accurate and reliable?", answer: "We apply retrieval-augmented generation (RAG) to ground AI responses in your actual business data, implement confidence thresholds and fallback escalation paths, and monitor model performance continuously. Every Agentic AI deployment includes a human-in-the-loop override mechanism so your team stays in control." },
          { id: "a4", question: "Can your AI agents work with our existing data?", answer: "Yes. Our agents are designed to connect to your data sources — whether that's a Databricks lakehouse, a SQL database, an ERP system, or a mix of all three. The agent's knowledge and decision-making is grounded in your real, live business data — not generic training data." },
          { id: "a5", question: "Do you build custom AI models or use pre-built ones?", answer: "Both, depending on the use case. For most enterprise applications, fine-tuned or RAG-augmented versions of leading foundation models deliver the best cost-to-performance ratio. For highly specialized domains (e.g., Arabic regulatory document analysis), we evaluate whether custom fine-tuning provides a meaningful advantage and scope accordingly." },
        ],
      },
      {
        id: "cat-industry", key: "industry", label: "Industry Consulting",
        items: [
          { id: "i1", question: "Which industries do you specialize in?", answer: "We have deep delivery experience in six sectors: Government & Public Sector, Banking & Financial Services, Healthcare, Retail & FMCG, Energy & Utilities, and Real Estate & Development. Each of these sectors has distinct data structures, regulatory requirements, and business KPIs — and we've built solutions tailored to each." },
          { id: "i2", question: "Do you have experience working with government entities?", answer: "Yes, and it's one of our strongest verticals. We've delivered national digital transformation platforms, cross-ministry data unification systems, and executive decision-support dashboards for public sector clients in Saudi Arabia. We understand government procurement, data sovereignty requirements, and the Vision 2030 reporting landscape." },
          { id: "i3", question: "Can you work within regulated industries like banking and healthcare?", answer: "Yes. We design all our solutions with regulatory compliance in mind — SAMA guidelines for banking, MOH data standards for healthcare, and ZATCA requirements where applicable. Databricks' Unity Catalog provides the fine-grained access control and data governance that regulated sectors require." },
          { id: "i4", question: "How do you tailor solutions to a specific industry?", answer: "We start every engagement with a domain assessment — reviewing your sector's KPIs, data sources, reporting obligations, and decision workflows. This shapes the entire design: the data models, the AI prompts, the dashboard structures, and the workflow automations. Nothing is generic." },
          { id: "i5", question: "Do you offer pre-built industry templates?", answer: "We have accelerators and reference architectures for each of our six focus industries — which significantly reduces delivery time. But we always customize these to your specific business context, data infrastructure, and organizational requirements. Accelerators cut time; customization ensures fit." },
        ],
      },
      {
        id: "cat-pricing", key: "pricing", label: "Pricing & Engagement",
        items: [
          { id: "p1", question: "How do you price your services?", answer: "We use a project-based pricing model for implementations — with a clearly defined scope, timeline, and fixed fee agreed upfront. For ongoing managed support and AI monitoring, we offer monthly retainer options. We provide detailed proposals with no hidden costs before any engagement begins." },
          { id: "p2", question: "Do you offer fixed-price projects?", answer: "Yes. For clearly scoped engagements, we work on a fixed-price basis so you have full budget certainty. For more exploratory or complex multi-phase programs, we may recommend a time-and-materials structure for the discovery phase, transitioning to fixed-price for delivery." },
          { id: "p3", question: "Can we get a proof of concept before committing to a full project?", answer: "Yes. We offer structured pilot engagements — typically scoped to 2–4 weeks — that deliver a working prototype against a real use case. This lets you validate the approach, demonstrate internal value, and build confidence before committing to full-scale delivery." },
          { id: "p4", question: "Is there a minimum engagement size?", answer: "We typically work best with organizations ready to invest meaningfully in a data or AI initiative. We're not the right fit for very small one-off tasks. If you're unsure whether your requirement is a good fit, just reach out — we'll tell you honestly." },
          { id: "p5", question: "Do you work with government procurement processes?", answer: "Yes. We are familiar with and have successfully navigated government procurement frameworks in Saudi Arabia, including Etimad, RFP-based tendering, and direct contracting for technology services. We can support your procurement team with the required documentation and technical specifications." },
        ],
      },
      {
        id: "cat-support", key: "support", label: "Support & Maintenance",
        items: [
          { id: "su1", question: "What does post-delivery support look like?", answer: "After delivery we offer a structured handover period where your team is fully onboarded to the platform. Beyond that, we offer managed support retainers — covering platform monitoring, model updates, feature enhancements, and SLA-backed issue resolution. You choose the level of ongoing engagement that fits your needs." },
          { id: "su2", question: "Do you offer SLAs?", answer: "Yes. For clients on managed support retainers, we provide documented SLAs covering response times, resolution targets, and uptime commitments. SLA tiers are agreed as part of the support contract and tailored to your operational requirements." },
          { id: "su3", question: "Can we transition to managing the platform internally?", answer: "Absolutely — and we design for it from day one. We document everything, build with standard tooling, and provide comprehensive training to your internal team. Many clients run the platform independently after the initial handover; others prefer to keep us on retainer. Both are valid and planned for." },
          { id: "su4", question: "Do you provide training for our team?", answer: "Yes. Every delivery includes structured knowledge transfer sessions covering how to use the platform, how to interpret the AI outputs, and how to make basic configuration changes. For clients who want deeper capability building, we offer Databricks-specific training programs for both business users and technical teams." },
        ],
      },
    ],
  },

  cta: {
    badge: "Transform your data intelligence today",
    title: "Ready to Transform Your Data?",
    subtitle: "Join forward-thinking enterprises already transforming their operations with BotJourney.",
    button1Label: "Book a Free Demo",
    button2Label: "View Case Studies",
  },

  blog: {
    title: "Data Intelligence Insights",
    subtitle: "Expert perspectives on Databricks, enterprise AI, and data engineering from the BotJourney team.",
    posts: [
      { id: "b1", title: "Why Every MENA Enterprise Needs a Certified Databricks Partner", slug: "why-databricks-partner", category: "Databricks", readTime: "6 min read", excerpt: "Databricks is reshaping enterprise data in the MENA region. Here's why a certified partner makes all the difference for implementation speed and ROI.", publishedAt: "2024-12-10", published: true },
      { id: "b2", title: "Databricks vs. Traditional Data Warehouses: What Saudi Enterprises Need to Know", slug: "databricks-vs-data-warehouses", category: "Data Engineering", readTime: "8 min read", excerpt: "A practical comparison of the Databricks Lakehouse versus legacy data warehouses — covering cost, scalability, AI readiness, and time-to-insight.", publishedAt: "2025-01-15", published: true },
      { id: "b3", title: "Building Scalable Data Pipelines with Databricks in Saudi Arabia", slug: "scalable-data-pipelines-databricks", category: "Engineering", readTime: "10 min read", excerpt: "A deep dive into building production-grade Databricks pipelines tailored to the data challenges of Saudi Arabia's largest enterprises.", publishedAt: "2025-02-20", published: true },
    ],
  },

  settings: {
    siteName: "BotJourney",
    tagline: "Enterprise AI Data Intelligence — Powered by Databricks",
    contactEmail: "hello@botjourney.ai",
    phone: "+966 xx xxx xxxx",
    address: "Riyadh, Saudi Arabia",
    linkedIn: "https://linkedin.com/company/botjourney",
    twitter: "https://twitter.com/botjourney",
    calendlyUrl: "https://calendly.com/botjourney",
  },
};

const STORAGE_KEY = "bj_cms_content";

export const contentStore = {
  get<K extends keyof CMSContent>(section: K): CMSContent[K] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_CONTENT[section];
      const stored = JSON.parse(raw) as Partial<CMSContent>;
      return (stored[section] ?? DEFAULT_CONTENT[section]) as CMSContent[K];
    } catch {
      return DEFAULT_CONTENT[section];
    }
  },

  save<K extends keyof CMSContent>(section: K, data: CMSContent[K]): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const existing: Partial<CMSContent> = raw ? (JSON.parse(raw) as Partial<CMSContent>) : {};
      existing[section] = data;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }
  },

  reset<K extends keyof CMSContent>(section: K): CMSContent[K] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const existing: Partial<CMSContent> = raw ? (JSON.parse(raw) as Partial<CMSContent>) : {};
      delete existing[section];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // ignore
    }
    return DEFAULT_CONTENT[section];
  },
};

export function generateId(): string {
  return Math.random().toString(36).slice(2, 9);
}
