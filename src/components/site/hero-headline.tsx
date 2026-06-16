import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ExternalLink,
  Mail,
  Plane,
  Sparkles,
} from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

export type CTA = {
  label: string;
  href: string;
};

type Tone = "dark" | "light";

const footerSocialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/mercedesinflight" },
  { label: "TikTok", href: "https://www.tiktok.com/@mercedesinflight" },
  { label: "YouTube", href: "https://www.youtube.com/@mercedesinflight" },
  { label: "Linktree", href: "https://linktr.ee/mercedesinflight" },
];

const footerBrandLinks = [
  { label: "About", href: "/about" },
  { label: "InFlight Social", href: "/agency" },
  { label: "Services", href: "/agency#services" },
  { label: "Digital Studio", href: "/shop" },
];

const footerCommunityLinks = [
  { label: "Fly Girl Social Club", href: "/fly-girl-story" },
  { label: "Podcast", href: "/podcast" },
  { label: "Contact", href: "/contact" },
];

export function SectionKicker({
  number,
  label,
  tone = "dark",
}: {
  number: string;
  label: string;
  tone?: Tone;
}) {
  const isLight = tone === "light";

  return (
    <div className="flex items-center gap-3">
      <span
        className={`h-px w-10 ${
          isLight ? "bg-ivory/60" : "bg-rose"
        }`}
      />
      <span
        className={`font-sans text-[0.62rem] font-semibold uppercase tracking-[0.24em] ${
          isLight ? "text-ivory/72" : "text-ink/62"
        }`}
      >
        {number} / {label}
      </span>
    </div>
  );
}

export function TextButton({
  href,
  children,
  variant = "dark",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "dark" | "rose" | "outline" | "light";
  className?: string;
}) {
  const styles = {
    dark: "border-ink bg-ink text-ivory hover:bg-[#2A2927]",
    rose: "border-rose bg-rose text-ink hover:bg-[#C996A1]",
    outline:
      "border-ink/20 bg-transparent text-ink hover:border-rose hover:bg-rose/15",
    light:
      "border-ivory/35 bg-transparent text-ivory hover:border-rose hover:bg-rose/15 hover:text-rose",
  };

  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 border px-5 py-3 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition duration-300 ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
    </Link>
  );
}

