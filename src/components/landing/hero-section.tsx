"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedCTAButton } from "@/components/landing/animated-cta-button";

/** Matches `Header` bar height (`h-20` = 5rem). */
const heroVisuals = [
  {
    src: "/image/home/IMG_6931.jpg",
    alt: "Mercedes in a neutral suit standing beside a private jet at golden hour",
  },
  {
    src: "/image/home/IMG_0877.jpg",
    alt: "Mercedes seated inside a private jet cabin as a corporate flight attendant",
  },
];

/* Extracted from Landing page/page.tsx — HERO block only */
export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative min-h-[92dvh] overflow-hidden bg-[#F7F4EF] pt-20 text-[#1C1C1C]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-20 h-px bg-[#DCCFC0]" />

      <div className="mx-auto grid min-h-[calc(92dvh-5rem)] w-full max-w-[1440px] gap-8 px-5 py-8 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:px-8 lg:py-10 xl:gap-14">
        {/* Hero copy — separated from imagery for a cleaner editorial read. */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex h-full flex-col justify-center"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.35em" }}
            transition={{ duration: 1.1, delay: 0.2 }}
            className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.35em] text-[#B5A89A]"
          >
            Luxury Aviation · Modern Media · Purpose Driven
          </motion.p>

          <motion.h1
            id="home-heading"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontFamily: "var(--font-cormorant), 'Cormorant Garamond', serif" }}
            className="mt-7 max-w-[12ch] text-[clamp(4.1rem,8.6vw,8.4rem)] font-light leading-[0.9] text-[#1C1C1C]"
          >
            <span>Mercedes</span>
            <br />
            <span className="italic text-[#D8A7B1]">in Flight</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl font-sans text-[0.86rem] font-medium leading-8 tracking-[0.14em] text-[#1C1C1C]/75"
          >
            Aviation marketing agency · media personality · community builder.
            <br />
            Where the runway meets the digital age.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-10 flex flex-col flex-wrap items-start gap-4 sm:flex-row"
          >
            <div className="flex w-full sm:w-auto">
              <AnimatedCTAButton
                label="WORK WITH ME"
                href="/agency"
                variant="rose"
                size="md"
                icon="plane"
              />
            </div>
            <div className="flex w-full sm:w-auto">
              <AnimatedCTAButton
                label="EXPLORE THE BRAND"
                href="/about"
                variant="inkRose"
                size="md"
                icon="arrow"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-10 flex max-w-lg items-center gap-4 border-t border-[#DCCFC0] pt-5"
          >
            <span className="h-px w-10 bg-[#D8A7B1]" />
            <p className="font-sans text-[0.58rem] font-semibold uppercase tracking-[0.28em] text-[#B5A89A]">
              Quiet luxury · high standards · limitless possibilities
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 min-h-[34rem] w-full lg:min-h-[45rem]"
        >
          <div className="absolute right-0 top-4 h-[calc(100%-2rem)] w-[78%] border border-[#DCCFC0] bg-[#DCCFC0]/28" />
          <div className="absolute right-4 top-0 h-full w-[76%] overflow-hidden border border-[#DCCFC0] bg-[#DCCFC0] shadow-[0_24px_70px_rgba(28,28,28,0.10)] sm:right-6">
            <Image
              src={heroVisuals[0].src}
              alt={heroVisuals[0].alt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 82vw"
              className="object-cover object-[48%_42%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#1C1C1C]/48 via-[#1C1C1C]/10 to-transparent" />
          </div>

          <div className="absolute left-0 top-16 aspect-[4/5] w-[48%] overflow-hidden border border-[#F7F4EF] bg-[#DCCFC0] shadow-[0_22px_55px_rgba(28,28,28,0.16)] sm:top-20 sm:w-[44%]">
            <Image
              src={heroVisuals[1].src}
              alt={heroVisuals[1].alt}
              fill
              priority
              sizes="(min-width: 1024px) 24vw, (min-width: 640px) 38vw, 52vw"
              className="object-cover object-[54%_45%]"
            />
          </div>

          <div className="absolute bottom-8 left-6 max-w-[17rem] border border-[#DCCFC0]/75 bg-[#1C1C1C]/94 px-5 py-5 text-[#F7F4EF] shadow-[0_18px_45px_rgba(28,28,28,0.18)] backdrop-blur-sm sm:left-10">
            <p className="font-serif text-3xl font-light italic leading-none text-[#D8A7B1]">
              Luxury Visibility
            </p>
            <p className="mt-3 font-sans text-[0.58rem] font-semibold uppercase leading-5 tracking-[0.24em] text-[#F7F4EF]/75">
              Strategy, content, and brand presence built for premium attention.
            </p>
          </div>

          <div className="absolute right-8 top-8 hidden w-36 border border-[#DCCFC0] bg-[#F7F4EF]/86 px-4 py-5 backdrop-blur-sm sm:block">
            <p className="font-sans text-[0.55rem] font-semibold uppercase tracking-[0.28em] text-[#B5A89A]">
              Built across
            </p>
            <div className="mt-5 space-y-4">
              <div>
                <p className="font-serif text-3xl font-light italic leading-none text-[#D8A7B1]">
                  Agency
                </p>
              </div>
              <div className="border-t border-[#DCCFC0] pt-4">
                <p className="font-serif text-3xl font-light italic leading-none text-[#D8A7B1]">
                  Community
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
