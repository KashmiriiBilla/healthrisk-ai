import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  Droplets,
  Flame,
  Heart,
  Scale,
  Shield,
  Stethoscope,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

// Medical cross SVG
function MedicalCross({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="28" y="4" width="24" height="72" rx="6" fill="currentColor" />
      <rect x="4" y="28" width="72" height="24" rx="6" fill="currentColor" />
    </svg>
  );
}

// Pulse wave SVG decoration
function PulseWave({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <polyline
        points="0,30 40,30 55,10 65,50 75,5 90,55 105,30 145,30 160,20 175,40 190,30 300,30"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

const features = [
  {
    icon: <Droplets size={28} />,
    title: "Diabetes Risk",
    desc: "Glucose-based stratification: Low (<100), Moderate (100–125), High (>125 mg/dL).",
    badge: "Glucose",
    color: "from-blue-500/20 to-cyan-500/10",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    icon: <Activity size={28} />,
    title: "Hypertension Risk",
    desc: "Blood pressure classification: Low (<120), Moderate (120–139), High (>139 mmHg).",
    badge: "Blood Pressure",
    color: "from-violet-500/20 to-purple-500/10",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
  },
  {
    icon: <Scale size={28} />,
    title: "Obesity Risk",
    desc: "BMI-based analysis: Underweight (<18.5), Normal, Overweight (25–29.9), Obese (≥30).",
    badge: "BMI",
    color: "from-emerald-500/20 to-teal-500/10",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    icon: <Heart size={28} />,
    title: "Heart Disease Risk",
    desc: "Multi-factor scoring combining cholesterol, blood pressure, and age for cardiac risk.",
    badge: "Cardiac",
    color: "from-rose-500/20 to-red-500/10",
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
  },
];

const stats = [
  { value: "4", label: "Risk Categories", icon: <Shield size={18} /> },
  { value: "AI", label: "Powered Analysis", icon: <Zap size={18} /> },
  { value: "100%", label: "Secure & Private", icon: <Shield size={18} /> },
  {
    value: "Real-time",
    label: "Instant Reports",
    icon: <Activity size={18} />,
  },
];

export default function HomePage() {
  const { login, isAuthenticated, isInitializing, isLoggingIn } =
    useInternetIdentity();
  const navigate = useNavigate();

  const handleCTA = () => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard/reports" });
    } else {
      login();
    }
  };

  const ctaLabel = isInitializing
    ? "Loading..."
    : isLoggingIn
      ? "Connecting..."
      : isAuthenticated
        ? "Enter Dashboard"
        : "Get Started";

  return (
    <div
      className="min-h-screen bg-background flex flex-col"
      data-ocid="home.page"
    >
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section
        className="relative flex flex-col justify-center min-h-[92vh] overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.12 260) 0%, oklch(0.32 0.18 255) 40%, oklch(0.40 0.20 250) 100%)",
        }}
        data-ocid="home.hero.section"
      >
        {/* Decorative background shapes */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          {/* Large cross — far right */}
          <div className="absolute right-[-60px] top-[-60px] w-[420px] h-[420px] opacity-[0.06]">
            <MedicalCross className="w-full h-full text-white" />
          </div>
          {/* Small cross — bottom left */}
          <div className="absolute left-10 bottom-10 w-[140px] h-[140px] opacity-[0.07]">
            <MedicalCross className="w-full h-full text-white" />
          </div>
          {/* Pulse wave */}
          <div className="absolute bottom-0 left-0 right-0 opacity-[0.12]">
            <PulseWave className="w-full text-white" />
          </div>
          {/* Radial glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-10"
            style={{
              background:
                "radial-gradient(circle, oklch(0.8 0.18 220) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <div>
            {/* Brand badge */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 border border-white/20 bg-white/10 backdrop-blur-sm"
            >
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <Stethoscope size={13} className="text-white" />
              </div>
              <span className="text-white/90 text-xs font-semibold tracking-wide uppercase">
                HealthRisk AI
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="font-display font-bold text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight"
            >
              AI in Healthcare –
              <br />
              <span className="block" style={{ color: "oklch(0.80 0.15 200)" }}>
                Risk Assessment
              </span>
              System
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="mt-5 text-white/75 text-lg leading-relaxed max-w-lg font-body"
            >
              Advanced AI-powered risk assessment for diabetes, hypertension,
              obesity, and heart disease. Clinical-grade reports in seconds.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <motion.button
                type="button"
                onClick={handleCTA}
                disabled={isInitializing || isLoggingIn}
                data-ocid="home.cta.primary_button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base transition-smooth disabled:opacity-50 shadow-lg shadow-black/30"
                style={{
                  background: "oklch(0.99 0 0)",
                  color: "oklch(0.28 0.14 260)",
                }}
              >
                {ctaLabel}
                <ArrowRight size={18} />
              </motion.button>

              {!isAuthenticated && (
                <motion.button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById("features")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  data-ocid="home.cta.secondary_button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base border border-white/30 text-white bg-white/10 backdrop-blur-sm transition-smooth hover:bg-white/20"
                >
                  <Stethoscope size={18} />
                  Learn More
                </motion.button>
              )}
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-10 flex flex-wrap gap-5"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <span className="text-white/50">{stat.icon}</span>
                  <span className="text-white font-bold font-display">
                    {stat.value}
                  </span>
                  <span className="text-white/60 text-sm">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: hero visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="hidden lg:flex items-center justify-center"
            aria-hidden="true"
          >
            <div
              className="relative w-72 h-72 rounded-3xl flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.50 0.20 255) 0%, oklch(0.35 0.22 260) 100%)",
                boxShadow:
                  "0 30px 80px oklch(0.15 0.15 260 / 0.6), inset 0 1px 0 oklch(0.9 0 0 / 0.15)",
              }}
            >
              {/* Floating cross */}
              <div className="w-40 h-40 text-white opacity-80">
                <MedicalCross className="w-full h-full" />
              </div>
              {/* Orbit ring */}
              <div className="absolute inset-4 rounded-full border-2 border-white/15" />
              <div className="absolute inset-10 rounded-full border border-white/10" />
              {/* Floating risk badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-4 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg"
                style={{
                  background: "oklch(0.55 0.22 145)",
                  color: "white",
                }}
              >
                Low Risk ✓
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -bottom-4 -left-4 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg"
                style={{
                  background: "oklch(0.65 0.20 30)",
                  color: "white",
                }}
              >
                High Risk ⚠
              </motion.div>
              <motion.div
                animate={{ x: [0, 8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 1,
                }}
                className="absolute top-1/2 -right-10 -translate-y-1/2 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg"
                style={{
                  background: "oklch(0.72 0.18 88)",
                  color: "white",
                }}
              >
                Moderate ●
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          aria-hidden="true"
        >
          <span className="text-white/40 text-xs uppercase tracking-widest">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="w-4 h-4 border-b-2 border-r-2 border-white/30 rotate-45"
          />
        </motion.div>
      </section>

      {/* ── Feature Cards ──────────────────────────────────────────────── */}
      <section
        id="features"
        className="bg-background px-6 md:px-12 lg:px-16 py-20"
        data-ocid="home.features.section"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary mb-3">
              <Flame size={12} />
              Clinical AI Engine
            </span>
            <h2 className="font-display font-bold text-primary text-3xl md:text-4xl">
              Comprehensive Risk Assessment
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto text-base">
              Four specialized modules covering the most critical chronic
              disease risk factors — powered by evidence-based clinical
              thresholds.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="relative group rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-smooth"
                data-ocid={`home.feature.item.${i + 1}`}
              >
                {/* Gradient tint */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-100 transition-smooth`}
                />
                <div className="relative z-10 p-6">
                  <div
                    className={`w-12 h-12 rounded-xl ${f.iconBg} ${f.iconColor} flex items-center justify-center mb-4 transition-smooth group-hover:scale-110`}
                  >
                    {f.icon}
                  </div>
                  <span className="inline-block text-xs font-bold tracking-wide uppercase text-muted-foreground mb-2">
                    {f.badge}
                  </span>
                  <h3 className="font-display font-bold text-foreground text-lg mb-2">
                    {f.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it Works ───────────────────────────────────────────────── */}
      <section
        className="bg-muted/30 px-6 md:px-12 lg:px-16 py-20 border-y border-border"
        data-ocid="home.how_it_works.section"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-display font-bold text-primary text-3xl md:text-4xl">
              How It Works
            </h2>
            <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
              Three simple steps to a complete patient risk profile.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: <Activity size={24} />,
                title: "Enter Patient Data",
                desc: "Input name, age, glucose, blood pressure, BMI, and cholesterol values via the validated form.",
              },
              {
                step: "02",
                icon: <Zap size={24} />,
                title: "AI Risk Analysis",
                desc: "Our algorithm applies evidence-based clinical thresholds to calculate risk across four disease categories.",
              },
              {
                step: "03",
                icon: <Heart size={24} />,
                title: "View Detailed Report",
                desc: "Receive a full risk report with Low / Moderate / High classifications and doctor consultation suggestions.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="flex flex-col items-center text-center"
                data-ocid={`home.step.item.${i + 1}`}
              >
                <div className="relative mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    {item.icon}
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center font-mono">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display font-bold text-foreground text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ─────────────────────────────────────────────────── */}
      <section
        className="px-6 md:px-12 lg:px-16 py-16 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.25 0.14 260) 0%, oklch(0.38 0.20 255) 100%)",
        }}
        data-ocid="home.cta_banner.section"
      >
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 w-64 h-64 opacity-[0.05]"
        >
          <MedicalCross className="w-full h-full text-white" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="font-display font-bold text-white text-3xl md:text-4xl">
              Ready to assess patient risk?
            </h2>
            <p className="mt-3 text-white/70 text-lg max-w-lg mx-auto">
              Secure login via Internet Identity. No passwords required. Start
              protecting your patients today.
            </p>
            <motion.button
              type="button"
              onClick={handleCTA}
              disabled={isInitializing || isLoggingIn}
              data-ocid="home.cta_banner.button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-smooth disabled:opacity-50 shadow-xl shadow-black/30"
              style={{
                background: "oklch(0.99 0 0)",
                color: "oklch(0.28 0.14 260)",
              }}
            >
              {isAuthenticated
                ? "Go to Dashboard"
                : "Login with Internet Identity"}
              <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer
        className="bg-card border-t border-border py-6 px-6 md:px-12"
        data-ocid="home.footer"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
              <Stethoscope size={14} className="text-primary" />
            </div>
            <span className="font-display font-bold text-primary text-sm">
              HealthRisk AI
            </span>
            <span className="text-muted-foreground text-sm hidden sm:inline">
              — AI in Healthcare Risk Assessment System
            </span>
          </div>
          <p className="text-muted-foreground text-xs text-center">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
