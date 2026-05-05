import { useEffect } from "react";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "BotJourney",
  url: "https://www.botjourney.ai",
  logo: "https://www.botjourney.ai/logo.png",
  description: "Certified Databricks partner delivering enterprise data engineering, AI analytics, and custom dashboard solutions across the Middle East and globally.",
  foundingLocation: {
    "@type": "Place",
    name: "Saudi Arabia",
  },
  areaServed: ["Middle East", "Saudi Arabia", "UAE", "Qatar", "Kuwait", "Bahrain", "Oman", "Global"],
  sameAs: [],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "hello@botjourney.ai",
    availableLanguage: ["English", "Arabic"],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Databricks Consulting & Implementation Services",
  provider: {
    "@type": "Organization",
    name: "BotJourney",
    url: "https://www.botjourney.ai",
  },
  serviceType: "Data Engineering & Analytics Consulting",
  description: "BotJourney provides certified Databricks partner consulting, implementation, and managed services — including Delta Lake, Unity Catalog, MLflow, and Databricks SQL deployments for enterprise clients.",
  areaServed: ["Middle East", "Saudi Arabia", "UAE", "Global"],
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
        text: "BotJourney serves enterprise clients across finance, logistics and supply chain, government, healthcare, and telecommunications, with a strong presence in Saudi Arabia, the UAE, and wider MENA region.",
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
  ],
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

export function SchemaMarkup() {
  return (
    <>
      <InjectSchema schema={organizationSchema} />
      <InjectSchema schema={serviceSchema} />
      <InjectSchema schema={faqSchema} />
    </>
  );
}
