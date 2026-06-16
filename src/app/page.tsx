import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Camera,
  Download,
  Mic,
  Plane,
  Play,
  Sparkles,
  Users,
  Video,
} from "lucide-react";
import { HeroSection } from "@/components/landing/hero-section";
import { MotionSection } from "@/components/motion/scroll-reveal";
import { EmailSignupCard } from "@/components/site/email-signup-card";
import { SiteFooter, StatementCard } from "@/components/site/hero-headline";

const portalLinks = [
  {
    number: "01",
    title: "About",
    href: "/about",
    note: "The woman behind the brand",
  },
  {
    number: "02",
    title: "InFlight Social",
    href: "/agency",
    note: "Luxury aviation strategy",
  },
  {
    number: "03",
    title: "Digital Studio",
    href: "/shop",
    note: "Resources for elevated routines",
  },
  {
    number: "04",
    title: "Fly Girl Social Club",
    href: "/fly-girl-story",
    note: "Women in aviation community",
  },
  {
    number: "05",
    title: "Podcast",
    href: "/podcast",
    note: "Type 1 Meets Type A",
  },
];

const agencyServices = [
  {
    title: "Social Media Management",
    body: "Content strategy, editorial planning, community management, and elevated digital storytelling designed for private aviation, hospitality, and luxury lifestyle brands.",
  },
  {
    title: "Brand Positioning",
    body: "Messaging, visual direction, tone development, and digital refinement that help aviation and luxury brands feel distinctive, polished, and instantly recognizable.",
  },
  {
    title: "Creative Direction",
    body: "Shoot concepts, reel scripting, shot lists, and creator-led production plans that transform aircraft, destinations, and client experience into aspirational content.",
  },
  {
    title: "Campaign Launches",
    body: "Strategic campaign development for new offerings, partnerships, events, and brand launches - designed to build visibility, engagement, and momentum online.",
  },
];

const agencyClients = [
  "Private jet operators",
  "FBOs & luxury terminals",
  "Aviation founders & executives",
  "Private aviation service brands",
  "Luxury hospitality & travel brands",
  "Lifestyle and wellness brands",
];

const profileHighlights = [
  {
    icon: Plane,
    title: "Corporate aviation",
    body: "A refined eye for private aviation, elevated service, and the quiet details that shape luxury travel experiences.",
  },
  {
    icon: Camera,
    title: "Content creator",
    body: "Modern media, visual storytelling, and aviation lifestyle content built with polish, intention, and connection.",
  },
  {
    icon: Sparkles,
    title: "Brand strategy & social media",
    body: "Strategic direction for founders and luxury brands that need a digital presence with clarity, beauty, and standards.",
  },
];

const profileOffers = [
  "Corporate aviation",
  "Content creator",
  "Brand strategy & social media",
];

const mediaChannels = [
  {
    icon: Download,
    title: "Digital Downloads",
    body: "Downloadable tools and resources for creators, aviation professionals, founders, and ambitious women building elevated brands.",
  },
  {
    icon: Video,
    title: "Courses & Programs",
    body: "Future education and guided programs for digital strategy, personal branding, aviation media, and elevated entrepreneurship.",
  },
  {
    icon: Mic,
    title: "Podcast & Media",
    body: "Curated media, conversations, and educational content for the modern aviation and lifestyle space.",
  },
  {
    icon: Play,
    title: "Social Platforms",
    body: "Social channels and creator-led platforms built to inspire connection, visibility, and refined digital storytelling.",
  },
];

const downloads = [
  {
    label: "Resource",
    title: "Digital Downloads",
    price: "Soon",
  },
  {
    label: "Education",
    title: "Courses & Programs",
    price: "Waitlist",
  },
  {
    label: "Media",
    title: "Podcast & Social Resources",
    price: "Soon",
  },
];

