"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EmailSignupCard } from "@/components/site/email-signup-card";
import { SiteFooter, StatementCard } from "@/components/site/hero-headline";

// ─── Brand tokens ───────────────────────────────────────────────────────────
const INK = "#1C1C1C";
const IVORY = "#F7F4EF";
const ROSE = "#D8A7B1";
const CHAMPAGNE = "#DCCFC0";



// ─── Data ───────────────────────────────────────────────────────────────────
const pillars = [
  {
    number: "01",
    title: "Social Media\nManagement",
    body: "Strategic content planning, account management, community engagement, and editorial direction — designed so premium brands maintain a polished, consistent presence across every platform.",
    tag: "Ongoing Retainer",
  },
  {
    number: "02",
    title: "Brand\nPositioning",
    body: "Messaging architecture, visual refinement, tone direction, and digital identity development that transforms vague presence into sharp, recognizable authority.",
    tag: "Strategy Sprint",
  },
  {
    number: "03",
    title: "Creative\nDirection",
    body: "Shoot concepts, visual storytelling, reel scripting, shot lists, and production planning that turn in-cabin moments into aspirational editorial media.",
    tag: "Production",
  },
  {
    number: "04",
    title: "Content\nCreation",
    body: "Short-form video, travel storytelling, brand campaigns, and aviation lifestyle media created for modern digital platforms with a luxury eye.",
    tag: "Creator-Led",
  },
  {
    number: "05",
    title: "Campaign\nLaunches",
    body: "Strategic support for launches, partnerships, activations, and brand moments designed to build awareness, engagement, and lasting recognition.",
    tag: "Activation",
  },
];



const clients = [
  "Private Jet Operators",
  "FBOs & Luxury Terminals",
  "Aviation Founders",
  "Charter Brands",
  "Luxury Hospitality",
  "Wellness & Lifestyle",
];

const testimonials = [
  {
    quote: "The strategy finally made the brand feel as polished online as the experience is in person.",
    author: "Private Aviation Brand Partner",
  },
  {
    quote: "Every detail felt intentional — from visual direction to the way the story showed up across social.",
    author: "Luxury Travel Collaborator",
  },
  {
    quote: "The work brought clarity to our positioning and gave the content a more elevated standard.",
    author: "Founder-Led Service Brand",
  },
];

const stats = [
  { value: "5", label: "Service Tracks" },
  { value: "6+", label: "Client Categories" },
  { value: "3", label: "Content Lanes" },
];

// ─── Helpers ────────────────────────────────────────────────────────────────
function useParallax(value: ReturnType<typeof useScroll>["scrollYProgress"], distance: number) {
  return useTransform(value, [0, 1], [-distance, distance]);
}

// ─── Components ─────────────────────────────────────────────────────────────

function Kicker({ label, tone = "dark" }: { label: string; tone?: "dark" | "light" }) {
  const isLight = tone === "light";
  return (
    <div className="flex items-center gap-3">
      <span
        style={{ background: isLight ? `${IVORY}60` : ROSE }}
        className="h-px w-8 flex-shrink-0"
      />
      <span
        style={{
          fontFamily: "'Montserrat', sans-serif",
          color: isLight ? `${IVORY}90` : `${INK}80`,
          letterSpacing: "0.26em",
          fontSize: "0.58rem",
        }}
        className="font-semibold uppercase"
      >
        {label}
      </span>
    </div>
  );
}

