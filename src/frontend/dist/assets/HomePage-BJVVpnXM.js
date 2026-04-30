import { c as createLucideIcon, u as useInternetIdentity, a as useNavigate, j as jsxRuntimeExports, m as motion, A as Activity } from "./index-Be1P08vt.js";
import { H as Heart, D as Droplets, S as Scale } from "./scale-BxIWunVJ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
];
const Flame = createLucideIcon("flame", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M11 2v2", key: "1539x4" }],
  ["path", { d: "M5 2v2", key: "1yf1q8" }],
  ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1", key: "rb5t3r" }],
  ["path", { d: "M8 15a6 6 0 0 0 12 0v-3", key: "x18d4x" }],
  ["circle", { cx: "20", cy: "10", r: "2", key: "ts1r5v" }]
];
const Stethoscope = createLucideIcon("stethoscope", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
function MedicalCross({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 80 80",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      className,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "28", y: "4", width: "24", height: "72", rx: "6", fill: "currentColor" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "4", y: "28", width: "72", height: "24", rx: "6", fill: "currentColor" })
      ]
    }
  );
}
function PulseWave({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      viewBox: "0 0 300 60",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      className,
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "polyline",
        {
          points: "0,30 40,30 55,10 65,50 75,5 90,55 105,30 145,30 160,20 175,40 190,30 300,30",
          stroke: "currentColor",
          strokeWidth: "2.5",
          strokeLinecap: "round",
          strokeLinejoin: "round",
          fill: "none"
        }
      )
    }
  );
}
const features = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { size: 28 }),
    title: "Diabetes Risk",
    desc: "Glucose-based stratification: Low (<100), Moderate (100–125), High (>125 mg/dL).",
    badge: "Glucose",
    color: "from-blue-500/20 to-cyan-500/10",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 28 }),
    title: "Hypertension Risk",
    desc: "Blood pressure classification: Low (<120), Moderate (120–139), High (>139 mmHg).",
    badge: "Blood Pressure",
    color: "from-violet-500/20 to-purple-500/10",
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { size: 28 }),
    title: "Obesity Risk",
    desc: "BMI-based analysis: Underweight (<18.5), Normal, Overweight (25–29.9), Obese (≥30).",
    badge: "BMI",
    color: "from-emerald-500/20 to-teal-500/10",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 28 }),
    title: "Heart Disease Risk",
    desc: "Multi-factor scoring combining cholesterol, blood pressure, and age for cardiac risk.",
    badge: "Cardiac",
    color: "from-rose-500/20 to-red-500/10",
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600"
  }
];
const stats = [
  { value: "4", label: "Risk Categories", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 18 }) },
  { value: "AI", label: "Powered Analysis", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 18 }) },
  { value: "100%", label: "Secure & Private", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 18 }) },
  {
    value: "Real-time",
    label: "Instant Reports",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 18 })
  }
];
function HomePage() {
  const { login, isAuthenticated, isInitializing, isLoggingIn } = useInternetIdentity();
  const navigate = useNavigate();
  const handleCTA = () => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard/reports" });
    } else {
      login();
    }
  };
  const ctaLabel = isInitializing ? "Loading..." : isLoggingIn ? "Connecting..." : isAuthenticated ? "Enter Dashboard" : "Get Started";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen bg-background flex flex-col",
      "data-ocid": "home.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "relative flex flex-col justify-center min-h-[92vh] overflow-hidden",
            style: {
              background: "linear-gradient(135deg, oklch(0.22 0.12 260) 0%, oklch(0.32 0.18 255) 40%, oklch(0.40 0.20 250) 100%)"
            },
            "data-ocid": "home.hero.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "absolute inset-0 pointer-events-none",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-[-60px] top-[-60px] w-[420px] h-[420px] opacity-[0.06]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MedicalCross, { className: "w-full h-full text-white" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-10 bottom-10 w-[140px] h-[140px] opacity-[0.07]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MedicalCross, { className: "w-full h-full text-white" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 opacity-[0.12]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PulseWave, { className: "w-full text-white" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-10",
                        style: {
                          background: "radial-gradient(circle, oklch(0.8 0.18 220) 0%, transparent 70%)"
                        }
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-16 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, y: -16 },
                      animate: { opacity: 1, y: 0 },
                      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
                      className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 border border-white/20 bg-white/10 backdrop-blur-sm",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-full bg-white/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { size: 13, className: "text-white" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/90 text-xs font-semibold tracking-wide uppercase", children: "HealthRisk AI" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.h1,
                    {
                      initial: { opacity: 0, y: 24 },
                      animate: { opacity: 1, y: 0 },
                      transition: { duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] },
                      className: "font-display font-bold text-white text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight",
                      children: [
                        "AI in Healthcare –",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block", style: { color: "oklch(0.80 0.15 200)" }, children: "Risk Assessment" }),
                        "System"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.p,
                    {
                      initial: { opacity: 0, y: 20 },
                      animate: { opacity: 1, y: 0 },
                      transition: { duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] },
                      className: "mt-5 text-white/75 text-lg leading-relaxed max-w-lg font-body",
                      children: "Advanced AI-powered risk assessment for diabetes, hypertension, obesity, and heart disease. Clinical-grade reports in seconds."
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 20 },
                      animate: { opacity: 1, y: 0 },
                      transition: { duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] },
                      className: "mt-8 flex flex-wrap gap-3",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          motion.button,
                          {
                            type: "button",
                            onClick: handleCTA,
                            disabled: isInitializing || isLoggingIn,
                            "data-ocid": "home.cta.primary_button",
                            whileHover: { scale: 1.04 },
                            whileTap: { scale: 0.97 },
                            className: "inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base transition-smooth disabled:opacity-50 shadow-lg shadow-black/30",
                            style: {
                              background: "oklch(0.99 0 0)",
                              color: "oklch(0.28 0.14 260)"
                            },
                            children: [
                              ctaLabel,
                              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
                            ]
                          }
                        ),
                        !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          motion.button,
                          {
                            type: "button",
                            onClick: () => {
                              var _a;
                              (_a = document.getElementById("features")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
                            },
                            "data-ocid": "home.cta.secondary_button",
                            whileHover: { scale: 1.04 },
                            whileTap: { scale: 0.97 },
                            className: "inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-base border border-white/30 text-white bg-white/10 backdrop-blur-sm transition-smooth hover:bg-white/20",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { size: 18 }),
                              "Learn More"
                            ]
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      transition: { duration: 0.7, delay: 0.5 },
                      className: "mt-10 flex flex-wrap gap-5",
                      children: stats.map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50", children: stat.icon }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold font-display", children: stat.value }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/60 text-sm", children: stat.label })
                      ] }, stat.label))
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, scale: 0.92, x: 40 },
                    animate: { opacity: 1, scale: 1, x: 0 },
                    transition: { duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] },
                    className: "hidden lg:flex items-center justify-center",
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "relative w-72 h-72 rounded-3xl flex items-center justify-center",
                        style: {
                          background: "linear-gradient(135deg, oklch(0.50 0.20 255) 0%, oklch(0.35 0.22 260) 100%)",
                          boxShadow: "0 30px 80px oklch(0.15 0.15 260 / 0.6), inset 0 1px 0 oklch(0.9 0 0 / 0.15)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-40 h-40 text-white opacity-80", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MedicalCross, { className: "w-full h-full" }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-4 rounded-full border-2 border-white/15" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-10 rounded-full border border-white/10" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            motion.div,
                            {
                              animate: { y: [0, -8, 0] },
                              transition: {
                                duration: 3,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "easeInOut"
                              },
                              className: "absolute -top-4 -right-4 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg",
                              style: {
                                background: "oklch(0.55 0.22 145)",
                                color: "white"
                              },
                              children: "Low Risk ✓"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            motion.div,
                            {
                              animate: { y: [0, 8, 0] },
                              transition: {
                                duration: 3.5,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "easeInOut",
                                delay: 0.5
                              },
                              className: "absolute -bottom-4 -left-4 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg",
                              style: {
                                background: "oklch(0.65 0.20 30)",
                                color: "white"
                              },
                              children: "High Risk ⚠"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            motion.div,
                            {
                              animate: { x: [0, 8, 0] },
                              transition: {
                                duration: 4,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "easeInOut",
                                delay: 1
                              },
                              className: "absolute top-1/2 -right-10 -translate-y-1/2 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg",
                              style: {
                                background: "oklch(0.72 0.18 88)",
                                color: "white"
                              },
                              children: "Moderate ●"
                            }
                          )
                        ]
                      }
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { delay: 1.2, duration: 0.5 },
                  className: "absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/40 text-xs uppercase tracking-widest", children: "Scroll" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        animate: { y: [0, 6, 0] },
                        transition: {
                          duration: 1.5,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: "easeInOut"
                        },
                        className: "w-4 h-4 border-b-2 border-r-2 border-white/30 rotate-45"
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            id: "features",
            className: "bg-background px-6 md:px-12 lg:px-16 py-20",
            "data-ocid": "home.features.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.55 },
                  className: "text-center mb-12",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary mb-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { size: 12 }),
                      "Clinical AI Engine"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-primary text-3xl md:text-4xl", children: "Comprehensive Risk Assessment" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground max-w-xl mx-auto text-base", children: "Four specialized modules covering the most critical chronic disease risk factors — powered by evidence-based clinical thresholds." })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: features.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 28 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.5, delay: i * 0.1 },
                  whileHover: { y: -4 },
                  className: "relative group rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-smooth",
                  "data-ocid": `home.feature.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: `absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-100 transition-smooth`
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 p-6", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: `w-12 h-12 rounded-xl ${f.iconBg} ${f.iconColor} flex items-center justify-center mb-4 transition-smooth group-hover:scale-110`,
                          children: f.icon
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-xs font-bold tracking-wide uppercase text-muted-foreground mb-2", children: f.badge }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-2", children: f.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: f.desc })
                    ] })
                  ]
                },
                f.title
              )) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            className: "bg-muted/30 px-6 md:px-12 lg:px-16 py-20 border-y border-border",
            "data-ocid": "home.how_it_works.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.5 },
                  className: "text-center mb-12",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-primary text-3xl md:text-4xl", children: "How It Works" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground max-w-lg mx-auto", children: "Three simple steps to a complete patient risk profile." })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: [
                {
                  step: "01",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 24 }),
                  title: "Enter Patient Data",
                  desc: "Input name, age, glucose, blood pressure, BMI, and cholesterol values via the validated form."
                },
                {
                  step: "02",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 24 }),
                  title: "AI Risk Analysis",
                  desc: "Our algorithm applies evidence-based clinical thresholds to calculate risk across four disease categories."
                },
                {
                  step: "03",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 24 }),
                  title: "View Detailed Report",
                  desc: "Receive a full risk report with Low / Moderate / High classifications and doctor consultation suggestions."
                }
              ].map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, x: i % 2 === 0 ? -24 : 24 },
                  whileInView: { opacity: 1, x: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.55, delay: i * 0.12 },
                  className: "flex flex-col items-center text-center",
                  "data-ocid": `home.step.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary", children: item.icon }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center font-mono", children: item.step })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-2", children: item.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed max-w-xs", children: item.desc })
                  ]
                },
                item.step
              )) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "px-6 md:px-12 lg:px-16 py-16 relative overflow-hidden",
            style: {
              background: "linear-gradient(135deg, oklch(0.25 0.14 260) 0%, oklch(0.38 0.20 255) 100%)"
            },
            "data-ocid": "home.cta_banner.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  "aria-hidden": "true",
                  className: "absolute right-0 top-0 w-64 h-64 opacity-[0.05]",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(MedicalCross, { className: "w-full h-full text-white" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto text-center relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.55 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-white text-3xl md:text-4xl", children: "Ready to assess patient risk?" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-white/70 text-lg max-w-lg mx-auto", children: "Secure login via Internet Identity. No passwords required. Start protecting your patients today." }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      motion.button,
                      {
                        type: "button",
                        onClick: handleCTA,
                        disabled: isInitializing || isLoggingIn,
                        "data-ocid": "home.cta_banner.button",
                        whileHover: { scale: 1.04 },
                        whileTap: { scale: 0.97 },
                        className: "mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base transition-smooth disabled:opacity-50 shadow-xl shadow-black/30",
                        style: {
                          background: "oklch(0.99 0 0)",
                          color: "oklch(0.28 0.14 260)"
                        },
                        children: [
                          isAuthenticated ? "Go to Dashboard" : "Login with Internet Identity",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
                        ]
                      }
                    )
                  ]
                }
              ) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "footer",
          {
            className: "bg-card border-t border-border py-6 px-6 md:px-12",
            "data-ocid": "home.footer",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { size: 14, className: "text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-primary text-sm", children: "HealthRisk AI" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm hidden sm:inline", children: "— AI in Healthcare Risk Assessment System" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs text-center", children: [
                "© ",
                (/* @__PURE__ */ new Date()).getFullYear(),
                ". Built with love using",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "text-primary hover:underline",
                    children: "caffeine.ai"
                  }
                )
              ] })
            ] })
          }
        )
      ]
    }
  );
}
export {
  HomePage as default
};
