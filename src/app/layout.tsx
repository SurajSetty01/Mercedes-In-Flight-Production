import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import Header from "@/components/Header";
import { LenisRoot } from "@/components/providers/lenis-root";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mercedes In Flight — Luxury Aviation · Modern Media",
  description:
    "Personal brand, aviation marketing agency, media, podcast, and community hub. Quiet luxury. High standards. Limitless possibilities.",
  openGraph: {
    title: "Mercedes In Flight",
    description: "Luxury Aviation · Modern Media · Purpose Driven",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${cormorant.variable}`}
    >
      <body
        className="overflow-x-hidden bg-[#F7F4EF] antialiased"
        suppressHydrationWarning
      >
        <Header />
        <LenisRoot>{children}</LenisRoot>
      </body>
    </html>
  );
}