export function EditorialImage({
  src,
  alt,
  aspect = "aspect-[3/4]",
  className = "",
  imageClassName = "object-cover",
  caption,
  priority = false,
  sizes = "(min-width: 1024px) 42vw, 720px",
}: {
  src: string;
  alt: string;
  aspect?: string;
  className?: string;
  imageClassName?: string;
  caption?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <figure
      className={`relative min-w-0 max-w-full overflow-hidden border border-champagne bg-champagne ${aspect} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={imageClassName}
      />
      {caption ? (
        <figcaption className="absolute inset-x-3 bottom-3 border border-ivory/55 bg-ink/88 px-4 py-3 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ivory/78 backdrop-blur-sm">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function PortraitStatement({
  src,
  alt,
  label,
  className = "",
  imageClassName = "object-cover",
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute -left-4 -top-4 hidden h-full w-full border border-rose/55 sm:block" />
      <EditorialImage
        src={src}
        alt={alt}
        aspect="aspect-[3/4]"
        imageClassName={imageClassName}
        className="relative"
        sizes="(min-width: 1024px) 34vw, 640px"
      />
      <div className="absolute -bottom-5 right-4 max-w-[14rem] border border-ivory/60 bg-ink px-5 py-4 text-ivory sm:right-6">
        <p className="font-serif text-3xl font-light italic leading-none text-rose">
          {label}
        </p>
        <p className="mt-2 font-sans text-[0.55rem] font-semibold uppercase tracking-[0.24em] text-ivory/66">
          Mercedes in Flight
        </p>
      </div>
    </div>
  );
}

export function StatementCard({
  eyebrow = "Next Step",
  title,
  body,
  primary,
  secondary,
  image,
}: {
  eyebrow?: string;
  title: string;
  body: string;
  primary: CTA;
  secondary?: CTA;
  image?: {
    src: string;
    alt: string;
  };
}) {
  return (
    <section className="bg-ivory px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
      <ScrollReveal className="mx-auto max-w-[1440px]">
        <div className="relative overflow-hidden border border-champagne bg-ink text-ivory">
          <div
            aria-hidden
            className="absolute inset-0 opacity-95"
            style={{
              background:
                "linear-gradient(118deg, #1C1C1C 0%, #1C1C1C 46%, rgba(220,207,192,0.34) 72%, rgba(216,167,177,0.38) 100%)",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, #D8A7B1, #DCCFC0, transparent)",
            }}
          />
          <div className="absolute left-6 top-6 hidden h-28 w-px bg-rose/55 lg:block" />
          <div className="absolute bottom-6 right-6 hidden h-px w-36 bg-ivory/35 lg:block" />

          <div className="relative grid gap-0 lg:grid-cols-[minmax(0,0.72fr)_minmax(18rem,0.28fr)]">
            <div className="px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-16">
              <SectionKicker number="Invitation" label={eyebrow} tone="light" />
              <h2 className="mt-6 max-w-4xl font-serif text-5xl font-light leading-[0.95] text-ivory sm:text-6xl lg:text-7xl">
                {title}
              </h2>
              <p className="mt-7 max-w-2xl text-base leading-8 text-ivory/70">
                {body}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <TextButton href={primary.href} variant="rose">
                  {primary.label}
                </TextButton>
                {secondary ? (
                  <TextButton href={secondary.href} variant="light">
                    {secondary.label}
                  </TextButton>
                ) : null}
              </div>
            </div>

            <div className="relative min-h-80 border-t border-ivory/12 bg-ivory/6 lg:border-l lg:border-t-0">
              {image ? (
                <div className="absolute inset-5">
                  <EditorialImage
                    src={image.src}
                    alt={image.alt}
                    aspect="h-full w-full"
                    imageClassName="object-cover"
                    className="border-ivory/18"
                    sizes="(min-width: 1024px) 28vw, 520px"
                  />
                </div>
              ) : (
                <div className="absolute inset-5 border border-ivory/18 bg-champagne/10" />
              )}
              <div className="absolute inset-x-5 bottom-5 border border-ivory/18 bg-ink/84 px-5 py-4 backdrop-blur-sm">
                <p className="font-serif text-3xl font-light italic leading-none text-rose">
                  Collaborate
                </p>
                <p className="mt-2 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-ivory/68">
                  refined strategy · elevated media
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

function FooterColumn({
  icon,
  label,
  links,
}: {
  icon: ReactNode;
  label: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <div className="flex items-center gap-3 border-b border-champagne pb-3">
        {icon}
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-ink">
          {label}
        </p>
      </div>
      <nav className="mt-5 flex flex-col gap-3" aria-label={`${label} links`}>
        {links.map((item) => {
          const isExternal = item.href.startsWith("http");
          return (
            <Link
              key={item.label}
              href={item.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noreferrer" : undefined}
              className="group inline-flex items-center justify-between gap-3 text-sm text-ink/68 transition hover:text-rose"
            >
              {item.label}
              {isExternal ? (
                <ExternalLink
                  aria-hidden
                  className="size-3.5 opacity-45 transition group-hover:opacity-100"
                  strokeWidth={1.5}
                />
              ) : (
                <ArrowRight
                  aria-hidden
                  className="size-3.5 opacity-45 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                  strokeWidth={1.5}
                />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function SiteFooter({
  label = "Mercedes In Flight",
  title = "Luxury aviation, modern media, purpose driven.",
  body = "Luxury aviation, modern media, community, education, and brand strategy connected through quiet luxury and high standards.",
}: {
  label?: string;
  title?: string;
  body?: string;
}) {
  return (
    <footer className="border-t border-champagne bg-ivory px-4 py-14 text-ink sm:px-6 lg:px-8 lg:py-18">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center gap-4">
              <span className="inline-flex size-14 items-center justify-center rounded-full border border-rose/70 text-center font-serif text-lg font-light leading-none text-ink">
                M
                <span className="mx-0.5 font-sans text-[0.5rem] uppercase text-rose">
                  in
                </span>
                F
              </span>
              <div>
                <p className="font-serif text-3xl font-light uppercase tracking-[0.12em]">
                  {label}
                </p>
                <p className="mt-1 font-sans text-[0.58rem] font-semibold uppercase tracking-[0.3em] text-rose">
                  InFlight Social
                </p>
              </div>
            </Link>

            <p className="mt-7 max-w-md font-serif text-4xl font-light leading-none text-ink sm:text-5xl">
              {title}
            </p>
            <p className="mt-5 max-w-lg text-sm leading-7 text-ink/65">
              {body}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <TextButton href="/contact" variant="rose">
                Work Together
              </TextButton>
              <TextButton href="/agency" variant="outline">
                InFlight Social
              </TextButton>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <FooterColumn
              icon={
                <Sparkles
                  aria-hidden
                  className="size-4 text-rose"
                  strokeWidth={1.5}
                />
              }
              label="Social"
              links={footerSocialLinks}
            />
            <FooterColumn
              icon={
                <Plane
                  aria-hidden
                  className="size-4 text-rose"
                  strokeWidth={1.5}
                />
              }
              label="Brand"
              links={footerBrandLinks}
            />
            <FooterColumn
              icon={
                <Mail
                  aria-hidden
                  className="size-4 text-rose"
                  strokeWidth={1.5}
                />
              }
              label="Connect"
              links={footerCommunityLinks}
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-champagne pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[0.58rem] font-semibold uppercase tracking-[0.26em] text-ink/48">
            Quiet luxury · high standards · limitless possibilities
          </p>
          <p className="font-sans text-xs text-ink/48">
            © {new Date().getFullYear()} Mercedes In Flight. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
