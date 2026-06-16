import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import {
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  HeartHandshake,
  MessageCircle,
  Mic,
  Radio,
  Sparkles,
  Users,
} from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { PodcastGuestForm } from "@/components/forms/podcast-guest-form";
import { MotionSection } from "@/components/motion/scroll-reveal";
import { EmailSignupCard } from "@/components/site/email-signup-card";
import {
  EditorialImage,
  SectionKicker,
  SiteFooter,
  StatementCard,
  TextButton,
} from "@/components/site/hero-headline";
import InflightSocialPage from "@/components/site/inflight-social-page";

type RouteSlug =
  | "about"
  | "agency"
  | "shop"
  | "fly-girl-story"
  | "podcast"
  | "contact";

const routes: RouteSlug[] = [
  "about",
  "agency",
  "shop",
  "fly-girl-story",
  "podcast",
  "contact",
];

const routeMeta: Record<RouteSlug, { title: string; description: string }> = {
  about: {
    title: "About Mercedes White | Mercedes In Flight",
    description:
      "Meet Mercedes White, the corporate aviation professional and founder behind Mercedes in Flight.",
  },
  agency: {
    title: "InFlight Social & Services | Mercedes In Flight",
    description:
      "A boutique creative agency and service portfolio for aviation, hospitality, and luxury brands.",
  },
  shop: {
    title: "The Digital Studio | Mercedes In Flight",
    description:
      "Digital resources and curated downloads for creators, founders, and ambitious women.",
  },
  "fly-girl-story": {
    title: "Fly Girl Social Club | Mercedes In Flight",
    description:
      "A modern community for women building meaningful connections within aviation and beyond.",
  },
  podcast: {
    title: "Type 1 Meets Type A | Mercedes In Flight",
    description:
      "High standards, real life, and the story in between. Launching soon.",
  },
  contact: {
    title: "Contact | Mercedes In Flight",
    description:
      "Connect for partnerships, agency inquiries, collaborations, media opportunities, speaking, and Fly Girl Social Club.",
  },
};

const values = [
  "Intentionality",
  "High standards",
  "Wellness & balance",
  "Hospitality-driven experiences",
  "Modern entrepreneurship",
  "Meaningful connection",
  "Luxury without pretension",
];

// Replace with the actual WhatsApp invite URL when the client provides it.
const flyGirlWhatsAppInviteUrl = "https://chat.whatsapp.com/BnbrxBh9ZAjEqh5uWmh8mJ?s=cl&p=i&ilr=1";

const products = [
  {
    title: "Elevated Travel & Wellness Guide",
    body: "A curated guide featuring travel wellness habits, routines, organization tips, beauty essentials, productivity habits, and lifestyle recommendations designed for life on the go.",
  },
  {
    title: "Flight Attendant Packing System",
    body: "A complete packing and organization guide inspired by life in corporate aviation, including travel essentials, carry-on systems, beauty staples, routines, and efficient packing strategies.",
  },
  {
    title: "Luxury Content Caption Templates",
    body: "A curated collection of luxury-inspired captions, content prompts, storytelling ideas, and branding inspiration for creators and modern businesses.",
  },
  {
    title: "High-Standard Lifestyle Reset Guide",
    body: "A wellness and lifestyle guide focused on routines, discipline, organization, productivity, mindset, and building intentional habits for ambitious women.",
  },
];

const comingSoon = [
  { icon: BookOpen, title: "Courses & Programs" },
  { icon: Mic, title: "Podcast Resources" },
  { icon: Users, title: "Membership Experiences" },
  { icon: Radio, title: "Educational Media" },
];

const whatToExpect = [
  "Curated networking events",
  "Hangar socials & intimate gatherings",
  "Mentorship & introductions",
  "Founder conversations",
  "Aviation & business connections",
  "Editorial storytelling & experiences",
];

const podcastTopics = [
  "Wellness & modern routines",
  "Entrepreneurship & personal branding",
  "Aviation & founder life",
  "Discipline without burnout",
  "Identity beyond achievement",
  "Honest conversations around ambition",
];

