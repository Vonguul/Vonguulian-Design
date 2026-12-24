import { Link } from "wouter";
import NewsletterSection from "@/components/NewsletterSection";
import {
  Scale,
  Cpu,
  GraduationCap,
  Shield,
  HeartPulse,
  Music,
  Palette,
  Lightbulb,
  Sprout,
  Smartphone,
  Clapperboard,
  Megaphone,
  Calculator,
  ShoppingBag,
} from "lucide-react";

const sectionHeading = "font-serif text-4xl md:text-5xl font-bold mb-6 text-[#ffc534]";
const eyebrow = "uppercase tracking-[0.25em] text-xs font-semibold text-primary mb-4";
const bodyText = "text-lg text-white/80 leading-relaxed";
const card = "bg-white/5 border border-primary/30 rounded-lg p-6 text-left h-full";

export function OneRuleSection() {
  return (
    <section id="one-rule" className="py-24 px-4 bg-black text-white" data-testid="section-one-rule">
      <div className="max-w-3xl mx-auto text-center">
        <p className={eyebrow}>Our One Rule</p>
        <blockquote
          className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight mb-10"
          data-testid="text-one-rule"
        >
          &ldquo;Do not impose yourself onto others without their consent.&rdquo;
        </blockquote>
        <p className={`${bodyText} mb-6`}>
          We do not discriminate against anyone for anything other than your mindset. We do not care
          about your religion, your politics, or your affiliations. As long as you are capable of
          following this one rule, with the betterment of society at the forefront, we will accept you.
        </p>
        <p className={`${bodyText} mb-8`}>
          There are other rule-like suggestions, but ultimately this is the only rule we require of
          all of our members.
        </p>
        <Link href="/about" className="text-primary underline underline-offset-4 hover:opacity-80" data-testid="link-code-of-conduct">
          Read the Vonguulian Code of Conduct
        </Link>
        <p className="mt-4">
          <Link href="/ideas/golden-rule" className="text-primary underline underline-offset-4 hover:opacity-80" data-testid="link-golden-rule">
            Where the rule came from
          </Link>
        </p>
      </div>
    </section>
  );
}

const pillars = [
  {
    icon: Scale,
    title: "Administration",
    text: "Governance with clear accountability, defined roles, and checks and balances that protect our members.",
    href: "/about",
  },
  {
    icon: Cpu,
    title: "Technology",
    text: "Innovation and systems that support growth and connectivity, and ideas for the advancement of humanity.",
    href: "/future",
  },
  {
    icon: GraduationCap,
    title: "Education",
    text: "Fundamentals before applications. A new approach built on the belief that our children are the future.",
    href: "/education",
  },
  {
    icon: Shield,
    title: "Private Security",
    text: "Protecting our members, their families, and everything we build together.",
  },
  {
    icon: HeartPulse,
    title: "Medicine",
    text: "Dedicated to the wellness and well-being of all members and their families.",
    href: "/health",
  },
];

