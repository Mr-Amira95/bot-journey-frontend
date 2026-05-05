import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useStyle } from "@/context/StyleContext";
import { ChevronLeft, Clock, Tag, ArrowRight } from "lucide-react";

function PageMeta() {
  useEffect(() => {
    const prev = document.title;
    document.title = "Building Scalable Data Pipelines with Databricks | BotJourney Blog";
    const descTag = document.querySelector('meta[name="description"]');
    const prevDesc = descTag?.getAttribute("content") || "";
    if (descTag) descTag.setAttribute("content", "A practical guide to building production-grade, scalable data pipelines with Databricks — covering Delta Lake ingestion, Databricks Workflows, and the architecture decisions our certified engineers make on every engagement.");
    return () => {
      document.title = prev;
      if (descTag) descTag.setAttribute("content", prevDesc);
    };
  }, []);
  return null;
}

export default function ScalableDataPipelinesPost() {
  const { style } = useStyle();
  const isAurora = style === "aurora";
  const accentColor = isAurora ? "#a855f7" : "#E26B3D";
  const bgGradient = isAurora
    ? "linear-gradient(135deg, #050415 0%, #0a051f 100%)"
    : "linear-gradient(135deg, #0a0e1a 0%, #111827 100%)";

  const stages = [
    {
      num: "01",
      title: "Ingestion Layer: Auto Loader + Delta Lake",
      content: "The foundation of any scalable Databricks pipeline is the ingestion layer. We use Databricks Auto Loader — which leverages Structured Streaming to incrementally and efficiently process new data files as they arrive in cloud storage. All incoming data lands in Delta Lake tables in the 'Bronze' layer, preserving raw source data with ACID guarantees and enabling time-travel for auditability. Auto Loader's schema evolution capabilities are critical for enterprise source systems like SAP and Salesforce where schemas change without warning."
    },
    {
      num: "02",
      title: "Transformation Layer: Delta Live Tables",
      content: "Delta Live Tables (DLT) is Databricks' declarative pipeline framework and one of the most underutilized capabilities in enterprise implementations. Rather than manually managing Spark job dependencies, DLT lets engineers define the desired state of each table — including data quality expectations — and Databricks manages orchestration, error handling, and lineage automatically. Our Silver layer transformations use DLT to clean, join, and normalize Bronze data, with explicit quality constraints that fail noisily rather than silently corrupting downstream analytics."
    },
    {
      num: "03",
      title: "Serving Layer: Databricks SQL Warehouses",
      content: "The Gold layer serves business-ready, aggregated tables optimized for query performance. We configure Databricks SQL Warehouses with appropriate cluster sizing, result caching, and Photon acceleration for the query patterns of each workload. Unity Catalog governs access control at the table and column level, ensuring that finance dashboards can't expose HR data and that PII fields are masked for non-privileged roles. This is connected directly to BotJourney's custom dashboard layer, delivering sub-second query response times to end-user interfaces."
    },
    {
      num: "04",
      title: "Orchestration: Databricks Workflows",
      content: "Production pipelines need reliable scheduling, dependency management, and failure handling. Databricks Workflows provides native job orchestration with task-level retries, conditional branching, and repair-run capability for failed tasks. We configure multi-task workflows with clear separation between ingestion, transformation, and serving jobs, with alerting integrated to enterprise notification channels. For real-time workloads, Structured Streaming jobs run continuously with checkpoint-based fault tolerance."
    },
  ];

  return (
    <>
      <PageMeta />
      <div className="min-h-screen" style={{ background: bgGradient }}>
        <div className="sticky top-0 z-40 border-b" style={{ background: "rgba(10,14,26,0.9)", borderColor: "rgba(255,255,255,0.07)", backdropFilter: "blur(20px)" }}>
          <div className="container mx-auto px-4 md:px-8 py-4">
            <Link href="/blog" className="flex items-center gap-2 text-sm font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>
              <ChevronLeft className="w-4 h-4" /> Blog
            </Link>
          </div>
        </div>

        <article className="py-16 md:py-24" data-testid="blog-post-scalable-pipelines">
          <div className="container mx-auto px-4 md:px-8 max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border"
                  style={{ background: `${accentColor}15`, borderColor: `${accentColor}30`, color: accentColor }}>
                  <Tag className="w-3 h-3" /> Data Engineering
                </span>
                <span className="flex items-center gap-1 text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                  <Clock className="w-3 h-3" /> 10 min read
                </span>
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>April 2026</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight" style={{ fontFamily: "'Spectral', serif" }}>
                Building Scalable Data Pipelines with Databricks: A Practical Guide
              </h1>

              <p className="text-lg leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.55)" }}>
                From Delta Lake ingestion to production-grade Databricks Workflows, this guide covers the architecture decisions, tooling choices, and best practices our certified engineers apply on every enterprise Databricks engagement.
              </p>

              <div className="space-y-10" style={{ color: "rgba(255,255,255,0.7)" }}>

                <section>
                  <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Spectral', serif" }}>The Medallion Architecture: Why We Always Start Here</h2>
                  <p className="leading-relaxed">
                    The Medallion Architecture — Bronze, Silver, Gold — is the industry-standard pattern for organizing Databricks data pipelines, and for good reason. It enforces a clean separation between raw data, curated data, and business-ready data, which dramatically simplifies debugging, re-processing, and auditability. Every enterprise Databricks implementation we deliver starts with Medallion as the organizational principle, then we make tooling decisions within that framework based on the client's specific latency requirements, source system characteristics, and team capabilities.
                  </p>
                </section>

                {stages.map((stage, i) => (
                  <section key={stage.num}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl font-black" style={{ color: `${accentColor}60`, fontFamily: "'DM Mono', monospace" }}>{stage.num}</span>
                      <h2 className="text-xl font-bold text-white" style={{ fontFamily: "'Spectral', serif" }}>{stage.title}</h2>
                    </div>
                    <p className="leading-relaxed">{stage.content}</p>
                  </section>
                ))}

                <section>
                  <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Spectral', serif" }}>Observability: The Layer Most Teams Skip</h2>
                  <p className="leading-relaxed">
                    Pipeline observability is the most frequently under-invested area in Databricks implementations, and it's what separates a demo from a production system. We instrument every pipeline with structured logging to Delta tables, expose pipeline metrics through Databricks SQL to custom monitoring dashboards, and configure data quality alerting that pages on-call engineers when quality expectations breach defined thresholds. For clients in financial services and government — where data accuracy is a compliance requirement, not just a nice-to-have — this layer is non-negotiable.
                  </p>
                </section>

              </div>

              <div className="mt-16 p-8 rounded-2xl border" style={{ background: `${accentColor}10`, borderColor: `${accentColor}30` }}>
                <h3 className="text-xl font-bold text-white mb-3">Need a production-grade Databricks pipeline?</h3>
                <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.55)" }}>
                  BotJourney's certified Databricks engineers have built enterprise data pipelines across finance, logistics, and government. Let's talk about yours.
                </p>
                <Link href="/databricks" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm"
                  style={{ background: accentColor }}>
                  Talk to a Databricks Expert <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

            </motion.div>
          </div>
        </article>
      </div>
    </>
  );
}