const inquiryOptions = [
  { icon: HeartHandshake, title: "Brand Partnerships" },
  { icon: BriefcaseBusiness, title: "Agency Inquiries" },
  { icon: Mic, title: "Podcast & Press" },
  { icon: CalendarDays, title: "Speaking & Events" },
  { icon: Users, title: "Fly Girl Social Club" },
  { icon: MessageCircle, title: "General Inquiries" },
];

type PageProps = {
  params: Promise<{ route: string }>;
};

export function generateStaticParams() {
  return routes.map((route) => ({ route }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { route } = await params;

  if (!isRoute(route)) {
    return {};
  }

  return routeMeta[route];
}

function isRoute(route: string): route is RouteSlug {
  return routes.includes(route as RouteSlug);
}

function PageShell({
  children,
  footer,
}: {
  children: ReactNode;
  footer: {
    label?: string;
    title: string;
    body: string;
  };
}) {
  return (
    <div className="min-h-screen bg-ivory text-ink">
      <main>{children}</main>
      <SiteFooter {...footer} />
    </div>
  );
}

function ChapterHero({
  number,
  label,
  title,
  body,
  image,
  tone = "light",
  reverse = false,
}: {
  number: string;
  label: string;
  title: string;
  body: string;
  image: { src: string; alt: string; caption?: string; className?: string };
  tone?: "light" | "dark" | "champagne";
  reverse?: boolean;
}) {
  const isDark = tone === "dark";
  const bg =
    tone === "dark"
      ? "bg-ink text-ivory"
      : tone === "champagne"
        ? "bg-champagne text-ink"
        : "bg-ivory text-ink";

  return (
    <MotionSection className={`${bg} px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-20`}>
      <div
        className={`mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div>
          <SectionKicker number={number} label={label} tone={isDark ? "light" : "dark"} />
          <h1
            className={`mt-6 max-w-4xl font-serif text-6xl font-light leading-[0.9] sm:text-7xl lg:text-8xl ${
              isDark ? "text-ivory" : "text-ink"
            }`}
          >
            {title}
          </h1>
          <p
            className={`mt-7 max-w-2xl text-base leading-8 ${
              isDark ? "text-ivory/70" : "text-ink/70"
            }`}
          >
            {body}
          </p>
        </div>

        <div>
          <div className="relative mx-auto max-w-[38rem]">
            <div
              className={`absolute -right-4 -top-4 hidden h-full w-full border sm:block ${
                isDark ? "border-rose/50" : "border-rose/65"
              }`}
            />
            <EditorialImage
              src={image.src}
              alt={image.alt}
              aspect="aspect-[3/4]"
              caption={image.caption}
              className={`relative ${isDark ? "border-ivory/18" : ""}`}
              imageClassName={`object-cover ${image.className ?? "object-[50%_45%]"}`}
              priority
            />
          </div>
        </div>
      </div>
    </MotionSection>
  );
}

function NumberMosaic({ items }: { items: string[] }) {
  return (
    <div className="grid gap-px bg-champagne md:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <div key={item} className="min-h-36 bg-ivory p-6">
          <p className="font-serif text-4xl italic leading-none text-rose">
            {String(index + 1).padStart(2, "0")}
          </p>
          <p className="mt-5 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-ink/75">
            {item}
          </p>
        </div>
      ))}
    </div>
  );
}

function IconTile({
  icon: Icon,
  title,
}: {
  icon: typeof Sparkles;
  title: string;
}) {
  return (
    <div className="border border-champagne bg-ivory p-6 transition duration-300 hover:-translate-y-1 hover:border-rose hover:bg-rose/12">
      <Icon aria-hidden className="size-5 text-rose" strokeWidth={1.5} />
      <p className="mt-5 font-serif text-3xl font-light leading-tight text-ink">
        {title}
      </p>
    </div>
  );
}

function AboutPage() {
  return (
    <PageShell
      footer={{
        title: "Aviation polish, modern media, and a founder-led point of view.",
        body: "Explore the story behind Mercedes in Flight and the values guiding each partnership, platform, and community experience.",
      }}
    >
      <ChapterHero
        number="01"
        label="About"
        title="The woman behind the brand."
        body="Mercedes White is a corporate aviation professional, creator, and founder blending luxury aviation, modern media, wellness, and entrepreneurship into a brand rooted in intentionality, elevated experiences, and meaningful connection."
        image={{
          src: "/image/home/IMG_6931.jpg",
          alt: "Mercedes seated inside a private jet cabin",
          caption: "Aviation · media · wellness",
          className: "object-[50%_42%]",
        }}
        tone="champagne"
        reverse
      />

      <section className="bg-ivory px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <EditorialImage
              src="/image/about/DSC00239.jpg"
              alt="Mercedes lifestyle portrait in a refined studio setting"
              aspect="aspect-[4/5]"
              imageClassName="object-cover object-[50%_42%]"
              caption="Founder perspective"
            />
          </div>
          <div className="lg:col-span-6">
            <SectionKicker number="Bio" label="The Build" />
            <h2 className="mt-6 max-w-2xl font-serif text-5xl font-light leading-none text-ink sm:text-6xl">
              Built from the standards learned in private aviation.
            </h2>
            <div className="mt-7 space-y-5 text-base leading-8 text-ink/70">
              <p>
                Mercedes began building her career through private aviation,
                where attention to detail, hospitality, discretion, and high
                standards became second nature. Working within the world of
                luxury travel shaped not only her professional background, but
                also the way she approaches branding, storytelling, and creating
                experiences that feel elevated and intentional.
              </p>
              <p>
                Alongside aviation, Mercedes organically built a growing digital
                platform by sharing her life behind the scenes, balancing
                travel, wellness, entrepreneurship, personal growth, and life as
                a modern woman navigating ambition and real life simultaneously.
              </p>
              <p>
                As her audience and experience evolved, Mercedes in Flight
                became more than a personal brand. It grew into a modern media
                and lifestyle platform centered around aviation, storytelling,
                wellness, business, and community.
              </p>
              <p>
                Today, Mercedes continues to build across multiple areas
                including InFlight Social, Fly Girl Social Club, digital
                education, media, and future podcasting, all rooted in the belief
                that ambition and authenticity can exist together.
              </p>
            </div>
            <div className="mt-8 grid gap-3 border-t border-champagne pt-6 sm:grid-cols-3">
              {["Aviation", "Media", "Community"].map((item) => (
                <div key={item} className="border border-champagne bg-champagne/25 p-4">
                  <p className="font-serif text-3xl font-light italic text-rose">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-champagne px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <SectionKicker number="Values" label="Operating Standard" />
          <h2 className="mt-6 max-w-3xl font-serif text-5xl font-light leading-none sm:text-6xl">
            The brand is built around quiet standards that can be felt.
          </h2>
          <div className="mt-10">
            <NumberMosaic items={values} />
          </div>
        </div>
      </section>

      <section className="bg-ivory px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionKicker number="Press" label="Partnerships" />
            <h2 className="mt-6 font-serif text-5xl font-light leading-none sm:text-6xl">
              Strategic collaborations for brands with a refined point of view.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-ink/70">
              Mercedes in Flight collaborates with aviation, travel, wellness,
              hospitality, and lifestyle brands through content creation,
              strategic partnerships, media campaigns, curated experiences, and
              digital storytelling.
            </p>
            <div className="mt-8">
              <TextButton href="/contact" variant="dark">
                Contact
              </TextButton>
            </div>
          </div>
          <div className="lg:col-span-5">
            <EditorialImage
              src="/image/about/IMG_5088.jpg"
              alt="Mercedes dining in a refined luxury travel setting"
              aspect="aspect-[4/5]"
              imageClassName="object-cover object-[50%_43%]"
              caption="Media · travel · lifestyle"
            />
          </div>
        </div>
      </section>

      <StatementCard
        eyebrow="Collaborate"
        title="Bring a luxury aviation lens to the next brand moment."
        body="For brand partnerships, media inquiries, speaking opportunities, and creative collaborations, start with a thoughtful inquiry."
        primary={{ label: "Contact", href: "/contact" }}
        image={{
          src: "/image/about/cta.jpg",
          alt: "Private jet exterior at golden hour",
        }}
      />
    </PageShell>
  );
}

function AgencyPage() {
  return <InflightSocialPage />;
}
function ShopPage() {
  return (
    <PageShell
      footer={{
        label: "Digital Studio",
        title: "Curated resources for elevated brands, routines, and lifestyles.",
        body: "The Digital Studio brings together downloadable tools for travel, wellness, content, organization, and intentional high-standard living.",
      }}
    >
      <section className="bg-ivory px-4 pb-18 pt-32 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionKicker number="04" label="The Digital Studio" />
            <h1 className="mt-6 max-w-4xl font-serif text-6xl font-light leading-[0.9] text-ink sm:text-7xl lg:text-8xl">
              The Digital Studio
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-ink/70">
              Educational tools, digital resources, and curated downloads for
              creators, founders, and ambitious women building elevated brands
              and lifestyles.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <TextButton
                href="https://mercedes-in-flight-course.systeme.io/digital-studio"
                variant="rose"
              >
                Shop Downloads
              </TextButton>
              <TextButton href="/contact" variant="outline">
                Contact
              </TextButton>
            </div>
          </div>
          <div className="grid gap-4 lg:col-span-6 lg:grid-cols-[0.9fr_1.1fr]">
            <EditorialImage
              src="/image/digital/DSC01709.jpg"
              alt="Mercedes with a laptop creating digital resources"
              aspect="aspect-[3/4]"
              imageClassName="object-cover object-[50%_46%]"
              caption="Travel · wellness · content"
              priority
            />
            <EditorialImage
              src="/image/digital/IMG_8219.jpg"
              alt="Minimal luxury lifestyle table with coffee and a polished work setup"
              aspect="mt-12 aspect-[3/4]"
              imageClassName="object-cover object-[50%_46%]"
              priority
            />
          </div>
        </div>
      </section>

      <section className="bg-champagne px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <SectionKicker number="Downloads" label="Digital Products" />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {products.map((product, index) => (
              <article
                key={product.title}
                className="border border-champagne bg-ivory p-7 transition duration-300 hover:-translate-y-1 hover:border-rose md:p-8"
              >
                <p className="font-serif text-5xl italic leading-none text-rose">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-6 font-serif text-4xl font-light leading-tight text-ink">
                  {product.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-ink/66">
                  {product.body}
                </p>
                <div className="mt-7 border-t border-champagne pt-5">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-ink/48">
                    Digital download · coming soon
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <SectionKicker number="Soon" label="Expanding Studio" />
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {comingSoon.map((item) => (
              <IconTile key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <StatementCard
        eyebrow="Digital Studio"
        title="Resources for the woman building with intention."
        body="Digital downloads are being curated to support travel, wellness, content creation, organization, and elevated everyday systems."
        primary={{ label: "Shop Downloads", href: "/shop" }}
        secondary={{ label: "Contact", href: "/contact" }}
        image={{
          src: "/image/digital/DSC01688.jpg",
          alt: "Mercedes reviewing digital resources on a laptop",
        }}
      />
    </PageShell>
  );
}

function FlyGirlPage() {
  return (
    <PageShell
      footer={{
        label: "Fly Girl Social Club",
        title: "A modern aviation community with intentional hospitality.",
        body: "Fly Girl Social Club creates elevated spaces for women across aviation, business, media, hospitality, and entrepreneurship to connect with meaning.",
      }}
    >
      <section className="bg-ink px-4 pb-18 pt-32 text-ivory sm:px-6 lg:px-8 lg:pb-24">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionKicker number="05" label="Fly Girl Social Club" tone="light" />
              <h1 className="mt-6 max-w-5xl font-serif text-6xl font-light leading-[0.9] text-ivory sm:text-7xl lg:text-8xl">
                Fly Girl Social Club
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-8 text-ivory/70">
                A modern community for women building meaningful connections
                within aviation and beyond.
              </p>
            </div>
          </div>
          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            <EditorialImage
              src="/image/fly-girl/DSC01523.jpg"
              alt="Women gathered at a Fly Girl Social Club aviation event"
              aspect="aspect-[16/9]"
              imageClassName="object-cover object-[50%_44%]"
              className="border-ivory/18 lg:col-span-8"
              caption="Community · mentorship · connection"
              priority
            />
            <div className="border border-ivory/15 bg-ivory/8 p-7 lg:col-span-4">
              <p className="font-serif text-5xl font-light italic leading-none text-rose">
                Welcome aboard.
              </p>
              <p className="mt-6 text-sm leading-7 text-ivory/68">
                Membership and events begin with intentional invitation so the
                room stays personal, generous, and thoughtfully connected.
              </p>
              <div className="mt-8 border border-rose/35 bg-rose/12 p-5">
                <p className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-rose">
                  Invitation access
                </p>
                <p className="mt-4 text-sm leading-7 text-ivory/68">
                  Membership and events will initially be invitation-based as
                  the community continues to grow intentionally and thoughtfully.
                </p>
                <div className="mt-5">
                  <TextButton href={flyGirlWhatsAppInviteUrl} variant="rose">
                    Request An Invitation
                  </TextButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionKicker number="Story" label="Why It Exists" />
            <h2 className="mt-6 font-serif text-5xl font-light leading-none text-ink sm:text-6xl">
              A softer, more intentional room for women in aviation.
            </h2>
            <div className="mt-7 space-y-5 text-base leading-8 text-ink/70">
              <p>
                Fly Girl Social Club was created from the belief that networking
                should feel more personal, welcoming, and intentional.
              </p>
              <p>
                Within aviation, many women are searching for community,
                mentorship, friendship, and opportunities to connect beyond
                transactional industry spaces. Fly Girl Social Club was built to
                create those rooms, bringing together women across aviation,
                business, media, hospitality, and entrepreneurship through
                elevated experiences and meaningful conversation.
              </p>
              <p>
                The vision is to create a space where ambitious women feel
                inspired, supported, connected, and genuinely welcomed.
              </p>
            </div>
            <div className="mt-8 border-l border-rose bg-champagne/35 px-6 py-5">
              <p className="font-serif text-3xl font-light italic leading-tight text-ink">
                Built for connection that continues after the event ends.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <EditorialImage
              src="/image/fly-girl/DSC01540.jpg"
              alt="Women connecting at an aviation community event"
              aspect="aspect-[4/5]"
              imageClassName="object-cover object-[50%_44%]"
              caption="Connection beyond networking"
            />
          </div>
        </div>
      </section>

      <section className="bg-champagne px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <SectionKicker number="Expect" label="What To Expect" />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {whatToExpect.map((item, index) => (
              <div key={item} className="border border-champagne bg-ivory p-6">
                <p className="font-serif text-5xl italic leading-none text-rose">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-5 text-sm font-semibold uppercase leading-6 tracking-[0.14em] text-ink/72">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-4 py-16 text-ivory sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="relative overflow-hidden border border-ivory/15 bg-ivory/8 p-6 sm:p-8 lg:p-10">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose to-transparent" />
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center border border-rose/45 bg-rose/12 text-rose">
                    <MessageCircle aria-hidden className="size-5" strokeWidth={1.5} />
                  </span>
                  <SectionKicker number="WhatsApp" label="Community Group" tone="light" />
                </div>
                <h2 className="mt-6 max-w-4xl font-serif text-5xl font-light leading-none text-ivory sm:text-6xl">
                  Join the conversation between events.
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-ivory/68">
                  The WhatsApp group gives the community a more immediate place for
                  introductions, updates, event notes, and thoughtful connection as
                  Fly Girl Social Club grows.
                </p>
              </div>
              <div className="border border-ivory/15 bg-ivory p-6 text-ink shadow-sm lg:col-span-4">
                <p className="font-serif text-4xl font-light italic leading-none text-rose">
                  Invitation-based access
                </p>
                <div className="mt-6 border-t border-champagne pt-5">
                  <TextButton href={flyGirlWhatsAppInviteUrl} variant="dark">
                    Request An Invitation
                  </TextButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-5xl border-y border-champagne py-14 text-center">
          <p className="font-serif text-5xl font-light italic leading-tight text-ink sm:text-6xl">
            &quot;Altitude is not only where you fly; it&apos;s the company you
            keep.&quot;
          </p>
        </div>
      </section>

      <StatementCard
        eyebrow="Invitation"
        title="Membership begins intentionally."
        body="Membership and events will initially be invitation-based as the community continues to grow intentionally and thoughtfully."
        primary={{ label: "Request An Invitation", href: flyGirlWhatsAppInviteUrl }}
        image={{
          src: "/image/fly-girl/cta.jpg",
          alt: "Fly Girl Social Club attendees gathered beside a yacht",
        }}
      />
    </PageShell>
  );
}

function PodcastPage() {
  return (
    <PageShell
      footer={{
        label: "Type 1 Meets Type A",
        title: "High standards, real life, and honest conversations.",
        body: "The podcast explores ambition, wellness, entrepreneurship, aviation, identity, and discipline through a lived, grounded point of view.",
      }}
    >
      <ChapterHero
        number="06"
        label="Podcast"
        title="Type 1 Meets Type A"
        body="High standards, real life, and the story in between."
        image={{
          src: "/image/podcast/DSC01859.jpg",
          alt: "Mercedes seated in a refined lifestyle setting for her podcast",
          caption: "Launching soon",
          className: "object-[50%_42%]",
        }}
        tone="dark"
        reverse
      />

      <section className="bg-ivory px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionKicker number="Intro" label="The Conversation" />
            <h2 className="mt-6 max-w-2xl font-serif text-5xl font-light leading-none text-ink sm:text-6xl">
              Ambition, wellness, and the honest middle.
            </h2>
            <p className="mt-6 text-base leading-8 text-ink/70">
              Type 1 Meets Type A explores the intersection of entrepreneurship,
              wellness, discipline, aviation, personal growth, and the realities
              of building a meaningful life while balancing ambition and real
              life simultaneously.
            </p>
            <p className="mt-6 text-base leading-8 text-ink/70">
              Created through Mercedes&apos; perspective as a type 1 diabetic,
              entrepreneur, creator, and aviation professional, the podcast is
              designed for ambitious women navigating modern life with honesty,
              intention, and high standards.
            </p>
            <div className="mt-8 border-t border-champagne pt-6">
              <TextButton href="/podcast#guest-application" variant="outline">
                Apply To Be A Guest Speaker
              </TextButton>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[28rem]">
              <div className="absolute -left-4 -top-4 hidden h-full w-full border border-rose/55 sm:block" />
              <EditorialImage
                src="/image/podcast/DSC01816.jpg"
                alt="Mercedes smiling in a soft lounge setting for her podcast"
                aspect="aspect-[4/5]"
                imageClassName="object-cover object-[50%_38%]"
                caption="Real life · high standards"
                sizes="(min-width: 1024px) 32vw, 520px"
                className="relative"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-champagne px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <SectionKicker number="Topics" label="Podcast Topics" />
          <p className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-ink/58">
            Podcast topics include:
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {podcastTopics.map((topic, index) => (
              <div
                key={topic}
                className="grid min-h-36 grid-cols-[4.5rem_1fr] border border-champagne bg-ivory"
              >
                <span className="flex items-center justify-center border-r border-champagne font-serif text-4xl italic text-rose">
                  {index + 1}
                </span>
                <span className="flex items-center px-5 text-sm font-semibold uppercase leading-6 tracking-[0.14em] text-ink/72">
                  {topic}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="guest-application"
        className="bg-ivory px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionKicker number="Guest" label="Apply To Speak" />
            <h2 className="mt-6 font-serif text-5xl font-light leading-none text-ink sm:text-6xl">
              Bring a thoughtful conversation to the mic.
            </h2>
            <p className="mt-6 text-base leading-8 text-ink/70">
              Guest applications are saved to Firestore once Firebase keys are
              connected. Suggested topics are optional and can be refined later.
            </p>
            <div className="mt-8 border border-champagne bg-champagne/30 p-5">
              <p className="font-serif text-3xl font-light italic leading-tight text-ink">
                Best for grounded, specific stories with a clear lesson or
                perspective.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <PodcastGuestForm tone="light" />
          </div>
        </div>
      </section>

      <section className="bg-champagne px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <EmailSignupCard
            eyebrow="Email Campaign"
            title="Be first to know when Type 1 Meets Type A launches."
            body="Join the list for podcast updates, resource releases, and the next Mercedes in Flight campaign."
          />
        </div>
      </section>

      <StatementCard
        eyebrow="Coming Soon"
        title="Launching soon."
        body="Be first to know when Type 1 Meets Type A opens the mic for thoughtful conversations around ambition, wellness, aviation, and modern life."
        primary={{ label: "Notify Me", href: "/contact" }}
        image={{
          src: "/image/podcast/DSC01859.jpg",
          alt: "Mercedes holding a drink in a refined podcast lifestyle portrait",
        }}
      />
    </PageShell>
  );
}

function ContactPage() {
  return (
    <PageShell
      footer={{
        label: "Contact",
        title: "The next collaboration starts with a clear inquiry.",
        body: "Use the contact page for partnerships, agency work, speaking, press, podcast inquiries, or Fly Girl Social Club introductions.",
      }}
    >
      <section className="bg-champagne px-4 pb-16 pt-32 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionKicker number="07" label="Contact" />
            <h1 className="mt-6 max-w-4xl font-serif text-6xl font-light leading-[0.9] text-ink sm:text-7xl lg:text-8xl">
              Let&apos;s connect.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-ink/70">
              For partnerships, agency inquiries, collaborations, media
              opportunities, speaking engagements, or Fly Girl Social Club
              inquiries, please fill out the form below.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="border border-rose/45 bg-ivory/55 p-5">
                <p className="font-serif text-3xl font-light italic text-rose">
                  Partnerships
                </p>
                <p className="mt-2 text-sm leading-6 text-ink/62">
                  Brand, media, and collaboration inquiries.
                </p>
              </div>
              <div className="border border-rose/45 bg-ivory/55 p-5">
                <p className="font-serif text-3xl font-light italic text-rose">
                  Services
                </p>
                <p className="mt-2 text-sm leading-6 text-ink/62">
                  Agency, podcast, speaking, and community requests.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <EditorialImage
              src="/image/contact/DSC01772.jpg"
              alt="Mercedes portrait in a refined contact setting"
              aspect="aspect-[16/11]"
              imageClassName="object-cover object-[50%_42%]"
              caption="Partnerships · media · speaking"
              priority
            />
          </div>
        </div>
      </section>

      <section className="bg-ivory px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <SectionKicker number="Options" label="Inquiry Type" />
            <h2 className="mt-6 font-serif text-5xl font-light leading-none text-ink sm:text-6xl">
              Choose the clearest path for the inquiry.
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {inquiryOptions.map((option) => (
                <IconTile key={option.title} {...option} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <ContactForm
              inquiryOptions={inquiryOptions.map((option) => option.title)}
            />
          </div>
        </div>
      </section>

      <StatementCard
        eyebrow="Inquiry"
        title="Share the brand moment, and we will shape the next step."
        body="Use the inquiry form for partnerships, agency support, speaking, media, podcast, or community requests that deserve a polished response."
        primary={{ label: "Submit Inquiry", href: "/contact" }}
        image={{
          src: "/image/contact/DSC01798.jpg",
          alt: "Mercedes in a travel setting overlooking the water",
        }}
      />
    </PageShell>
  );
}

export default async function Page({ params }: PageProps) {
  const { route } = await params;

  if (!isRoute(route)) {
    notFound();
  }

  switch (route) {
    case "about":
      return <AboutPage />;
    case "agency":
      return <AgencyPage />;
    case "shop":
      return <ShopPage />;
    case "fly-girl-story":
      return <FlyGirlPage />;
    case "podcast":
      return <PodcastPage />;
    case "contact":
      return <ContactPage />;
    default:
      notFound();
  }
}