const clubPillars = [
  {
    title: "Curated Events",
    body: "Private dinners, hangar socials, networking experiences, and intimate gatherings designed to foster genuine connection within aviation and luxury business.",
  },
  {
    title: "Mentorship & Connection",
    body: "A growing network for pilots, flight attendants, founders, marketers, brokers, creatives, and women building their place within the aviation industry.",
  },
  {
    title: "Elevated Experiences",
    body: "Intentional hospitality, beautiful spaces, thoughtful details, and brand partnerships that make networking feel inspiring instead of transactional.",
  },
];

const podcastThemes = [
  "Type 1 diabetes & modern wellness",
  "Entrepreneurship & personal branding",
  "Aviation & founder life",
  "Discipline without burnout",
  "Identity beyond achievement",
  "Real conversations & lessons learned",
];

function SectionKicker({
  number,
  label,
  tone = "dark",
}: {
  number: string;
  label: string;
  tone?: "dark" | "light";
}) {
  const lineColor = tone === "light" ? "bg-ivory/60" : "bg-rose";
  const textColor = tone === "light" ? "text-ivory/75" : "text-ink/65";

  return (
    <div className="flex items-center gap-3">
      <span className={`h-px w-8 ${lineColor}`} />
      <span className={`font-sans text-xs font-semibold uppercase ${textColor}`}>
        {number} / {label}
      </span>
    </div>
  );
}

