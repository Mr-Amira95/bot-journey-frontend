import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useStyle } from "@/context/StyleContext";
import { ChevronLeft, Clock, Tag, ArrowRight } from "lucide-react";

function PageMeta() {
  useEffect(() => {
    const prev = document.title;
    document.title = "Why Choose a Certified Databricks Partner? | BotJourney Blog";
    const descTag = document.querySelector('meta[name="description"]');
    const prevDesc = descTag?.getAttribute("content") || "";
    if (descTag) descTag.setAttribute("content", "Discover why choosing a certified Databricks partner — over a generic SI or DIY approach — dramatically accelerates enterprise data engineering outcomes. BotJourney explains what to look for.");
    return () => {
      document.title = prev;
      if (descTag) descTag.setAttribute("content", prevDesc);
    };
  }, []);
  return null;
}

export default function WhyDatabricksPartnerPost() {
  const { style } = useStyle();
  const isAurora = style === "aurora";
  const accentColor = isAurora ? "#a855f7" : "#E26B3D";
  const bgGradient = isAurora
    ? "linear-gradient(135deg, #050415 0%, #0a051f 100%)"
    : "linear-gradient(135deg, #0a0e1a 0%, #111827 100%)";

  return (
    <>
      <PageMeta />
      <div className="min-h-screen" style={{ background: bgGradient }}>
        <div className="sticky top-0 z-40 border-b" style={{ background: "rgba(10,14,26,0.9)", borderColor: "rgba(255,255,255,0.07)", backdropFilter: "blur(20px)" }}>
          <div className="container mx-auto px-4 md:px-8 py-4 flex items-center gap-2">
            <Link href="/blog" className="flex items-center gap-2 text-sm font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>
              <ChevronLeft className="w-4 h-4" />
              Blog
            </Link>
          </div>
        </div>

        <article className="py-16 md:py-24" data-testid="blog-post-why-databricks-partner">
          <div className="container mx-auto px-4 md:px-8 max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border"
                  style={{ background: `${accentColor}15`, borderColor: `${accentColor}30`, color: accentColor }}>
                  <Tag className="w-3 h-3" /> Databricks
                </span>
                <span className="flex items-center gap-1 text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                  <Clock className="w-3 h-3" /> 6 min read
                </span>
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>May 2026</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight" style={{ fontFamily: "'Spectral', serif" }}>
                Why Choose a Certified Databricks Partner for Your Enterprise?
              </h1>

              <p className="text-lg leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.55)" }}>
                Implementing Databricks without the right partner is one of the most expensive mistakes an enterprise can make. Databricks is a powerful — and complex — platform. Certification matters. Here's what you need to know.
              </p>

              <div className="prose prose-invert max-w-none space-y-8" style={{ color: "rgba(255,255,255,0.7)" }}>
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Spectral', serif" }}>What Does Databricks Certification Actually Mean?</h2>
                  <p className="leading-relaxed">
                    Databricks certification is not a badge you buy. It's earned through technical validation across the full product suite — Unity Catalog, Delta Lake, Databricks SQL, MLflow, and Databricks Workflows. A certified partner has engineers who have passed Databricks' own exams, completed partner-track training, and demonstrated real-world delivery capability. This means when you engage a certified Databricks partner, you're working with engineers who understand the platform at a depth that general-purpose system integrators simply don't have.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Spectral', serif" }}>The Hidden Cost of Getting This Wrong</h2>
                  <p className="leading-relaxed">
                    Enterprises that attempt Databricks implementation without a certified partner — either in-house or with a non-certified vendor — routinely encounter the same set of problems: misconfigured Unity Catalog policies that create security gaps, inefficient cluster configurations that inflate cloud costs by 40–60%, Delta Lake schemas that don't support future analytical workloads, and MLflow deployments that work in development but fail at production scale. These aren't hypothetical risks. They're patterns we see regularly when organizations come to us to rescue stalled Databricks projects.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Spectral', serif" }}>What to Look for in a Databricks Consulting Firm</h2>
                  <p className="leading-relaxed mb-4">
                    When evaluating Databricks consulting firms, the right questions to ask are:
                  </p>
                  <ul className="space-y-3 list-none">
                    {[
                      "Do your engineers hold current Databricks certifications — not just the partner organization?",
                      "Can you share references from Databricks deployments in our industry vertical?",
                      "What is your methodology for Unity Catalog governance and RBAC design?",
                      "How do you approach Delta Lake schema evolution for long-lived production pipelines?",
                      "What does your ongoing support model look like after go-live?",
                    ].map((q, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold"
                          style={{ background: `${accentColor}25`, color: accentColor }}>
                          {i + 1}
                        </span>
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Spectral', serif" }}>How the Right Partner Accelerates Time-to-Value</h2>
                  <p className="leading-relaxed">
                    The right certified Databricks partner brings pre-built assets that compress implementation timelines dramatically. At BotJourney, our library of pre-built Databricks connectors, Delta Live Table templates, and Unity Catalog policy frameworks means we don't start from scratch on every engagement. Where an uncertified vendor might take 3–6 months to deliver a first production pipeline, our certified team routinely delivers fully operational Databricks environments — with live dashboards and AI analytics — in under 2 weeks. For enterprise organizations in Saudi Arabia and across the MENA region, that speed-to-value translates directly to competitive advantage.
                  </p>
                </section>
              </div>

              <div className="mt-16 p-8 rounded-2xl border" style={{ background: `${accentColor}10`, borderColor: `${accentColor}30` }}>
                <h3 className="text-xl font-bold text-white mb-3">Ready to work with a certified Databricks partner?</h3>
                <p className="text-sm mb-5" style={{ color: "rgba(255,255,255,0.55)" }}>
                  Talk to the BotJourney team about your Databricks implementation goals. No commitment — just a conversation.
                </p>
                <Link href="/databricks" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all"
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
