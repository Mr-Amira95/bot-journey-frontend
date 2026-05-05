import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import { ArrowRight, ChevronLeft, Clock, Tag } from "lucide-react";

function PageMeta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    const prev = document.title;
    document.title = title;
    const descTag = document.querySelector('meta[name="description"]');
    const prevDesc = descTag?.getAttribute("content") || "";
    if (descTag) descTag.setAttribute("content", description);
    return () => {
      document.title = prev;
      if (descTag) descTag.setAttribute("content", prevDesc);
    };
  }, [title, description]);
  return null;
}

export default function BlogPage() {
  const { t } = useLanguage();
  const { style } = useStyle();
  const isAurora = style === "aurora";
  const accentColor = isAurora ? "#a855f7" : "#E26B3D";

  const bgGradient = isAurora
    ? "linear-gradient(135deg, #050415 0%, #0a051f 100%)"
    : "linear-gradient(135deg, #0a0e1a 0%, #111827 100%)";

  const articles = t("blog.articles") as unknown as any[];

  return (
    <>
      <PageMeta
        title="Blog — Databricks & Data Engineering Insights | BotJourney"
        description="Expert perspectives on Databricks consulting, data engineering, enterprise AI analytics, and the Databricks Lakehouse from BotJourney's certified partner team."
      />
      <div className="min-h-screen" style={{ background: bgGradient }}>

        {/* Top nav */}
        <div className="sticky top-0 z-40 border-b" style={{ background: "rgba(10,14,26,0.9)", borderColor: "rgba(255,255,255,0.07)", backdropFilter: "blur(20px)" }}>
          <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-sm font-medium transition-colors" style={{ color: "rgba(255,255,255,0.5)" }}>
              <ChevronLeft className="w-4 h-4" />
              BotJourney
            </Link>
            <span className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.7)" }}>Blog</span>
          </div>
        </div>

        {/* Hero */}
        <section className="py-20 md:py-28 text-center relative overflow-hidden" data-testid="blog-hero">
          <div className="absolute inset-0 pointer-events-none">
            <motion.div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[100px] opacity-20"
              style={{ background: accentColor }}
              animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
          </div>
          <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl font-black text-white mb-5"
              style={{ fontFamily: "'Spectral', serif" }}
            >
              {t("blog.title")}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="text-lg" style={{ color: "rgba(255,255,255,0.5)" }}
            >
              {t("blog.subtitle")}
            </motion.p>
          </div>
        </section>

        {/* Articles */}
        <section className="pb-24 md:pb-32" data-testid="blog-articles">
          <div className="container mx-auto px-4 md:px-8 max-w-4xl">
            <div className="space-y-6">
              {Array.isArray(articles) && articles.map((article: any, i: number) => (
                <motion.article
                  key={article.slug}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 + i * 0.12 }}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl p-8 border transition-all duration-300 group"
                  style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.08)" }}
                  data-testid={`blog-card-${article.slug}`}
                >
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border"
                      style={{ background: `${accentColor}15`, borderColor: `${accentColor}30`, color: accentColor }}>
                      <Tag className="w-3 h-3" />
                      {article.category}
                    </span>
                    <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>{article.date}</span>
                    <span className="flex items-center gap-1 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                      <Clock className="w-3 h-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:opacity-90 transition-opacity" style={{ fontFamily: "'Spectral', serif" }}>
                    {article.title}
                  </h2>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {article.summary}
                  </p>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
                    style={{ color: accentColor }}
                  >
                    {t("blog.readMore")}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