export function PillarsSection() {
  return (
    <section id="pillars" className="py-24 px-4 bg-secondary text-white" data-testid="section-pillars">
      <div className="max-w-6xl mx-auto text-center">
        <p className={eyebrow}>Five Pillars</p>
        <h2 className={sectionHeading}>A Structured Approach</h2>
        <p className={`${bodyText} max-w-3xl mx-auto mb-12`}>
          We believe that a structured approach to how we handle Administration, Technology,
          Education, Private Security, and Medicine is the key to acquiring an economical system
          designed for our growth and development.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {pillars.map(({ icon: Icon, title, text, href }) => {
            const inner = (
              <div className={`${card} ${href ? "hover:border-primary transition-colors" : ""}`}>
                <Icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-serif text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{text}</p>
              </div>
            );
            return href ? (
              <Link key={title} href={href} className="block" data-testid={`link-pillar-${title.toLowerCase().replace(/\s+/g, "-")}`}>
                {inner}
              </Link>
            ) : (
              <div key={title} data-testid={`pillar-${title.toLowerCase().replace(/\s+/g, "-")}`}>{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function JoiningSection() {
  return (
    <section id="joining" className="py-24 px-4 bg-black text-white" data-testid="section-joining">
      <div className="max-w-3xl mx-auto text-center">
        <p className={eyebrow}>Joining Vonguul</p>
        <h2 className={sectionHeading}>Everyone Is Tested</h2>
        <p className={`${bodyText} mb-6`}>
          Unlike other communities, you cannot join us by simply expressing a desire to be a part.
          Everyone has to be tested, even the founding individuals. Future generations will experience
          this same testing through a coming of age ceremony.
        </p>
        <p className="text-lg text-white font-semibold mb-10" data-testid="text-testing-status">
          Testing is not open to the public yet. Subscribe below to hear when it opens, and get our free
          guide, The Starting Point You Should've Had, as soon as you confirm.
        </p>
        <p className={`${bodyText} mb-10`} data-testid="text-take-part">
          You don't have to join to take part. Anyone can talk with us and come to the live Q&amp;A.{" "}
          <Link href="/take-part" className="text-primary underline underline-offset-4 hover:opacity-80" data-testid="link-take-part">
            See what's open to everyone
          </Link>
          .
        </p>
        <div className="text-left bg-white text-black rounded-lg">
          <NewsletterSection />
        </div>
      </div>
    </section>
  );
}

const culture = [
  { icon: Music, title: "Music", text: "We have music.", href: "/music" },
  { icon: Palette, title: "Art", text: "We have art pieces, and we have artists." },
  { icon: Lightbulb, title: "Technology", text: "We have technological ideas for the advancement of humanity.", href: "/future" },
  { icon: Sprout, title: "Education", text: "We have a new approach to education that shows we believe our children are the future.", href: "/education" },
];

export function CultureSection() {
  return (
    <section id="culture" className="py-24 px-4 bg-secondary text-white" data-testid="section-culture">
      <div className="max-w-6xl mx-auto text-center">
        <p className={eyebrow}>Our Culture</p>
        <h2 className={sectionHeading}>Not Just Another Community</h2>
        <p className={`${bodyText} max-w-3xl mx-auto mb-12`}>
          We are not just creating another community. We are creating a culture designed to thrive in
          an ever-changing environment.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {culture.map(({ icon: Icon, title, text, href }) => {
            const inner = (
              <div className={`${card} ${href ? "hover:border-primary transition-colors" : ""}`}>
                <Icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-serif text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{text}</p>
              </div>
            );
            return href ? (
              <Link key={title} href={href} className="block" data-testid={`link-culture-${title.toLowerCase()}`}>
                {inner}
              </Link>
            ) : (
              <div key={title} data-testid={`culture-${title.toLowerCase()}`}>{inner}</div>
            );
          })}
        </div>
        <p className="font-serif text-2xl md:text-3xl text-white max-w-4xl mx-auto leading-snug" data-testid="text-leaders">
          We are not looking to create another group of workers that can only follow instruction. We
          are creating leaders who can take responsibility for the guidance they give.
        </p>
      </div>
    </section>
  );
}

type Venture = {
  icon: typeof Smartphone;
  title: string;
  text: string;
  href?: string;
  external?: boolean;
  linkLabel?: string;
};

const ventures: Venture[] = [
  {
    icon: Smartphone,
    title: "The Alignment Zone",
    text: "Our app, live on Google Play.",
    href: "/app",
    linkLabel: "See the app",
  },
  {
    icon: Clapperboard,
    title: "Crowned Druul",
    text: "A media company, starting as a joint affiliation project with Crowned Influences, Gludinia. Our games are made under Crowned Druul. More details coming soon.",
  },
  {
    icon: Megaphone,
    title: "The Marketing Company",
    text: "Our new marketing company. Name pending, more details coming soon.",
  },
  {
    icon: Calculator,
    title: "G&B Taxes",
    text: "An existing business, selected as the first candidate for expansion and development toward our larger plan.",
  },
  {
    icon: ShoppingBag,
    title: "Vonguul Picks & Vonguul Clarity",
    text: "Product guides for home organization and for self-understanding. Shopping through them supports Vonguul (we earn a commission on qualifying purchases).",
    href: "https://vonguul-picks.vercel.app/",
    external: true,
    linkLabel: "Visit Vonguul Picks",
  },
];

export function BuildingSection() {
  return (
    <section id="building" className="py-24 px-4 bg-black text-white" data-testid="section-building">
      <div className="max-w-6xl mx-auto text-center">
        <p className={eyebrow}>What We're Building</p>
        <h2 className={sectionHeading}>Businesses That Fund the Vision</h2>
        <p className={`${bodyText} max-w-3xl mx-auto mb-12`}>
          These businesses fund Vonguul's growth.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ventures.map(({ icon: Icon, title, text, href, external, linkLabel }) => (
            <div key={title} className={card} data-testid={`venture-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
              <Icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-serif text-xl font-bold text-white mb-2">{title}</h3>
              <p className="text-sm text-white/70 leading-relaxed mb-4">{text}</p>
              {href && external && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:opacity-80">
                    {linkLabel}
                  </a>
                  {title.includes("Clarity") && (
                    <a href="https://vonguulian-clarity.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:opacity-80">
                      Visit Vonguul Clarity
                    </a>
                  )}
                </div>
              )}
              {href && !external && (
                <Link href={href} className="text-sm text-primary underline underline-offset-4 hover:opacity-80">
                  {linkLabel}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NameSection() {
  return (
    <section id="the-name" className="py-24 px-4 bg-secondary text-white" data-testid="section-the-name">
      <div className="max-w-3xl mx-auto text-center">
        <p className={eyebrow}>The Name</p>
        <h2 className={sectionHeading}>To Be Vonguulian</h2>
        <p className="font-serif text-2xl md:text-3xl text-white mb-8">
          To be Vonguulian is to be utterly and completely free.
        </p>
        <p className={`${bodyText} mb-6`}>
          The name originally meant <span className="text-white font-semibold">&ldquo;From a negative place, that the people made great.&rdquo;</span>{" "}
          Its root, Vonguul, means <span className="text-white font-semibold">&ldquo;From a negative place.&rdquo;</span>
        </p>
        <p className={bodyText}>
          It is important to know this, so that every member remembers they are here to make this place
          greater than it was when it was found, and never forgets what we came from, and what we went
          through to get here.
        </p>
      </div>
    </section>
  );
}
