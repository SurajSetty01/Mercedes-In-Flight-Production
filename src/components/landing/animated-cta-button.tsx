"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

/**
 * Port of `buttons/AnimatedCTAButton.jsx` — hero CTA only.
 * Work With Me (rose) · Explore The Brand (ink + rose text)
 */

const VARIANTS = {
  rose: {
    bg: "#D8A7B1",
    text: "#1C1C1C",
    hoverBg: "#c4929c",
    ripple: "rgba(255,255,255,0.35)",
    border: "transparent",
  },
  dark: {
    bg: "#1C1C1C",
    text: "#F7F4EF",
    hoverBg: "#2e2e2e",
    ripple: "rgba(216,167,177,0.4)",
    border: "transparent",
  },
  /** Solid black button, dusty rose label - hero "Explore The Brand". */
  inkRose: {
    bg: "#1C1C1C",
    text: "#D8A7B1",
    hoverBg: "#2e2e2e",
    ripple: "rgba(216,167,177,0.35)",
    border: "#1C1C1C",
  },
  ghost: {
    bg: "transparent",
    text: "#D8A7B1",
    hoverBg: "rgba(216,167,177,0.08)",
    ripple: "rgba(216,167,177,0.25)",
    border: "#D8A7B1",
  },
} as const;

export type AnimatedCTAVariant = keyof typeof VARIANTS;

const SIZES = {
  sm: {
    padding: "0.6rem 1.4rem",
    fontSize: "0.62rem",
    letterSpacing: "0.22em",
    gap: "0.45rem",
    iconSize: 12,
  },
  md: {
    padding: "0.85rem 2.1rem",
    fontSize: "0.7rem",
    letterSpacing: "0.22em",
    gap: "0.55rem",
    iconSize: 14,
  },
  lg: {
    padding: "1.05rem 2.8rem",
    fontSize: "0.78rem",
    letterSpacing: "0.24em",
    gap: "0.65rem",
    iconSize: 16,
  },
} as const;

type SizeKey = keyof typeof SIZES;

function ArrowRightIcon({ size = 14, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <motion.path
        d="M5 12h14M12 5l7 7-7 7"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlaneIcon({ size = 14, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z"
        fill={color}
      />
    </svg>
  );
}

const MotionLink = motion.create(Link);

type AnimatedCTAButtonProps = {
  label?: string;
  href?: string;
  variant?: AnimatedCTAVariant;
  size?: SizeKey;
  icon?: "arrow" | "plane" | "none";
  onClick?: (e: React.MouseEvent) => void;
};

export function AnimatedCTAButton({
  label = "WORK WITH ME",
  href = "#",
  variant = "rose",
  size = "md",
  icon = "arrow",
  onClick,
}: AnimatedCTAButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [hovered, setHovered] = useState(false);

  const v = VARIANTS[variant] ?? VARIANTS.rose;
  const s = SIZES[size] ?? SIZES.md;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-20, 20], [4, -4]);
  const rotateY = useTransform(x, [-60, 60], [-5, 5]);
  const springX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  function handleMouseMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setHovered(false);
  }

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      const rippleX = e.clientX - rect.left;
      const rippleY = e.clientY - rect.top;
      const id = Date.now();
      setRipples((r) => [...r, { id, x: rippleX, y: rippleY }]);
      setTimeout(() => setRipples((r) => r.filter((rp) => rp.id !== id)), 700);
    }

    if (href.startsWith("#")) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", href);
      }
    }

    onClick?.(e);
  }

  const sharedStyle: React.CSSProperties = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    gap: s.gap,
    padding: s.padding,
    fontSize: s.fontSize,
    letterSpacing: s.letterSpacing,
    textTransform: "uppercase",
    fontWeight: 500,
    fontFamily: "var(--font-montserrat), 'Montserrat', 'Inter', ui-sans-serif, system-ui, sans-serif",
    background: hovered ? v.hoverBg : v.bg,
    color: v.text,
    border: `1px solid ${v.border}`,
    cursor: "pointer",
    textDecoration: "none",
    overflow: "hidden",
    transition: "background 0.3s ease",
    outline: "none",
    WebkitFontSmoothing: "antialiased",
  };

  const inner = (
    <>
      <motion.span
        aria-hidden="true"
        initial={{ x: "-110%" }}
        animate={{ x: hovered ? "110%" : "-110%" }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.22) 50%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      {ripples.map((rp) => (
        <motion.span
          key={rp.id}
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0.6 }}
          animate={{ scale: 8, opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          style={{
            position: "absolute",
            left: rp.x,
            top: rp.y,
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: v.ripple,
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }}
        />
      ))}

      <span style={{ position: "relative", zIndex: 1 }}>{label}</span>

      {icon !== "none" && (
        <motion.span
          animate={{ x: hovered ? 4 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center" }}
        >
          {icon === "plane" ? (
            <PlaneIcon size={s.iconSize} color={v.text} />
          ) : (
            <ArrowRightIcon size={s.iconSize} color={v.text} />
          )}
        </motion.span>
      )}
    </>
  );

  return (
    <motion.div
      style={{
        perspective: 600,
        display: "inline-block",
        fontFamily: "var(--font-montserrat), 'Montserrat', sans-serif",
      }}
    >
      <motion.div style={{ rotateX: springX, rotateY: springY }}>
        <MotionLink
          ref={ref}
          href={href}
          onClick={handleClick}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={handleMouseLeave}
          style={sharedStyle}
          aria-label={label}
        >
          {inner}
        </MotionLink>
      </motion.div>
    </motion.div>
  );
}
