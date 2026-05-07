import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ArrowLeft, Mail, Lock, ShieldCheck, KeyRound, CheckCircle2, Loader2 } from "lucide-react";
import { adminApi, adminSession, ApiError } from "@/lib/adminApi";

type Step = "login" | "reset-email" | "reset-code" | "reset-password" | "reset-done";

const logoUrl = `${import.meta.env.BASE_URL}logo.png`;

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 40 : -40,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? -40 : 40,
    opacity: 0,
  }),
};

export default function AdminLogin() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<Step>("login");
  const [dir, setDir] = useState(1);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [pwError, setPwError] = useState("");

  const goto = (next: Step, direction = 1) => {
    setDir(direction);
    setStep(next);
    setLoginError("");
    setPwError("");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setLoginError("Please enter your email and password.");
      return;
    }
    setLoading(true);
    setLoginError("");
    try {
      const data = await adminApi.login(email, password);
      adminSession.save({ token: data.token, admin: data.admin });
      navigate("/admin/dashboard");
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 401 || err.status === 422) {
          setLoginError("Invalid email or password. Please try again.");
        } else {
          setLoginError("Something went wrong. Please try again later.");
        }
      } else {
        setLoginError("Unable to reach the server. Check your connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      goto("reset-code", 1);
    }, 1200);
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    const full = code.join("");
    if (full.length < 6) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      goto("reset-password", 1);
    }, 1000);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setPwError("Password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError("Passwords do not match.");
      return;
    }
    setLoading(true);
    setPwError("");
    setTimeout(() => {
      setLoading(false);
      goto("reset-done", 1);
    }, 1200);
  };

  const handleCodeInput = (val: string, idx: number) => {
    if (!/^\d*$/.test(val)) return;
    const next = [...code];
    next[idx] = val.slice(-1);
    setCode(next);
    if (val && idx < 5) {
      const el = document.getElementById(`code-${idx + 1}`);
      el?.focus();
    }
  };

  const handleCodeKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "Backspace" && !code[idx] && idx > 0) {
      const el = document.getElementById(`code-${idx - 1}`);
      el?.focus();
    }
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: "#060d1f" }}
    >
      {/* Left panel — branding */}
      <div
        className="hidden lg:flex flex-col justify-between w-[420px] flex-shrink-0 px-12 py-14 relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0F1B3D 0%, #0a1226 100%)" }}
      >
        {/* decorative blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-0 w-72 h-72 rounded-full filter blur-[100px] opacity-20" style={{ background: "#E26B3D" }} />
          <div className="absolute bottom-1/3 right-0 w-48 h-48 rounded-full filter blur-[80px] opacity-15" style={{ background: "#4f6fff" }} />
        </div>

        <div className="relative z-10">
          <img src={logoUrl} alt="BotJourney" className="h-10 w-auto mb-16" />
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border mb-6"
              style={{ background: "rgba(226,107,61,0.1)", borderColor: "rgba(226,107,61,0.3)", color: "#E26B3D" }}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin Portal
            </div>
            <h1 className="text-3xl font-bold text-white leading-tight mb-4" style={{ fontFamily: "'Spectral', serif" }}>
              Secure Access<br />to Your Dashboard
            </h1>
            <p className="text-white/40 text-sm leading-relaxed">
              Manage consultation requests, track client inquiries, and monitor platform activity — all in one place.
            </p>
          </div>
        </div>

        <div className="relative z-10 space-y-4">
          {[
            { icon: "🔒", label: "Encrypted & secure sessions" },
            { icon: "📊", label: "Real-time request management" },
            { icon: "🤖", label: "AI-powered lead insights" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 text-white/35 text-sm">
              <span className="text-base">{item.icon}</span>
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[400px]">
          {/* Mobile logo */}
          <div className="lg:hidden mb-10 flex justify-center">
            <img src={logoUrl} alt="BotJourney" className="h-9 w-auto" />
          </div>

          <div className="overflow-hidden">
            <AnimatePresence custom={dir} mode="wait">
              {step === "login" && (
                <motion.div
                  key="login"
                  custom={dir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                >
                  <StepHeader
                    icon={<Lock className="w-5 h-5" style={{ color: "#E26B3D" }} />}
                    title="Welcome back"
                    subtitle="Sign in to the BotJourney admin portal"
                  />

                  <form onSubmit={handleLogin} className="space-y-4 mt-8">
                    <Field label="Email address">
                      <Input
                        type="email"
                        value={email}
                        onChange={setEmail}
                        placeholder="admin@botjourney.com"
                        autoComplete="email"
                      />
                    </Field>

                    <Field label="Password">
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={setPassword}
                          placeholder="Enter your password"
                          autoComplete="current-password"
                          className="pr-11"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </Field>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => goto("reset-email", 1)}
                        className="text-xs text-white/40 hover:text-white/70 transition-colors"
                      >
                        Forgot password?
                      </button>
                    </div>

                    <AnimatePresence>
                      {loginError && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-xs text-red-400 px-1"
                        >
                          {loginError}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <SubmitButton loading={loading} label="Sign In" />
                  </form>
                </motion.div>
              )}

              {step === "reset-email" && (
                <motion.div
                  key="reset-email"
                  custom={dir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                >
                  <BackButton onClick={() => goto("login", -1)} />
                  <StepHeader
                    icon={<Mail className="w-5 h-5" style={{ color: "#E26B3D" }} />}
                    title="Reset your password"
                    subtitle="Enter your admin email and we'll send you a verification code."
                  />

                  <form onSubmit={handleSendCode} className="space-y-4 mt-8">
                    <Field label="Admin email address">
                      <Input
                        type="email"
                        value={resetEmail}
                        onChange={setResetEmail}
                        placeholder="admin@botjourney.com"
                        autoComplete="email"
                      />
                    </Field>
                    <SubmitButton loading={loading} label="Send Verification Code" />
                  </form>
                </motion.div>
              )}

              {step === "reset-code" && (
                <motion.div
                  key="reset-code"
                  custom={dir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                >
                  <BackButton onClick={() => goto("reset-email", -1)} />
                  <StepHeader
                    icon={<ShieldCheck className="w-5 h-5" style={{ color: "#E26B3D" }} />}
                    title="Check your email"
                    subtitle={`We sent a 6-digit code to ${resetEmail || "your email"}.`}
                  />

                  <form onSubmit={handleVerifyCode} className="mt-8">
                    <p className="text-xs text-white/40 mb-4 font-medium tracking-wide uppercase" style={{ fontFamily: "'DM Mono', monospace" }}>
                      Verification code
                    </p>
                    <div className="flex gap-3 justify-between mb-6">
                      {code.map((digit, idx) => (
                        <input
                          key={idx}
                          id={`code-${idx}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleCodeInput(e.target.value, idx)}
                          onKeyDown={(e) => handleCodeKeyDown(e, idx)}
                          className="w-12 h-14 text-center text-xl font-bold rounded-xl border outline-none transition-all duration-200 text-white"
                          style={{
                            background: "rgba(255,255,255,0.05)",
                            borderColor: digit ? "#E26B3D" : "rgba(255,255,255,0.12)",
                            boxShadow: digit ? "0 0 0 2px rgba(226,107,61,0.2)" : "none",
                            fontFamily: "'DM Mono', monospace",
                          }}
                        />
                      ))}
                    </div>

                    <SubmitButton
                      loading={loading}
                      label="Verify Code"
                      disabled={code.join("").length < 6}
                    />

                    <p className="text-center text-xs text-white/30 mt-4">
                      Didn't receive the code?{" "}
                      <button
                        type="button"
                        className="text-white/50 hover:text-white/80 transition-colors underline"
                        onClick={() => goto("reset-email", -1)}
                      >
                        Resend
                      </button>
                    </p>
                  </form>
                </motion.div>
              )}

              {step === "reset-password" && (
                <motion.div
                  key="reset-password"
                  custom={dir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                >
                  <StepHeader
                    icon={<KeyRound className="w-5 h-5" style={{ color: "#E26B3D" }} />}
                    title="Create new password"
                    subtitle="Choose a strong password for your admin account."
                  />

                  <form onSubmit={handleResetPassword} className="space-y-4 mt-8">
                    <Field label="New password">
                      <div className="relative">
                        <Input
                          type={showNew ? "text" : "password"}
                          value={newPassword}
                          onChange={setNewPassword}
                          placeholder="Minimum 8 characters"
                          className="pr-11"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNew(!showNew)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                        >
                          {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </Field>

                    <Field label="Confirm new password">
                      <div className="relative">
                        <Input
                          type={showConfirm ? "text" : "password"}
                          value={confirmPassword}
                          onChange={setConfirmPassword}
                          placeholder="Repeat your new password"
                          className="pr-11"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirm(!showConfirm)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                        >
                          {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </Field>

                    {/* Strength hints */}
                    <PasswordStrength password={newPassword} />

                    <AnimatePresence>
                      {pwError && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-xs text-red-400 px-1"
                        >
                          {pwError}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <SubmitButton loading={loading} label="Set New Password" />
                  </form>
                </motion.div>
              )}

              {step === "reset-done" && (
                <motion.div
                  key="reset-done"
                  custom={dir}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{ background: "rgba(226,107,61,0.12)", border: "2px solid rgba(226,107,61,0.4)" }}
                  >
                    <CheckCircle2 className="w-10 h-10" style={{ color: "#E26B3D" }} />
                  </motion.div>
                  <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Spectral', serif" }}>
                    Password updated
                  </h2>
                  <p className="text-white/40 text-sm mb-8">
                    Your password has been changed successfully. You can now sign in with your new credentials.
                  </p>
                  <button
                    onClick={() => {
                      setCode(["", "", "", "", "", ""]);
                      setNewPassword("");
                      setConfirmPassword("");
                      setResetEmail("");
                      goto("login", -1);
                    }}
                    className="w-full py-3 rounded-xl font-semibold text-sm text-white transition-opacity hover:opacity-90"
                    style={{ background: "#E26B3D" }}
                  >
                    Back to Sign In
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Step indicator (for reset flow) */}
          {["reset-email", "reset-code", "reset-password"].includes(step) && (
            <div className="flex items-center justify-center gap-2 mt-8">
              {["reset-email", "reset-code", "reset-password"].map((s, i) => {
                const steps = ["reset-email", "reset-code", "reset-password"];
                const current = steps.indexOf(step);
                const isDone = i < current;
                const isActive = i === current;
                return (
                  <div
                    key={s}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: isActive ? 24 : 8,
                      height: 8,
                      background: isActive || isDone ? "#E26B3D" : "rgba(255,255,255,0.15)",
                    }}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StepHeader({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div>
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
        style={{ background: "rgba(226,107,61,0.12)", border: "1.5px solid rgba(226,107,61,0.3)" }}
      >
        {icon}
      </div>
      <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Spectral', serif" }}>
        {title}
      </h2>
      <p className="text-white/40 text-sm leading-relaxed">{subtitle}</p>
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 text-white/40 hover:text-white/70 transition-colors text-sm mb-6"
    >
      <ArrowLeft className="w-3.5 h-3.5" />
      Back
    </button>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-white/50 tracking-wide">{label}</label>
      {children}
    </div>
  );
}

function Input({
  type,
  value,
  onChange,
  placeholder,
  autoComplete,
  className = "",
}: {
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      autoComplete={autoComplete}
      className={`w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-white/25 outline-none transition-all duration-200 ${className}`}
      style={{
        background: "rgba(255,255,255,0.06)",
        border: "1.5px solid rgba(255,255,255,0.1)",
      }}
      onFocus={(e) => {
        e.target.style.borderColor = "rgba(226,107,61,0.6)";
        e.target.style.boxShadow = "0 0 0 3px rgba(226,107,61,0.12)";
      }}
      onBlur={(e) => {
        e.target.style.borderColor = "rgba(255,255,255,0.1)";
        e.target.style.boxShadow = "none";
      }}
    />
  );
}

function SubmitButton({
  loading,
  label,
  disabled,
}: {
  loading: boolean;
  label: string;
  disabled?: boolean;
}) {
  return (
    <motion.button
      type="submit"
      disabled={loading || disabled}
      whileHover={!loading && !disabled ? { scale: 1.02 } : {}}
      whileTap={!loading && !disabled ? { scale: 0.98 } : {}}
      className="w-full py-3 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-opacity"
      style={{
        background: "#E26B3D",
        opacity: loading || disabled ? 0.6 : 1,
        boxShadow: "0 4px 18px rgba(226,107,61,0.3)",
      }}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Processing…
        </>
      ) : (
        label
      )}
    </motion.button>
  );
}

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: "8+ characters", met: password.length >= 8 },
    { label: "Uppercase letter", met: /[A-Z]/.test(password) },
    { label: "Number", met: /\d/.test(password) },
    { label: "Special character", met: /[^A-Za-z0-9]/.test(password) },
  ];
  const score = checks.filter((c) => c.met).length;

  if (!password) return null;

  const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e"];
  const labels = ["Weak", "Fair", "Good", "Strong"];
  const color = colors[score - 1] || colors[0];

  return (
    <div className="space-y-2">
      <div className="flex gap-1">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex-1 h-1 rounded-full transition-all duration-300"
            style={{ background: i < score ? color : "rgba(255,255,255,0.1)" }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {checks.map((c) => (
            <span
              key={c.label}
              className="text-[11px] transition-colors duration-200"
              style={{ color: c.met ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)" }}
            >
              {c.met ? "✓" : "·"} {c.label}
            </span>
          ))}
        </div>
        <span className="text-[11px] font-semibold flex-shrink-0" style={{ color }}>
          {labels[score - 1] || ""}
        </span>
      </div>
    </div>
  );
}
