import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ExternalLink, Smartphone } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { pageData } from "@/lib/pageData";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import { Button } from "@/components/ui/button";
import SocialFooter from "@/components/SocialFooter";
import BottomNavigation from "@/components/BottomNavigation";
import NewsletterSection from "@/components/NewsletterSection";
import { DISCORD_URL, PLAY_URL_GATES } from "@/pages/GatePage";

interface GateItem { n: number; name: string; center: string; meaning: string; sun: { from: string; to: string } }
interface Transit { gate: number; start: string; end: string }
interface GateIndex { centers: string[]; gates: GateItem[]; transits: Transit[] }

const toDate = (s: string) => new Date(s.replace("Z", ":00Z"));

export default function GatesIndex() {
  useScrollMemory();
  usePageMeta({
    title: "The 64 Human Design Gates in Plain Words - Vonguul",
    description:
      "All 64 Human Design gates in plain words: what each one is about, its center and channels, when the Sun passes through it, and practice cards from The Alignment Zone.",
  });
  const [data, setData] = useState<GateIndex | null>(() => pageData("/data/gates/index.json"));
  const [error, setError] = useState(false);

  useEffect(() => {
    if (pageData("/data/gates/index.json")) return;
    fetch("/data/gates/index.json")
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then(setData)
      .catch(() => setError(true));
  }, []);

  const now = new Date();
  // Not in the HTML made at build time: it would name an old gate until the next build.
  const current = import.meta.env.SSR ? undefined : data?.transits.find((t) => toDate(t.start) <= now && now < toDate(t.end));
  const currentGate = current && data?.gates.find((g) => g.n === current.gate);
  const until = current && toDate(current.end).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto px-4 py-16">
        <p className="uppercase tracking-[0.25em] text-xs font-semibold text-primary mb-4">Human Design</p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6" data-testid="text-page-title">The 64 Gates in Plain Words</h1>
        <p className="text-lg text-white/80 max-w-3xl mb-4">
          In Human Design, a gate is one of 64 themes, each a way of thinking, feeling or acting that shows up in your
          chart. The gates sit in nine centers, and two gates joined together make a{" "}
          <Link href="/channels" className="text-primary underline underline-offset-4">channel</Link>. Each page below explains one
          gate in everyday words, with a practice card from The Alignment Zone to try.
        </p>
        <p className="text-sm text-white/55 max-w-3xl mb-10">
          Human Design is offered here as a tool for reflection, not a rulebook or a proven science.
        </p>

        {currentGate && (
          <Link href={`/gates/${currentGate.n}`}>
            <div className="bg-primary/10 border border-primary rounded-lg p-6 mb-12 hover:bg-primary/15 transition-colors cursor-pointer" data-testid="card-gate-of-the-week">
              <p className="uppercase tracking-[0.2em] text-xs font-semibold text-primary mb-2">Gate of the week</p>
              <p className="font-serif text-2xl font-bold mb-2">
                The Sun is in Gate {currentGate.n}, {currentGate.name}, until {until}
              </p>
              <p className="text-white/75">{currentGate.meaning}</p>
            </div>
          </Link>
        )}

        {error && <p className="text-white/80">The gates couldn't load. Please refresh the page.</p>}
        {!data && !error && <p className="text-white/60">Loading the gates...</p>}

        {data?.centers.map((center) => (
          <section key={center} className="mb-12" data-testid={`section-center-${center}`}>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#ffc534] mb-4">{center}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.gates.filter((g) => g.center === center).map((g) => (
                <Link key={g.n} href={`/gates/${g.n}`}>
                  <div className="h-full bg-white/5 border border-white/10 rounded-lg p-5 hover:border-primary transition-colors cursor-pointer" data-testid={`link-gate-${g.n}`}>
                    <p className="font-semibold text-white">Gate {g.n}: {g.name}</p>
                    <p className="text-xs text-white/50 mt-1">Sun: around {g.sun.from} to {g.sun.to}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="bg-white/5 border border-white/10 rounded-lg p-6 text-center mb-12" data-testid="section-gates-app">
          <p className="text-white/85 mb-5">
            Want to practice the gates in your own chart? The Alignment Zone builds practice cards from your birth details.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={PLAY_URL_GATES} target="_blank" rel="noopener noreferrer">
              <Button className="rounded-full gap-2 w-full sm:w-auto" data-testid="button-gates-play">
                <Smartphone className="w-4 h-4" /> Get it on Google Play <ExternalLink className="w-4 h-4" />
              </Button>
            </a>
            <Link href="/iphone">
              <Button variant="outline" className="rounded-full w-full sm:w-auto" data-testid="button-gates-iphone">
                iPhone and iPad: early access
              </Button>
            </Link>
          </div>
          <p className="text-sm text-white/60 mt-5">
            Gate of the week is posted every Monday in the{" "}
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
              Vonguul Discord
            </a>
            .
          </p>
        </section>

        <div className="max-w-3xl mx-auto">
          <NewsletterSection
            variant="dark"
            place="gates"
            title="Get Vonguul's updates by email"
            description="New guides, the app's updates and what we're building arrive by email first. Subscribe and get our free guide, The Starting Point You Should've Had, as soon as you confirm."
          />
        </div>
      </div>
      <SocialFooter />
      <BottomNavigation />
    </div>
  );
}
