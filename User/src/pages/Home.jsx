import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  ArrowRight,
  Bot,
  Check,
  CircleUserRound,
  Clock3,
  FilePenLine,
  GraduationCap,
  HardHat,
  HeartPulse,
  Landmark,
  Leaf,
  MapPin,
  Menu,
  MessageSquare,
  Network,
  Route,
  Search,
  ShieldCheck,
  Trash2,
  Truck,
  Users,
  Waves,
  X,
  Zap,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: FilePenLine,
    title: "Submit Complaint",
    text: "Share your problem using text, image, video, voice and location.",
  },
  {
    number: "02",
    icon: Bot,
    title: "AI Analysis",
    text: "Our AI analyzes, classifies, detects priority and checks for duplicates.",
  },
  {
    number: "03",
    icon: Landmark,
    title: "Smart Routing",
    text: "Automatically sent to the right department for faster action.",
  },
  {
    number: "04",
    icon: Check,
    title: "Track & Resolve",
    text: "Track status in real-time and get notified until resolution.",
  },
];

const categories = [
  ["Roads", HardHat, "text-primary"],
  ["Water Supply", Waves, "text-sky-500"],
  ["Electricity", Zap, "text-amber-500"],
  ["Sanitation", Trash2, "text-emerald-600"],
  ["Healthcare", HeartPulse, "text-red-500"],
  ["Education", GraduationCap, "text-blue-700"],
  ["Public Transport", Truck, "text-emerald-600"],
  ["Environment", Leaf, "text-green-600"],
  ["Security", ShieldCheck, "text-blue-800"],
  ["Others", Network, "text-slate-400"],
];

const capabilities = [
  [
    Bot,
    "AI Classification",
    "Understands and categorizes complaints",
  ],
  [
    Search,
    "Image Detection",
    "Detects issues from images",
  ],
  [
    Zap,
    "Priority Prediction",
    "Predicts urgency using AI models",
  ],
  [
    Network,
    "Duplicate Detection",
    "Identifies and merges duplicate complaints",
  ],
  [
    Route,
    "Smart Routing",
    "Finds the most suitable department",
  ],
  [
    MessageSquare,
    "AI Chatbot",
    "Answers your queries instantly",
  ],
];

