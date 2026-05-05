import { useRef, useState } from "react";
import { PageSEO } from "@/components/PageSEO";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { useStyle } from "@/context/StyleContext";
import { useLanguage } from "@/context/LanguageContext";
import { Mail, Building2, User, MessageSquare, ChevronLeft, CheckCircle2, Phone, MapPin, Clock } from "lucide-react";
import { useSubmitContact } from "@workspace/api-client-react";

export default function ContactPage() {
  const { style } = useStyle();
  const { language, t } = useLanguage();
  const isAurora = style === "aurora";
  const isRTL = language === "ar";
  const accentColor = isAurora ? "#a855f7" : "#E26B3D";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  const { mutate: submitContact, isPending } = useSubmitContact({
    onSuccess: () => setSubmitted(true),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContact({ body: { name, email, company, message } });
  };

  const inputClass = "w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all";

  const infoItems = [
    { icon: Mail, label: t("contact.info.email"), value: "hello@botjourney.ai" },
    { icon: Phone, label: t("contact.info.phone"), value: t("contact.info.phoneValue") },
    { icon: MapPin, label: t("contact.info.office"), value: t("contact.info.officeValue") },
    { icon: Clock, label: t("contact.info.responseTime"), value: t("contact.info.responseValue") },
  ];

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <PageSEO
        title="Contact Us — BotJourney | Talk to a Databricks Expert"
        description="Get in touch with BotJourney's team of certified Databricks experts. Request a consultation for enterprise data intelligence solutions in Saudi Arabia and MENA."
        canonical="/contact"
      />

      <main className="pt-28 pb-24">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="mb-4">
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ChevronLeft className="w-4 h-4" />
              {t("nav.backToHome")}
            </Link>
          </div>

          <motion.div
            ref={heroRef}
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-14 max-w-xl"
          >
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full text-sm font-medium border"
              style={{ background: `${accentColor}10`, borderColor: `${accentColor}25`, color: accentColor }}>
              <Mail className="w-3.5 h-3.5" />
              {t("contact.badge")}
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-foreground mb-4" style={{ fontFamily: "'Spectral', serif" }}>
              {t("contact.heading")}<br />
              <span style={{ color: accentColor }}>{t("contact.headingHighlight")}</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("contact.subheading")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-3"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-border p-12 text-center"
                  style={{ background: `${accentColor}06` }}
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{ background: `${accentColor}15` }}>
                    <CheckCircle2 className="w-8 h-8" style={{ color: accentColor }} />
                  </div>
                  <h2 className="text-2xl font-black text-foreground mb-3" style={{ fontFamily: "'Spectral', serif" }}>
                    {t("contact.success.title")}
                  </h2>
                  <p className="text-muted-foreground mb-6 text-sm leading-relaxed max-w-sm mx-auto">
                    {t("contact.success.desc")}
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setName(""); setEmail(""); setCompany(""); setMessage(""); }}
                    className="text-sm font-semibold transition-colors"
                    style={{ color: accentColor }}
                  >
                    {t("contact.success.again")}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-2xl border border-border p-8 space-y-5 bg-card">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-muted-foreground" /> {t("contact.form.name")}
                      </label>
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t("contact.form.namePlaceholder") as string}
                        className={inputClass}
                        style={{ borderColor: name ? `${accentColor}40` : undefined }}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-muted-foreground" /> {t("contact.form.email")}
                      </label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t("contact.form.emailPlaceholder") as string}
                        className={inputClass}
                        style={{ borderColor: email ? `${accentColor}40` : undefined }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-muted-foreground" /> {t("contact.form.company")}
                    </label>
                    <input
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t("contact.form.companyPlaceholder") as string}
                      className={inputClass}
                      style={{ borderColor: company ? `${accentColor}40` : undefined }}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-muted-foreground" /> {t("contact.form.message")}
                    </label>
                    <textarea
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t("contact.form.messagePlaceholder") as string}
                      rows={5}
                      className={inputClass + " resize-none"}
                      style={{ borderColor: message ? `${accentColor}40` : undefined }}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isPending}
                    whileHover={!isPending ? { scale: 1.02 } : {}}
                    whileTap={!isPending ? { scale: 0.98 } : {}}
                    className="w-full py-3.5 rounded-xl text-white font-semibold text-sm transition-opacity disabled:opacity-70"
                    style={{ background: accentColor }}
                  >
                    {isPending ? t("contact.form.sending") : t("contact.form.submit")}
                  </motion.button>

                  <p className="text-xs text-muted-foreground text-center">
                    {t("contact.form.responseNote")}
                  </p>
                </form>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-2 space-y-6"
            >
              {infoItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={heroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${accentColor}12`, border: `1px solid ${accentColor}25` }}>
                    <item.icon className="w-[18px] h-[18px]" style={{ color: accentColor }} />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">{item.label}</div>
                    <div className="text-sm font-semibold text-foreground">{item.value}</div>
                  </div>
                </motion.div>
              ))}

              <div className="p-5 rounded-2xl border border-border bg-card"
                style={{ borderColor: "rgba(255,54,33,0.15)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="#FF3621" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                  <span className="text-sm font-bold" style={{ color: "#FF3621" }}>{t("contact.partner.badge")}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {t("contact.partner.desc")}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
