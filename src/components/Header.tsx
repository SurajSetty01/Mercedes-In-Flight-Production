"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "InFlight Social", href: "/agency" },
  { label: "Digital Studio", href: "/shop" },
  { label: "Fly Girl Social Club", href: "/fly-girl-story" },
  { label: "Podcast", href: "/podcast" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 border-b border-[#DCCFC0] bg-[#F7F4EF] transition-shadow duration-500 ${
          scrolled ? "shadow-sm" : ""
        }`}
      >
        <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-4 sm:px-5 lg:px-6 xl:px-8">
          {/* Logo mark */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 border border-[#D8A7B1] rounded-full flex items-center justify-center shrink-0">
              <span
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-[#1C1C1C] text-sm font-light tracking-[0.1em] leading-none"
              >
                M<span className="text-[0.5rem] align-middle mx-[1px] text-[#D8A7B1]">in</span>F
              </span>
            </div>
            <div className="hidden sm:block">
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-[#1C1C1C] text-lg font-light tracking-[0.14em] leading-none"
              >
                MERCEDES IN FLIGHT
              </p>
              <p
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="text-[#D8A7B1] text-[0.55rem] tracking-[0.32em] mt-1 uppercase"
              >
                Luxury Aviation · Modern Media
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden flex-1 grid-cols-7 items-center gap-2 pl-8 xl:grid 2xl:pl-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
                className="group relative justify-self-center text-center text-[0.6rem] uppercase tracking-[0.16em] text-[#1C1C1C] transition-colors duration-300 hover:text-[#D8A7B1] 2xl:text-[0.64rem] 2xl:tracking-[0.18em]"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#D8A7B1] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
            <Link
              href="/contact"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              className="justify-self-end bg-[#1C1C1C] px-4 py-2.5 text-[0.6rem] uppercase tracking-[0.22em] text-[#F7F4EF] transition-colors duration-300 hover:bg-[#D8A7B1] 2xl:px-5 2xl:text-[0.64rem]"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="xl:hidden text-[#1C1C1C] p-1"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#F7F4EF] flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 + 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-[#1C1C1C] text-3xl font-light tracking-[0.06em] hover:text-[#D8A7B1] transition-colors duration-300 block"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
              >
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                  className="text-[0.65rem] tracking-[0.32em] uppercase text-[#F7F4EF] bg-[#1C1C1C] px-12 py-3.5 mt-2 inline-block hover:bg-[#D8A7B1] transition-colors duration-300"
                >
                  Contact
                </Link>
              </motion.div>
            </div>
            <p
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              className="absolute bottom-10 text-[0.55rem] tracking-[0.32em] text-[#B5A89A] uppercase"
            >
              Quiet Luxury · High Standards · Limitless Possibilities
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