export default function Home() {
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [complaint, setComplaint] = useState("");
  const [tracking, setTracking] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!loading && isAuthenticated()) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  const scrollTo = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth" });

    setMenuOpen(false);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* ================= HEADER ================= */}

      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 lg:px-10">

          {/* Logo */}

          <button
            onClick={() => scrollTo("top")}
            className="flex items-center gap-2 text-left"
            aria-label="CivicAI home"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Landmark className="size-6" />
            </span>

            <span>
              <span className="block text-[21px] font-bold leading-none tracking-tight">
                CivicAI
              </span>

              <span className="text-[10px] text-muted-foreground">
                Smart City. Better Living.
              </span>
            </span>
          </button>

          {/* Desktop Navigation */}

          <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
            {[
              "Home",
              "How It Works",
              "Categories",
              "About Us",
              "Contact",
            ].map((item, index) => (
              <button
                key={item}
                onClick={() =>
                  scrollTo(
                    index === 1
                      ? "how-it-works"
                      : index === 2
                        ? "categories"
                        : index === 4
                          ? "footer"
                          : "top"
                  )
                }
                className={`relative py-7 transition-colors hover:text-primary ${
                  index === 0
                    ? "text-primary after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-primary"
                    : ""
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Desktop Buttons */}

          <div className="hidden items-center gap-3 sm:flex">
            <button 
              onClick={() => navigate("/login")}
              className="rounded-md border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary/5"
            >
              Login
            </button>

            <button 
              onClick={() => navigate("/register")}
              className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-md p-2 lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}

        {menuOpen && (
          <div className="flex flex-col gap-4 border-t px-5 py-5 text-sm lg:hidden">
            <button onClick={() => scrollTo("top")}>
              Home
            </button>

            <button onClick={() => scrollTo("how-it-works")}>
              How It Works
            </button>

            <button onClick={() => scrollTo("categories")}>
              Categories
            </button>

            <button onClick={() => scrollTo("footer")}>
              Contact
            </button>

            <button 
              onClick={() => navigate("/login")}
              className="rounded-md border border-primary px-4 py-2 font-semibold text-primary"
            >
              Login
            </button>

            <button 
              onClick={() => navigate("/register")}
              className="rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground"
            >
              Sign Up
            </button>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}

      <section
        id="top"
        className="relative overflow-hidden bg-[linear-gradient(110deg,#f7fbff_0%,#eef7ff_60%,#d8edff_100%)]"
      >
        <div className="mx-auto grid min-h-[500px] max-w-7xl items-center gap-8 px-5 py-14 lg:grid-cols-[1.03fr_.97fr] lg:px-10 lg:py-16">

          {/* Hero Content */}

          <div className="relative z-10 max-w-xl">

            <p className="mb-4 text-sm font-bold uppercase tracking-[.18em] text-primary">
              A better city starts with you
            </p>

            <h1 className="text-balance text-5xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-6xl">
              Report Problems.
              <br />

              <span className="text-primary">
                Get Them Resolved.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-8 text-slate-700">
              AI-powered platform that understands your complaint,
              finds the right department and helps you track its
              resolution in real-time.
            </p>

            <div
              id="complaint"
              className="mt-7 flex flex-wrap gap-3"
            >
              <button
                onClick={() => navigate("/register")}
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90"
              >
                <CircleUserRound className="size-5" />
                Sign Up Free
              </button>

              <button
                onClick={() => scrollTo("tracking")}
                className="inline-flex items-center gap-2 rounded-md border border-primary bg-background/70 px-6 py-3 text-sm font-semibold text-primary hover:bg-background"
              >
                <MapPin className="size-5" />
                Track Complaint
              </button>
            </div>

            {/* Hero Features */}

            <div className="mt-9 grid max-w-lg grid-cols-4 gap-4 border-t border-primary/10 pt-5 text-center text-xs font-medium text-slate-700">

              <div>
                <Bot className="mx-auto mb-2 size-6 text-primary" />
                AI Powered
              </div>

              <div>
                <Network className="mx-auto mb-2 size-6 text-primary" />
                Smart Routing
              </div>

              <div>
                <Clock3 className="mx-auto mb-2 size-6 text-primary" />
                Real-time Tracking
              </div>

              <div>
                <ShieldCheck className="mx-auto mb-2 size-6 text-primary" />
                Transparent
              </div>

            </div>
          </div>

          {/* Hero Image */}

          <div className="relative hidden min-h-[440px] lg:block">
            <div
              className="absolute inset-0 bg-[url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OuUYikcBsmtdMjgmeUzuzG846mhK4b.png')] bg-contain bg-center bg-no-repeat mix-blend-multiply"
              aria-label="Illustrated smart city with a complaint tracking phone"
              role="img"
            />
          </div>

        </div>
      </section>

      {/* ================= COMPLAINT INPUT ================= */}

      <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-5 lg:px-10">

        <div className="grid items-center gap-5 rounded-xl border border-border bg-card px-7 py-5 shadow-lg md:grid-cols-[1fr_1.4fr_auto]">

          <div>
            <h2 className="text-lg font-bold">
              What problem are you facing?
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Describe the issue in your own words. Our AI will
              understand.
            </p>
          </div>

          <input
            value={complaint}
            onChange={(event) =>
              setComplaint(event.target.value)
            }
            placeholder="e.g. Water leakage on street, broken road, garbage not collected..."
            className="h-10 rounded-md border border-input bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />

          <button
            onClick={() =>
              setMessage(
                complaint
                  ? "Thanks — your complaint is ready to submit."
                  : "Please describe the problem first."
              )
            }
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Start Complaint
            <ArrowRight className="size-4" />
          </button>

        </div>

        {message && (
          <p
            className="mt-3 text-center text-sm font-medium text-primary"
            role="status"
          >
            {message}
          </p>
        )}

      </section>

      {/* ================= HOW IT WORKS ================= */}

      <SectionHeading
        eyebrow="HOW IT WORKS"
        title="Simple reporting. Smarter resolution."
        id="how-it-works"
      />

      <section className="mx-auto grid max-w-7xl gap-4 px-5 pb-5 md:grid-cols-2 xl:grid-cols-4 lg:px-10">

        {steps.map(
          ({ number, icon: Icon, title, text }) => (
            <article
              key={number}
              className="relative rounded-xl border border-border bg-card p-6 text-center shadow-sm"
            >

              <span className="absolute left-5 top-5 flex size-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                {number}
              </span>

              <Icon
                className="mx-auto mt-2 size-11 text-primary"
                strokeWidth={1.6}
              />

              <h3 className="mt-5 font-bold">
                {title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {text}
              </p>

            </article>
          )
        )}

      </section>

      {/* ================= CATEGORIES ================= */}

      <section
        id="categories"
        className="mx-auto max-w-7xl px-5 py-5 lg:px-10"
      >

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">

          <SectionLabel>
            WHAT CAN YOU REPORT?
          </SectionLabel>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">

            {categories.map(
              ([label, Icon, color]) => (
                <button
                  key={label}
                  className="flex items-center gap-3 rounded-lg border border-border px-4 py-4 text-left text-sm font-semibold transition hover:border-primary hover:bg-primary/5"
                >
                  <Icon
                    className={`size-7 shrink-0 ${color}`}
                    strokeWidth={1.8}
                  />

                  {label}
                </button>
              )
            )}

          </div>

          <button className="mx-auto mt-6 flex items-center gap-2 text-sm font-semibold text-primary">
            View All Categories
            <ArrowRight className="size-4" />
          </button>

        </div>

      </section>

      {/* ================= AI FEATURES ================= */}

      <section className="mx-auto max-w-7xl px-5 py-5 lg:px-10">

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">

          <SectionLabel>
            POWERED BY ADVANCED AI
          </SectionLabel>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">

            {capabilities.map(
              ([Icon, title, text]) => (
                <div
                  key={title}
                  className="text-center lg:border-r lg:border-border last:border-0"
                >
                  <Icon
                    className="mx-auto size-7 text-primary"
                    strokeWidth={1.8}
                  />

                  <h3 className="mt-3 text-sm font-bold">
                    {title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {text}
                  </p>
                </div>
              )
            )}

          </div>

        </div>

      </section>

      {/* ================= TRACKING ================= */}

      <section
        id="tracking"
        className="mx-auto max-w-7xl px-5 py-5 lg:px-10"
      >

        <div className="grid items-center gap-6 rounded-xl bg-primary/5 p-6 sm:grid-cols-[1fr_1.2fr] sm:p-8">

          <div>
            <h2 className="text-xl font-bold">
              Already submitted a complaint?
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
              Enter your Complaint ID to track real-time status
              and get the latest updates.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            <input
              value={tracking}
              onChange={(event) =>
                setTracking(event.target.value)
              }
              placeholder="Enter Complaint ID (e.g. CMP-2026-000123)"
              className="h-11 min-w-0 flex-1 rounded-md border border-input bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-primary/30"
            />

            <button
              onClick={() =>
                setMessage(
                  tracking
                    ? `Tracking ${tracking} — status is being retrieved.`
                    : "Enter a complaint ID to track."
                )
              }
              className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Track Complaint
            </button>

          </div>

        </div>

      </section>

      {/* ================= STATISTICS ================= */}

      <section className="mx-auto max-w-7xl px-5 py-5 lg:px-10">

        <div className="grid gap-4 rounded-xl border border-border bg-card p-6 sm:grid-cols-2 lg:grid-cols-4">

          <Stat
            value="12,450+"
            label="Complaints Submitted"
            Icon={FilePenLine}
            color="text-primary"
          />

          <Stat
            value="8,842+"
            label="Complaints Resolved"
            Icon={Check}
            color="text-emerald-600"
          />

          <Stat
            value="24"
            label="Departments Connected"
            Icon={Users}
            color="text-indigo-600"
          />

          <Stat
            value="18"
            label="Wards Covered"
            Icon={MapPin}
            color="text-amber-500"
          />

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer
        id="footer"
        className="mx-auto mt-5 max-w-7xl border-t border-border px-5 py-10 lg:px-10"
      >

        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1.4fr]">

          {/* Brand */}

          <div>

            <div className="flex items-center gap-2">

              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Landmark className="size-6" />
              </span>

              <span className="text-xl font-bold">
                CivicAI
              </span>

            </div>

            <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
              AI-Powered Universal Complaint Management System
              for Smarter Communities.
            </p>

          </div>

          <FooterColumn
            title="Platform"
            items={[
              "Home",
              "How It Works",
              "Categories",
              "Track Complaint",
              "About Us",
            ]}
          />

          <FooterColumn
            title="Support"
            items={[
              "Help Center",
              "FAQ",
              "Contact Us",
              "Privacy Policy",
              "Terms of Use",
            ]}
          />

          {/* Newsletter */}

          <div>

            <h3 className="font-bold">
              Stay Updated
            </h3>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Subscribe to get important updates and
              announcements.
            </p>

            <div className="mt-4 flex gap-2">

              <input
                placeholder="Enter your email"
                className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-xs"
              />

              <button className="rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground">
                Subscribe
              </button>

            </div>

          </div>

        </div>

        <p className="mt-10 border-t border-border pt-5 text-center text-xs text-muted-foreground">
          © 2026 CivicAI. All rights reserved.
        </p>

      </footer>

    </main>
  );
}

/* ================= COMPONENTS ================= */

function SectionHeading({ eyebrow, title, id }) {
  return (
    <div
      id={id}
      className="mx-auto max-w-7xl px-5 pb-5 pt-14 text-center lg:px-10"
    >
      <SectionLabel>
        {eyebrow}
      </SectionLabel>

      <p className="mt-2 text-2xl font-bold tracking-tight">
        {title}
      </p>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <h2 className="text-center text-sm font-bold tracking-wide text-primary">
      {children}
    </h2>
  );
}

function FooterColumn({ title, items }) {
  return (
    <div>
      <h3 className="font-bold">
        {title}
      </h3>

      <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">

        {items.map((item) => (
          <li key={item}>
            <button className="hover:text-primary">
              {item}
            </button>
          </li>
        ))}

      </ul>
    </div>
  );
}

function Stat({ value, label, Icon, color }) {
  return (
    <div className="flex items-center gap-4 border-border sm:border-r sm:px-4 last:border-0">

      <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
        <Icon className={`size-6 ${color}`} />
      </span>

      <div>
        <p className={`text-2xl font-bold ${color}`}>
          {value}
        </p>

        <p className="text-xs text-muted-foreground">
          {label}
        </p>
      </div>

    </div>
  );
}