function PremiumButton({
  href,
  children,
  variant = "dark",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "dark" | "rose" | "outline" | "ghost";
}) {
  const styles: Record<string, React.CSSProperties> = {
    dark: { background: INK, color: IVORY, border: `1px solid ${INK}` },
    rose: { background: ROSE, color: INK, border: `1px solid ${ROSE}` },
    outline: { background: "transparent", color: INK, border: `1px solid ${INK}20` },
    ghost: { background: "transparent", color: IVORY, border: `1px solid ${IVORY}30` },
  };

  return (
    <Link
      href={href}
      style={{
        ...styles[variant],
        fontFamily: "'Montserrat', sans-serif",
        fontSize: "0.62rem",
        letterSpacing: "0.2em",
        padding: "0.75rem 1.5rem",
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        textTransform: "uppercase",
        transition: "all 0.3s ease",
        textDecoration: "none",
      }}
      className="group hover:opacity-80"
    >
      <span>{children}</span>
      <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

// ─── SECTION 1: CINEMATIC HERO ───────────────────────────────────────────────
function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useParallax(scrollYProgress, 60);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      style={{ background: INK, minHeight: "100svh", position: "relative", overflow: "hidden" }}
      className="flex flex-col"
    >
      {/* Full-bleed background image with parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0"
      >
        <Image
          src="/image/inflight/IMG_0877.jpg"
          alt="Luxury aviation content direction"
          fill
          priority
          className="object-cover object-center"
          style={{ opacity: 0.22 }}
        />
      </motion.div>

      {/* Gradient overlays for depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, ${INK} 0%, transparent 30%, transparent 60%, ${INK} 100%)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 80% 50%, ${ROSE}14 0%, transparent 60%)`,
          pointerEvents: "none",
        }}
      />

      {/* Decorative grid lines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${IVORY}06 1px, transparent 1px), linear-gradient(90deg, ${IVORY}06 1px, transparent 1px)`,
          backgroundSize: "120px 120px",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <motion.div
        style={{
          y: textY,
          opacity,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
        }}
        className="relative flex flex-col justify-end px-6 pb-20 pt-40 sm:px-10 lg:px-16 lg:pb-28"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Top eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Kicker label="InFlight Social — Premium Aviation Media Agency" tone="light" />
          </motion.div>

          {/* Headline — magazine-scale */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: IVORY,
                fontWeight: 300,
                lineHeight: 0.88,
                letterSpacing: "-0.01em",
              }}
              className="text-[clamp(4rem,10vw,9.5rem)]"
            >
              Where luxury
              <br />
              <em
                style={{ color: ROSE }}
                className="not-italic"
              >
                aviation
              </em>{" "}
              meets
              <br />
              modern media.
            </h1>
          </motion.div>

          {/* Sub-copy + CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
          >
            <p
              style={{
                color: `${IVORY}70`,
                fontFamily: "'Montserrat', sans-serif",
                maxWidth: "38ch",
                lineHeight: 1.9,
                fontSize: "0.9rem",
              }}
            >
              A boutique creative agency for private aviation, luxury travel, and
              founder-led brands. Strategy, content, and presence — executed at the
              level your brand already lives at.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <PremiumButton href="/contact" variant="rose">
                Book an Inquiry
              </PremiumButton>
              <PremiumButton href="#services" variant="ghost">
                Explore Services
              </PremiumButton>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="mt-16 hidden items-center gap-4 lg:flex"
          >
            <div
              style={{ width: 1, height: "3rem", background: `${IVORY}30` }}
              className="animate-pulse"
            />
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: `${IVORY}40`,
                fontSize: "0.55rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                writingMode: "vertical-rl",
              }}
            >
              Scroll
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Stats bar at bottom */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.0 }}
        style={{
          position: "relative",
          borderTop: `1px solid ${IVORY}12`,
          background: `${INK}cc`,
          backdropFilter: "blur(8px)",
        }}
      >
        <div
          className="mx-auto grid max-w-[1440px] grid-cols-3 divide-x px-6 sm:px-10 lg:px-16"
          style={{ borderColor: `${IVORY}12` }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="px-6 py-5 sm:px-10">
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: ROSE,
                  fontSize: "clamp(2rem, 4vw, 3.5rem)",
                  fontWeight: 300,
                  lineHeight: 1,
                  fontStyle: "italic",
                }}
              >
                {stat.value}
              </p>
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: `${IVORY}55`,
                  fontSize: "0.55rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  marginTop: "0.4rem",
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ─── SECTION 2: BRAND STATEMENT / MANIFESTO ─────────────────────────────────
function ManifestoSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const words = [
    "The offline experience", "already feels premium.", "InFlight Social makes",
    "sure the digital one", "does too."
  ];

  return (
    <section
      ref={ref}
      style={{ background: CHAMPAGNE, padding: "clamp(5rem, 12vw, 10rem) 1.5rem" }}
      className="overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Pull quote — oversized, staggered word reveal */}
        <div className="overflow-hidden">
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: INK,
              fontWeight: 300,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
            }}
            className="text-[clamp(2.5rem,6vw,6rem)]"
          >
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: "inline-block", marginRight: "0.3em" }}
              >
                {word}
              </motion.span>
            ))}
          </p>
        </div>

        {/* Three-column value props */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-16 grid gap-px lg:grid-cols-3"
          style={{ background: `${CHAMPAGNE}` }}
        >
          {[
            {
              label: "Aviation-Native",
              body: "Built from firsthand experience inside private aviation. We understand what premium looks, feels, and sounds like — because we've lived it at 40,000 feet.",
            },
            {
              label: "Strategically Elevated",
              body: "Every content decision is rooted in brand clarity. No guesswork, no generic templates — only intentional media that earns its place in the feed.",
            },
            {
              label: "Visually Distinct",
              body: "Aspirational without being inaccessible. Luxury without pretension. The aesthetic standard your brand already sets, finally reflected online.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.8 + i * 0.12 }}
              style={{ background: IVORY, padding: "2.5rem" }}
            >
              <div
                style={{
                  width: "2.5rem",
                  height: "1px",
                  background: ROSE,
                  marginBottom: "1.5rem",
                }}
              />
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: INK,
                  fontSize: "1.75rem",
                  fontWeight: 300,
                  fontStyle: "italic",
                  lineHeight: 1.15,
                  marginBottom: "1rem",
                }}
              >
                {item.label}
              </h3>
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: `${INK}65`,
                  fontSize: "0.82rem",
                  lineHeight: 1.9,
                }}
              >
                {item.body}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Campaign Drop CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16"
        >
          <EmailSignupCard
            eyebrow="Campaign Drop"
            title="A polished dispatch for aviation, media, and brand-building notes."
            body="Join the campaign list for first looks at InFlight Social work, digital releases, podcast launch notes, and upcoming community moments."
          />
        </motion.div>
      </div>
    </section>
  );
}


