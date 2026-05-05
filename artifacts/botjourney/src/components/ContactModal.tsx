import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Loader2, Building2, Mail, User, MessageSquare } from "lucide-react";
import { useStyle } from "@/context/StyleContext";
import { useSubmitContact } from "@workspace/api-client-react";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const FIELD_CLASSES =
  "w-full px-4 py-3 rounded-xl border bg-transparent text-sm outline-none transition-all placeholder:text-white/30 focus:ring-2";

export function ContactModal({ open, onClose }: ContactModalProps) {
  const { style } = useStyle();
  const isAurora = style === "aurora";
  const accentColor = isAurora ? "#a855f7" : "#FF3621";

  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutation = useSubmitContact({
    mutation: {
      onSuccess: () => {
        setSubmitted(true);
        setError(null);
      },
      onError: (err: any) => {
        setError(err?.data?.error ?? "Something went wrong. Please try again.");
      },
    },
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    mutation.mutate({ data: form });
  }

  function handleClose() {
    onClose();
    setTimeout(() => {
      setForm({ name: "", email: "", company: "", message: "" });
      setSubmitted(false);
      setError(null);
    }, 300);
  }

  const borderColor = isAurora ? "rgba(168,85,247,0.25)" : "rgba(255,54,33,0.2)";
  const focusRingColor = isAurora ? "rgba(168,85,247,0.5)" : "rgba(255,54,33,0.4)";
  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    borderColor: "rgba(255,255,255,0.12)",
    color: "white",
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-lg rounded-2xl border shadow-2xl overflow-hidden"
              style={{
                background: isAurora ? "rgba(5,4,21,0.97)" : "rgba(10,14,26,0.97)",
                borderColor,
                backdropFilter: "blur(24px)",
              }}
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 20, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Glow accent */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${accentColor}60, transparent)` }}
              />

              {/* Close button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-2 rounded-xl transition-colors"
                style={{ color: "rgba(255,255,255,0.4)" }}
                aria-label="Close"
                data-testid="contact-modal-close"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-8">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    /* Success state */
                    <motion.div
                      key="success"
                      className="text-center py-8"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      data-testid="contact-success"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                        className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                        style={{ background: `${accentColor}20`, border: `1px solid ${accentColor}40` }}
                      >
                        <CheckCircle2 className="w-8 h-8" style={{ color: accentColor }} />
                      </motion.div>
                      <h2 className="text-2xl font-black text-white mb-3" style={{ fontFamily: "'Spectral', serif" }}>
                        You're all set!
                      </h2>
                      <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto mb-8">
                        We've received your request and will get back to you within <span className="text-white/80 font-semibold">1 business day</span>.
                      </p>
                      <button
                        onClick={handleClose}
                        className="px-8 py-3 rounded-xl text-white font-bold text-sm"
                        style={{ background: accentColor }}
                      >
                        Done
                      </button>
                    </motion.div>
                  ) : (
                    /* Form state */
                    <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      {/* Header */}
                      <div className="mb-7">
                        <div
                          className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full text-xs font-bold border"
                          style={{ background: `${accentColor}12`, borderColor: `${accentColor}30`, color: accentColor }}
                        >
                          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                          </svg>
                          Databricks Consultation
                        </div>
                        <h2 className="text-2xl font-black text-white mb-2" style={{ fontFamily: "'Spectral', serif" }}>
                          Talk to a Databricks Expert
                        </h2>
                        <p className="text-sm text-white/45">
                          Tell us about your data challenges and we'll reach out to schedule a consultation.
                        </p>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-4" data-testid="contact-form">
                        {/* Name */}
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: "rgba(255,255,255,0.25)" }} />
                          <input
                            type="text"
                            name="name"
                            placeholder="Full name"
                            required
                            value={form.name}
                            onChange={handleChange}
                            className={FIELD_CLASSES}
                            style={{ ...inputStyle, paddingLeft: "2.5rem" }}
                            data-testid="contact-name"
                          />
                        </div>

                        {/* Email */}
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: "rgba(255,255,255,0.25)" }} />
                          <input
                            type="email"
                            name="email"
                            placeholder="Work email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            className={FIELD_CLASSES}
                            style={{ ...inputStyle, paddingLeft: "2.5rem" }}
                            data-testid="contact-email"
                          />
                        </div>

                        {/* Company */}
                        <div className="relative">
                          <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color: "rgba(255,255,255,0.25)" }} />
                          <input
                            type="text"
                            name="company"
                            placeholder="Company name"
                            required
                            value={form.company}
                            onChange={handleChange}
                            className={FIELD_CLASSES}
                            style={{ ...inputStyle, paddingLeft: "2.5rem" }}
                            data-testid="contact-company"
                          />
                        </div>

                        {/* Message */}
                        <div className="relative">
                          <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 pointer-events-none" style={{ color: "rgba(255,255,255,0.25)" }} />
                          <textarea
                            name="message"
                            placeholder="Briefly describe your data challenge or what you'd like to discuss..."
                            required
                            rows={4}
                            value={form.message}
                            onChange={handleChange}
                            className={FIELD_CLASSES + " resize-none"}
                            style={{ ...inputStyle, paddingLeft: "2.5rem" }}
                            data-testid="contact-message"
                          />
                        </div>

                        {/* Error */}
                        {error && (
                          <p className="text-red-400 text-xs px-1" data-testid="contact-error">{error}</p>
                        )}

                        {/* Submit */}
                        <motion.button
                          type="submit"
                          disabled={mutation.isPending}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-bold text-sm transition-opacity disabled:opacity-70"
                          style={{ background: accentColor }}
                          data-testid="contact-submit"
                        >
                          {mutation.isPending ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Sending…
                            </>
                          ) : (
                            "Request Consultation"
                          )}
                        </motion.button>

                        <p className="text-center text-xs text-white/25">
                          No spam — just a conversation about your data goals.
                        </p>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
