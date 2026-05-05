import { useEffect } from "react";
import { useLocation } from "wouter";

const SITE_URL = "https://www.botjourney.ai";

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "BotJourney",
  url: SITE_URL,
  description: "Certified Databricks partner delivering enterprise data engineering, AI analytics, and custom dashboard solutions across the Middle East and globally.",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/blog?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: "BotJourney",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/opengraph.jpg`,
    width: 1200,
    height: 630,
  },
  image: `${SITE_URL}/opengraph.jpg`,
  description: "Certified Databricks partner delivering enterprise data engineering, AI analytics, and custom dashboard solutions across the Middle East and globally.",
  foundingLocation: {
    "@type": "Place",
    name: "Riyadh, Saudi Arabia",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Riyadh",
    addressCountry: "SA",
  },
  areaServed: [
    { "@type": "Country", name: "Saudi Arabia" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Qatar" },
    { "@type": "Country", name: "Kuwait" },
    { "@type": "Country", name: "Bahrain" },
    { "@type": "Country", name: "Oman" },
    { "@type": "AdministrativeArea", name: "Middle East" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "hello@botjourney.ai",
    availableLanguage: ["English", "Arabic"],
  },
  sameAs: [],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Databricks Consulting & Implementation Services",
  provider: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "BotJourney",
    url: SITE_URL,
  },
  serviceType: "Data Engineering & Analytics Consulting",
  description: "BotJourney provides certified Databricks partner consulting, implementation, and managed services — including Delta Lake, Unity Catalog, MLflow, and Databricks SQL deployments for enterprise clients.",
  areaServed: ["Middle East", "Saudi Arabia", "UAE", "Global"],
  url: `${SITE_URL}/databricks`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Databricks Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Databricks Implementation",
          description: "End-to-end Databricks platform implementation, from data ingestion to live dashboards, in under 2 weeks.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Data Engineering on Databricks",
          description: "Build scalable, production-grade data pipelines using Delta Lake, Databricks SQL, and Unity Catalog.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI & Machine Learning with Databricks",
          description: "MLflow-powered model lifecycle management and conversational AI analytics for enterprise teams.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Enterprise Data Dashboards",
          description: "Fully custom, branded data intelligence dashboards powered by Databricks SQL for enterprise clients.",
        },
      },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does it mean to be a certified Databricks partner?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A certified Databricks partner has passed technical validation by Databricks, holds certified engineers on staff, and is authorized to deliver implementation and consulting services on the Databricks Data Intelligence Platform. BotJourney is a certified Databricks Select Partner serving the Middle East and global enterprise clients.",
      },
    },
    {
      "@type": "Question",
      name: "How quickly can BotJourney implement a Databricks data solution?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "BotJourney's pre-built Databricks connectors and zero-code dashboard templates enable most enterprise deployments to go live in under 2 weeks — from initial data connection to fully operational live dashboards.",
      },
    },
    {
      "@type": "Question",
      name: "What industries does BotJourney serve with Databricks solutions?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "BotJourney serves enterprise clients across Government, Banking & Financial Services, Healthcare, Real Estate, Retail & FMCG, and Energy & Utilities, with a strong presence in Saudi Arabia and across the MENA region.",
      },
    },
    {
      "@type": "Question",
      name: "What Databricks services does BotJourney offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "BotJourney offers end-to-end Databricks services including platform implementation, data engineering with Delta Lake, Unity Catalog governance setup, Databricks SQL warehouse configuration, MLflow-based AI/ML pipelines, and ongoing managed services.",
      },
    },
    {
      "@type": "Question",
      name: "Does BotJourney support Arabic language and RTL interfaces?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. BotJourney's platform is fully bilingual with complete Arabic (RTL) support, making it the ideal Databricks partner for organizations in Saudi Arabia and across the Arab world.",
      },
    },
    {
      "@type": "Question",
      name: "Where is BotJourney based?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "BotJourney is headquartered in Riyadh, Saudi Arabia, and serves enterprise clients throughout the Middle East and globally.",
      },
    },
  ],
};

const blogArticleSchemas: Record<string, object> = {
  "/blog/why-databricks-partner": {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Why Choose a Certified Databricks Partner for Your Enterprise?",
    description: "Discover why choosing a certified Databricks partner — over a generic SI or DIY approach — dramatically accelerates enterprise data engineering outcomes.",
    author: { "@type": "Organization", name: "BotJourney", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "BotJourney",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/opengraph.jpg` },
    },
    datePublished: "2026-05-01",
    dateModified: "2026-05-05",
    url: `${SITE_URL}/blog/why-databricks-partner`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/why-databricks-partner` },
    articleSection: "Databricks",
    keywords: ["Databricks partner", "Databricks certification", "data engineering consulting", "enterprise analytics"],
  },
  "/blog/databricks-vs-data-warehouses": {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Databricks vs Traditional Data Warehouses: What Enterprise Leaders Need to Know",
    description: "An honest, enterprise-focused comparison of Databricks Lakehouse against Snowflake, Redshift, BigQuery, and legacy on-prem data warehouses.",
    author: { "@type": "Organization", name: "BotJourney", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "BotJourney",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/opengraph.jpg` },
    },
    datePublished: "2026-04-15",
    dateModified: "2026-05-05",
    url: `${SITE_URL}/blog/databricks-vs-data-warehouses`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/databricks-vs-data-warehouses` },
    articleSection: "Data Strategy",
    keywords: ["Databricks", "data warehouse", "Snowflake", "Redshift", "Lakehouse", "data strategy"],
  },
  "/blog/scalable-data-pipelines-databricks": {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Building Scalable Data Pipelines with Databricks: A Practical Guide",
    description: "A practical guide to building production-grade, scalable data pipelines with Databricks — covering Delta Lake ingestion, Databricks Workflows, and the Medallion Architecture.",
    author: { "@type": "Organization", name: "BotJourney", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "BotJourney",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/opengraph.jpg` },
    },
    datePublished: "2026-04-01",
    dateModified: "2026-05-05",
    url: `${SITE_URL}/blog/scalable-data-pipelines-databricks`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/scalable-data-pipelines-databricks` },
    articleSection: "Data Engineering",
    keywords: ["Databricks pipelines", "Delta Lake", "Medallion Architecture", "data engineering", "Databricks Workflows"],
  },
};

const breadcrumbSchemas: Record<string, object> = {
  "/projects": {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
    ],
  },
  "/contact": {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Contact Us", item: `${SITE_URL}/contact` },
    ],
  },
  "/databricks": {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Databricks Partner", item: `${SITE_URL}/databricks` },
    ],
  },
  "/blog": {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
    ],
  },
  "/blog/why-databricks-partner": {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: "Why Choose a Certified Databricks Partner?", item: `${SITE_URL}/blog/why-databricks-partner` },
    ],
  },
  "/blog/databricks-vs-data-warehouses": {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: "Databricks vs Traditional Data Warehouses", item: `${SITE_URL}/blog/databricks-vs-data-warehouses` },
    ],
  },
  "/blog/scalable-data-pipelines-databricks": {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: "Building Scalable Data Pipelines with Databricks", item: `${SITE_URL}/blog/scalable-data-pipelines-databricks` },
    ],
  },
};

function InjectSchema({ schema }: { schema: object }) {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);
  return null;
}

function PageSpecificSchemas({ path }: { path: string }) {
  const articleSchema = blogArticleSchemas[path];
  const breadcrumb = breadcrumbSchemas[path];

  return (
    <>
      {breadcrumb && <InjectSchema schema={breadcrumb} />}
      {articleSchema && <InjectSchema schema={articleSchema} />}
    </>
  );
}

export function SchemaMarkup() {
  const [location] = useLocation();

  return (
    <>
      <InjectSchema schema={websiteSchema} />
      <InjectSchema schema={organizationSchema} />
      <InjectSchema schema={serviceSchema} />
      <InjectSchema schema={faqSchema} />
      <PageSpecificSchemas path={location} />
    </>
  );
}