// ─── SECTION 4: SERVICES — accordion-style editorial list ───────────────────
function ServicesSection() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      ref={ref}
      id="services"
      style={{ background: IVORY }}
      className="px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section header */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <Kicker label="Services — What We Build" />
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: INK,
                fontWeight: 300,
                lineHeight: 0.9,
                marginTop: "1.5rem",
              }}
              className="text-[clamp(3rem,6vw,5.5rem)]"
            >
              Built for brands
              <br />
              where every detail
              <br />
              <em style={{ color: ROSE }}>already matters.</em>
            </h2>
          </div>
          <div>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: `${INK}65`,
                fontSize: "0.88rem",
                lineHeight: 1.9,
                maxWidth: "44ch",
                marginBottom: "2rem",
              }}
            >
              Five core service tracks — each approached with the precision, aesthetics,
              and storytelling fluency that luxury aviation demands.
            </p>
            <PremiumButton href="/contact" variant="dark">
              Work Together
            </PremiumButton>
          </div>
        </div>

        {/* Accordion service list */}
        <div
          style={{ borderTop: `1px solid ${CHAMPAGNE}`, marginTop: "4rem" }}
        >
          {pillars.map((service, i) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              style={{ borderBottom: `1px solid ${CHAMPAGNE}` }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  padding: "2rem 0",
                  display: "grid",
                  gridTemplateColumns: "5rem 1fr auto",
                  alignItems: "center",
                  gap: "1.5rem",
                  cursor: "pointer",
                  background: "transparent",
                  border: "none",
                  textAlign: "left",
                }}
                className="group"
              >
                {/* Number */}
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: open === i ? ROSE : `${INK}35`,
                    fontSize: "clamp(2rem, 3vw, 3rem)",
                    fontWeight: 300,
                    fontStyle: "italic",
                    lineHeight: 1,
                    transition: "color 0.3s",
                  }}
                >
                  {service.number}
                </span>

                {/* Title */}
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: open === i ? INK : `${INK}90`,
                    fontSize: "clamp(1.5rem, 3.5vw, 2.75rem)",
                    fontWeight: 300,
                    lineHeight: 1.1,
                    whiteSpace: "pre-line",
                    transition: "color 0.3s",
                  }}
                >
                  {service.title}
                </span>

                {/* Tag + Arrow */}
                <div className="flex items-center gap-4">
                  <span
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "0.52rem",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: ROSE,
                      padding: "0.3rem 0.7rem",
                      border: `1px solid ${ROSE}40`,
                      display: "none",
                    }}
                    className="sm:inline-block"
                  >
                    {service.tag}
                  </span>
                  <div
                    style={{
                      width: "2.5rem",
                      height: "2.5rem",
                      border: `1px solid ${open === i ? INK : CHAMPAGNE}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.3s",
                      background: open === i ? INK : "transparent",
                      flexShrink: 0,
                    }}
                  >
                    <motion.div
                      animate={{ rotate: open === i ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowRight
                        size={14}
                        strokeWidth={1.5}
                        color={open === i ? IVORY : INK}
                      />
                    </motion.div>
                  </div>
                </div>
              </button>

              {/* Expanded body */}
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <div
                      style={{
                        paddingLeft: "clamp(5rem, 8vw, 8rem)",
                        paddingBottom: "2.5rem",
                        display: "grid",
                        gap: "1.5rem",
                      }}
                      className="lg:grid-cols-2"
                    >
                      <p
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          color: `${INK}68`,
                          fontSize: "0.88rem",
                          lineHeight: 1.9,
                        }}
                      >
                        {service.body}
                      </p>
                      <div className="flex items-start">
                        <PremiumButton href="/contact" variant="outline">
                          Inquire About {service.title.replace("\n", " ")}
                        </PremiumButton>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 5: WHO WE SERVE — horizontal scroll ticker + card grid ─────────
function ClientSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      style={{ background: INK, overflow: "hidden" }}
      className="py-24 lg:py-32"
    >
      {/* Scrolling ticker */}
      <div
        style={{ overflow: "hidden", borderTop: `1px solid ${IVORY}10`, borderBottom: `1px solid ${IVORY}10` }}
        className="py-5 mb-16 lg:mb-24"
      >
        <motion.div
          animate={{ x: [0, "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ display: "flex", gap: "3rem", whiteSpace: "nowrap", width: "max-content" }}
        >
          {[...clients, ...clients, ...clients, ...clients].map((client, i) => (
            <span
              key={i}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: i % 3 === 1 ? ROSE : `${IVORY}45`,
                fontSize: "clamp(1.2rem, 2.5vw, 2rem)",
                fontWeight: 300,
                fontStyle: "italic",
              }}
            >
              {client}
              <span style={{ color: `${IVORY}20`, marginLeft: "3rem" }}>·</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Main content */}
      <div className="px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <Kicker label="Who We Serve" tone="light" />
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: IVORY,
                  fontWeight: 300,
                  lineHeight: 0.9,
                  marginTop: "1.5rem",
                }}
                className="text-[clamp(3rem,6vw,5.5rem)]"
              >
                Premium
                <br />
                categories with
                <br />
                <em style={{ color: ROSE }}>a visual standard.</em>
              </h2>
              <p
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  color: `${IVORY}60`,
                  fontSize: "0.85rem",
                  lineHeight: 1.9,
                  marginTop: "1.5rem",
                  maxWidth: "38ch",
                }}
              >
                InFlight Social is built for industries where experience already
                exceeds expectation — and where the digital presence needs to match.
              </p>
              <div style={{ marginTop: "2.5rem" }}>
                <PremiumButton href="/contact" variant="rose">
                  See If We&apos;re a Fit
                </PremiumButton>
              </div>
            </div>

            {/* Client category grid */}
            <div className="grid grid-cols-2 gap-px" style={{ background: `${IVORY}08` }}>
              {clients.map((client, i) => (
                <motion.div
                  key={client}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.08 }}
                  style={{
                    background: INK,
                    padding: "2rem 1.5rem",
                    position: "relative",
                    overflow: "hidden",
                    cursor: "default",
                  }}
                  className="group"
                  whileHover={{ background: `${ROSE}10` }}
                >
                  <div
                    style={{
                      width: "1.5rem",
                      height: "1px",
                      background: ROSE,
                      marginBottom: "1.2rem",
                      transition: "width 0.3s",
                    }}
                    className="group-hover:w-10"
                  />
                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: IVORY,
                      fontSize: "clamp(1rem, 2vw, 1.4rem)",
                      fontWeight: 300,
                      lineHeight: 1.3,
                      display: "block",
                    }}
                  >
                    {client}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      color: `${IVORY}30`,
                      fontSize: "0.5rem",
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      display: "block",
                      marginTop: "0.5rem",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SECTION 6: TESTIMONIALS — stacked quote display ────────────────────────
function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={ref}
      style={{ background: CHAMPAGNE, overflow: "hidden" }}
      className="py-24 px-6 sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          {/* Left: section label + dots */}
          <div>
            <Kicker label="Client Notes" />
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: INK,
                fontWeight: 300,
                lineHeight: 0.9,
                marginTop: "1.5rem",
              }}
              className="text-[clamp(3rem,5vw,5rem)]"
            >
              Results that
              <br />
              <em style={{ color: ROSE }}>speak quietly.</em>
            </h2>

            {/* Navigation dots */}
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "3rem" }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  style={{
                    width: i === active ? "2.5rem" : "0.6rem",
                    height: "0.6rem",
                    background: i === active ? INK : `${INK}30`,
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.4s ease",
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>

            {/* Counter */}
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                color: `${INK}45`,
                fontSize: "0.58rem",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                marginTop: "1rem",
              }}
            >
              {String(active + 1).padStart(2, "0")} of {String(testimonials.length).padStart(2, "0")}
            </p>
          </div>

          {/* Right: rotating quote */}
          <div style={{ position: "relative", minHeight: "16rem" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: IVORY,
                  padding: "3rem",
                  position: "relative",
                }}
              >
                {/* Opening quote mark */}
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: ROSE,
                    fontSize: "6rem",
                    lineHeight: 0.5,
                    display: "block",
                    marginBottom: "1rem",
                    fontWeight: 300,
                  }}
                >
                  &quot;
                </span>

                <blockquote
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: INK,
                    fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                    fontWeight: 300,
                    fontStyle: "italic",
                    lineHeight: 1.3,
                  }}
                >
                  {testimonials[active].quote}
                </blockquote>

                <figcaption
                  style={{
                    marginTop: "2rem",
                    paddingTop: "1.5rem",
                    borderTop: `1px solid ${CHAMPAGNE}`,
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "0.58rem",
                    letterSpacing: "0.24em",
                    color: `${INK}55`,
                    textTransform: "uppercase",
                  }}
                >
                  {testimonials[active].author}
                </figcaption>

                {/* Corner accent */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "-1px",
                    right: "-1px",
                    width: "3rem",
                    height: "3rem",
                    background: ROSE,
                    opacity: 0.4,
                  }}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── MAIN PAGE EXPORT ────────────────────────────────────────────────────────
export default function InflightSocialPage() {
  return (
    <div
      style={{ minHeight: "100svh", background: IVORY }}
      className="overflow-x-hidden"
    >
      <HeroSection />
      <ManifestoSection />
      <ServicesSection />
      <ClientSection />
      <TestimonialsSection />
      <StatementCard
        eyebrow="Start the Conversation"
        title="Ready to elevate your digital presence?"
        body="Every InFlight Social engagement starts with a clear inquiry. Share your brand, your goals, and the standard you hold — we'll handle the rest."
        primary={{ label: "Book An Inquiry", href: "/contact" }}
        image={{
          src: "/image/inflight/cta.jpg",
          alt: "Premium brand collaboration",
        }}
      />
      <SiteFooter
        label="InFlight Social"
        title="Premium digital direction for brands that expect polish."
        body="Strategic social media management, creative direction, and brand positioning for private aviation and luxury lifestyle brands."
      />
    </div>
  );
}