function TextButton({
  href,
  children,
  variant = "dark",
}: {
  href: string;
  children: ReactNode;
  variant?: "dark" | "rose" | "outline" | "light";
}) {
  const styles = {
    dark: "bg-ink text-ivory border-ink hover:bg-ink/85",
    rose: "bg-rose text-ink border-rose hover:bg-rose/80",
    outline: "border-ink/20 text-ink hover:border-rose hover:bg-rose/15",
    light: "border-ivory/35 text-ivory hover:border-rose hover:bg-rose/15",
  };

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-[2px] border px-5 py-3 font-sans text-sm font-semibold uppercase transition ${styles[variant]}`}
    >
      {children}
      <ArrowRight aria-hidden className="size-4" strokeWidth={1.5} />
    </Link>
  );
}

function ImagePanel({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2px] border border-ink/10 bg-champagne ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 50vw, 720px"
        className="object-cover"
      />
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-ivory text-ink">
      <main>
        <HeroSection />

        <MotionSection
          className="border-y border-champagne bg-ivory px-4 py-8 sm:px-6 lg:px-8"
          aria-label="Site sections"
        >
          <div className="mx-auto grid max-w-[1440px] gap-px bg-champagne md:grid-cols-3 xl:grid-cols-5">
            {portalLinks.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                className="group min-h-32 bg-ivory p-5 text-ink transition duration-300 hover:bg-rose"
              >
                <p className="font-serif text-4xl italic leading-none text-rose group-hover:text-ink">
                  {item.number}
                </p>
                <p className="mt-3 font-sans text-sm font-semibold uppercase tracking-[0.12em]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-5 text-ink/60 group-hover:text-ink/75">
                  {item.note}
                </p>
              </Link>
            ))}
          </div>
        </MotionSection>

        <MotionSection className="bg-ivory px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1440px]">
            <EmailSignupCard
              eyebrow="Campaign Drop"
              title="A polished dispatch for aviation, media, and brand-building notes."
              body="Join the campaign list for first looks at InFlight Social work, digital releases, podcast launch notes, and upcoming community moments."
            />
          </div>
        </MotionSection>

        <MotionSection
          id="about"
          aria-labelledby="about-heading"
          className="bg-champagne px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:mx-0">
                <div className="absolute -left-4 -top-4 hidden h-full w-full border border-rose/55 sm:block" />
                <div className="relative aspect-[4/5] overflow-hidden border border-ink/10 bg-ivory/35">
                  <Image
                    src="/image/home/about.jpeg"
                    alt="Mercedes White seated by a private jet and tying a flight scarf"
                    fill
                    sizes="(min-width: 1024px) 34vw, 640px"
                    className="object-cover object-[52%_44%]"
                  />
                </div>
                <div className="absolute bottom-5 right-5 border border-ivory/55 bg-ink px-5 py-4 text-ivory shadow-sm">
                  <p className="font-serif text-3xl font-light italic leading-none text-rose">
                    Mercedes White
                  </p>
                  <p className="mt-2 font-sans text-[0.56rem] font-semibold uppercase tracking-[0.24em] text-ivory/70">
                    Aviation - media - community
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionKicker number="01" label="About" />
              <h2
                id="about-heading"
                className="mt-5 max-w-3xl font-serif text-5xl font-light leading-none text-ink sm:text-6xl"
              >
                The woman behind the brand.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-ink/72">
                Mercedes White blends the world of private aviation with modern
                media, bringing a refined eye for luxury, storytelling, and
                elevated experiences into every brand she builds. From life in
                corporate aviation to content creation and digital strategy, her
                work is rooted in intentionality, aesthetics, and connection.
              </p>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {profileHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article
                      key={item.title}
                      className="border border-ink/10 bg-ivory/45 p-5"
                    >
                      <Icon
                        aria-hidden
                        className="size-5 text-rose"
                        strokeWidth={1.5}
                      />
                      <h3 className="mt-4 font-serif text-2xl font-light leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-ink/65">
                        {item.body}
                      </p>
                    </article>
                  );
                })}
              </div>

              <div className="mt-8 grid gap-6 border-t border-ink/10 pt-7 md:grid-cols-[0.9fr_1.1fr] md:items-end">
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-ink/58">
                    Core focus
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {profileOffers.map((offer) => (
                      <span
                        key={offer}
                        className="border border-ink/10 bg-rose/20 px-3 py-2 text-xs font-medium text-ink/72"
                      >
                        {offer}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 md:justify-end">
                  <TextButton href="/about" variant="dark">
                    ABOUT MERCEDES
                  </TextButton>
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        <MotionSection
          id="agency"
          aria-labelledby="agency-heading"
          className="bg-ivory px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <SectionKicker number="02" label="InFlight Social" />
                <h2
                  id="agency-heading"
                  className="mt-5 font-serif text-5xl font-light leading-none text-ink sm:text-6xl"
                >
                  Strategy for aviation brands that need to feel expensive
                  online.
                </h2>
                <p className="mt-6 max-w-lg text-base leading-8 text-ink/70">
                  InFlight Social is a boutique creative agency specializing in
                  luxury aviation, travel, hospitality, and founder-led brands.
                  Through elevated content, strategic storytelling, and modern
                  media, we help brands create a digital presence that feels
                  polished, aspirational, and impossible to overlook.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <TextButton href="/contact" variant="dark">
                    BOOK AN INQUIRY
                  </TextButton>
                  <TextButton href="/agency" variant="rose">
                    VIEW INFLIGHT SOCIAL
                  </TextButton>
                </div>

                <div className="mt-10 border border-rose/45 bg-rose/18 p-6">
                  <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ink/58">
                    Now positioning
                  </p>
                  <p className="mt-4 font-serif text-4xl font-light italic leading-tight text-ink">
                    Premium aviation brands for a sharper digital first
                    impression.
                  </p>
                  <p className="mt-4 text-sm leading-7 text-ink/66">
                    Strategy, content lanes, and creative direction built to
                    make the brand feel as elevated online as it does in person.
                  </p>
                </div>

                <p className="mt-10 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-ink/58">
                  We specialize in:
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {agencyClients.map((client) => (
                    <span
                      key={client}
                      className="rounded-[2px] border border-[#DCCFC0] bg-champagne/45 px-3 py-3 text-sm text-ink/70"
                    >
                      {client}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <ImagePanel
                  src="/image/home/inflight.jpg"
                  alt="Luxury FBO lounge with a private jet outside and a tablet for aviation brand strategy"
                  className="aspect-[16/10]"
                />
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {agencyServices.map((service, index) => (
                    <article
                      key={service.title}
                      className="rounded-[2px] border border-[#DCCFC0] bg-ivory p-6"
                    >
                      <p className="font-serif text-3xl italic text-rose">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-3 font-serif text-2xl font-light text-ink">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-ink/65">
                        {service.body}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </MotionSection>

        <MotionSection
          id="studio"
          aria-labelledby="studio-heading"
          className="bg-champagne px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <ImagePanel
                  src="/image/home/digital_studio.jpg"
                  alt="Creator media setup in a private aviation lounge with a jet visible through the window"
                  className="aspect-[4/5]"
                />
              </div>
              <div className="order-1 lg:order-2 lg:col-span-6">
                <SectionKicker number="03" label="The Digital Studio" />
                <h2
                  id="studio-heading"
                  className="mt-5 font-serif text-5xl font-light leading-none text-ink sm:text-6xl"
                >
                  Media, education, and digital resources designed for the
                  modern aviation and lifestyle space.
                </h2>
                <p className="mt-6 max-w-xl text-base leading-8 text-ink/70">
                  A growing collection of educational tools, curated media,
                  downloadable resources, and future programs built to inspire
                  creators, founders, aviation professionals, and ambitious
                  women building elevated lives and brands.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {mediaChannels.map((channel) => {
                    const Icon = channel.icon;
                    return (
                      <article
                        key={channel.title}
                        className="rounded-[2px] border border-ink/10 bg-ivory/70 p-5"
                      >
                        <Icon
                          aria-hidden
                          className="size-5 text-rose"
                          strokeWidth={1.5}
                        />
                        <h3 className="mt-4 font-serif text-2xl font-light">
                          {channel.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-ink/65">
                          {channel.body}
                        </p>
                      </article>
                    );
                  })}
                </div>
                <div className="mt-8">
                  <TextButton href="/shop" variant="dark">
                    SHOP DIGITAL PRODUCTS
                  </TextButton>
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {downloads.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[2px] border border-ink/10 bg-ivory p-6"
                >
                  <p className="text-xs font-semibold uppercase text-rose">
                    {item.label}
                  </p>
                  <h3 className="mt-4 min-h-16 font-serif text-2xl font-light">
                    {item.title}
                  </h3>
                  <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-5">
                    <span className="font-serif text-3xl italic">
                      {item.price}
                    </span>
                    <Link
                      href="/shop"
                      className="inline-flex size-11 items-center justify-center rounded-[2px] border border-ink/15 text-ink transition hover:border-rose hover:bg-rose/20"
                      aria-label={`Shop ${item.title}`}
                    >
                      <ArrowRight
                        aria-hidden
                        className="size-4"
                        strokeWidth={1.5}
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12">
              <EmailSignupCard
                eyebrow="Email Campaign"
                title="Get first access to the next digital release."
                body="Join the list for elevated resources, launch updates, and behind-the-scenes strategy notes from Mercedes in Flight."
              />
            </div>
          </div>
        </MotionSection>

        <MotionSection
          id="fly-girl"
          aria-labelledby="fly-girl-heading"
          className="bg-ivory px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <SectionKicker number="04" label="Fly Girl Social Club" />
                <h2
                  id="fly-girl-heading"
                  className="mt-5 font-serif text-5xl font-light leading-none text-ink sm:text-6xl"
                >
                  A modern community for women in and around aviation.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base leading-8 text-ink/70">
                  Fly Girl Social Club brings together women across aviation,
                  business, media, and luxury hospitality through curated events,
                  meaningful connection, and elevated experiences designed to
                  make the industry feel more welcoming, connected, and
                  collaborative.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <TextButton href="/fly-girl-story" variant="rose">
                    OUR STORY
                  </TextButton>
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-12">
              <ImagePanel
                src="/image/home/fly_girl.jpg"
                alt="Women in aviation gathered in an elegant private hangar near a private jet"
                className="aspect-[16/9] lg:col-span-8"
              />
              <aside className="rounded-[2px] border border-ink/10 bg-rose/25 p-6 lg:col-span-4">
                <Users aria-hidden className="size-6 text-rose" strokeWidth={1.5} />
                <p className="mt-6 font-serif text-3xl font-light italic leading-tight">
                  &quot;Altitude is not only where you fly - it&apos;s the company
                  you keep.&quot;
                </p>
                <p className="mt-6 text-sm leading-7 text-ink/65">
                  The club begins with thoughtfully curated events and continues
                  through mentorship, industry connections, community
                  experiences, and conversations centered around the women
                  shaping modern aviation.
                </p>
              </aside>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {clubPillars.map((pillar, index) => (
                <article
                  key={pillar.title}
                  className="rounded-[2px] border border-ink/10 bg-champagne/45 p-6"
                >
                  <p className="font-serif text-3xl italic text-rose">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-serif text-2xl font-light">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-ink/65">
                    {pillar.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </MotionSection>

        <MotionSection
          id="podcast"
          aria-labelledby="podcast-heading"
          className="bg-ink px-4 py-20 text-ivory sm:px-6 lg:px-8 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <SectionKicker number="05" label="Type 1 Meets Type A" tone="light" />
                <h2
                  id="podcast-heading"
                  className="mt-5 font-serif text-5xl font-light leading-none text-ivory sm:text-6xl"
                >
                  High standards, real life, and the story in between.
                </h2>
                <p className="mt-6 text-base leading-8 text-ivory/70">
                  Type 1 Meets Type A explores the intersection of
                  entrepreneurship, autoimmune life, aviation, discipline,
                  personal growth, and the realities of building a modern life
                  and brand with intention.
                </p>
                <p className="mt-5 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-rose">
                  Coming soon.
                </p>
                <p className="mt-5 text-sm leading-7 text-ivory/65">
                  Created for the women balancing ambition, wellness, high
                  standards, and real life - while learning how to build success
                  in a way that still feels grounded, healthy, and authentic.
                </p>
              </div>

              <div className="lg:col-span-7">
                <ImagePanel
                  src="/image/home/podcast.png"
                  alt="Podcast microphones in an aviation lounge studio with a private jet outside"
                  className="aspect-[16/10] border-ivory/15"
                />
              </div>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-center border border-ivory/15 bg-ivory/8 p-7 lg:col-span-4">
                <Mic aria-hidden className="size-6 text-rose" strokeWidth={1.5} />
                <h3 className="mt-5 font-serif text-4xl font-light italic leading-tight">
                  Coming soon
                </h3>
                <p className="mt-4 text-sm leading-7 text-ivory/65">
                  Real conversations, lessons learned, and thoughtful reflections
                  for women building ambitious lives with intention.
                </p>
                <div className="mt-7">
                  <TextButton href="/podcast#guest-application" variant="rose">
                    APPLY TO BE A GUEST SPEAKER
                  </TextButton>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2 lg:col-span-8">
                <p className="md:col-span-2 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-rose">
                  Podcast topics include:
                </p>
                {podcastThemes.map((theme, index) => (
                  <div
                    key={theme}
                    className="grid min-h-28 grid-cols-[4rem_1fr] border border-ivory/15 bg-ivory/8"
                  >
                    <span className="flex items-center justify-center border-r border-ivory/15 font-serif text-4xl italic text-rose">
                      {index + 1}
                    </span>
                    <span className="flex items-center px-5 text-sm leading-6 text-ivory/75">
                      {theme}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionSection>

        <StatementCard
          eyebrow="Work Together"
          title="A premium invitation to build something intentional."
          body="Whether through aviation media, brand strategy, digital resources, curated events, or thoughtful partnerships, Mercedes in Flight creates elevated experiences that feel polished, personal, and built to last."
          primary={{ label: "Start the Conversation", href: "/contact" }}
          secondary={{ label: "View Services", href: "/agency#services" }}
          image={{
            src: "/image/home/cta.jpg",
            alt: "Private jet exterior and Mercedes at golden hour",
          }}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
