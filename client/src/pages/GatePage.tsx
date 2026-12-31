import { useEffect, useState } from "react";
import { Link, useRoute } from "wouter";
import { ExternalLink, Smartphone } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { pageData } from "@/lib/pageData";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import { Button } from "@/components/ui/button";
import SocialFooter from "@/components/SocialFooter";
import BottomNavigation from "@/components/BottomNavigation";
import NewsletterSection from "@/components/NewsletterSection";

/**
 * One page per Human Design gate, /gates/1 to /gates/64. The data (public/data/gates/<n>.json) is built by
 * scripts/build_gate_pages.py from The Alignment Zone's own content: gate meanings, channel notes and practice cards.
 * Human Design is framed as a tool for reflection, never as proven.
 */
export const PLAY_URL_GATES =
  "https://play.google.com/store/apps/details?id=com.alignment.zone&referrer=utm_source%3Dvonguul.com%26utm_medium%3Dwebsite%26utm_campaign%3Dgate-pages";
export const DISCORD_URL = "https://discord.gg/z5AJnTgkEt";

export interface Option { text: string; aligned: boolean; feedback: string }
export interface Card { id: string; text: string; options: Option[] }
interface GateRef { n: number; name: string }
interface Channel { other: number; otherName: string; name: string; line: string; center: string }
interface Gate {
  n: number; name: string; center: string; summary: string; meaning: string;
  partner: GateRef; channels: Channel[]; sun: { from: string; to: string };
  prev: GateRef; next: GateRef; cards: Card[];
}

export function PracticeCard({ card, gate }: { card: Card; gate: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className="bg-white/5 border border-white/10 rounded-lg p-6" data-testid={`card-${card.id}`}>
      <p className="text-white/90 mb-5 leading-relaxed">{card.text}</p>
      <div className="space-y-3">
        {card.options.map((o, i) => {
          const shown = picked !== null;
          const tone = !shown
            ? "border-white/15 hover:border-primary"
            : o.aligned
              ? "border-primary bg-primary/10"
              : i === picked
                ? "border-white/40"
                : "border-white/10 opacity-80";
          return (
            <button
              key={i}
              type="button"
              disabled={shown}
              onClick={() => setPicked(i)}
              className={`w-full text-left border rounded-lg p-4 transition-colors ${tone}`}
              data-testid={`option-${card.id}-${i}`}
            >
              <span className="block text-white/90">{o.text}</span>
              {shown && (
                <span className="block mt-3 text-sm text-white/70">
                  <span className={`font-semibold ${o.aligned ? "text-primary" : "text-white/80"}`}>
                    {o.aligned ? `Closest to Gate ${gate}: ` : i === picked ? "Your pick: " : ""}
                  </span>
                  {o.feedback}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {picked === null && <p className="text-xs text-white/50 mt-3">Pick what you would do to see the reflections.</p>}
    </div>
  );
}

export default function GatePage() {
  useScrollMemory();
  const [, params] = useRoute("/gates/:n");
  const n = Number(params?.n);
  const valid = Number.isInteger(n) && n >= 1 && n <= 64;
  const [gate, setGate] = useState<Gate | null>(() => pageData(`/data/gates/${n}.json`));
  const [error, setError] = useState(false);

  usePageMeta({
    title: gate ? `Gate ${gate.n}: ${gate.name} in Human Design - Vonguul` : valid ? `Gate ${n} in Human Design - Vonguul` : "Gate not found - Vonguul",
    description: gate
      ? `${gate.meaning} Its center, channels, when the Sun passes through it, and a practice card to try.`
      : "The 64 Human Design gates in plain words, with practice cards from The Alignment Zone.",
  });

  useEffect(() => {
    const ready = pageData<Gate>(`/data/gates/${n}.json`);
    setGate(ready);
    setError(false);
    if (!valid || ready) return;
    fetch(`/data/gates/${n}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then(setGate)
      .catch(() => setError(true));
  }, [n, valid]);

  const box = "bg-white/5 border border-white/10 rounded-lg p-6";

  return (
    <div className="min-h-screen bg-black text-white">
      <article className="max-w-3xl mx-auto px-4 py-16" data-testid={`page-gate-${n}`}>
        <p className="uppercase tracking-[0.25em] text-xs font-semibold text-primary mb-4">
          <Link href="/gates" className="hover:opacity-80">Human Design gates</Link>
          {gate && ` · ${gate.center}`}
        </p>
        {!valid ? (
          <h1 className="font-serif text-3xl font-bold">There are 64 gates. <Link href="/gates" className="text-primary underline">See them all</Link>.</h1>
        ) : error ? (
          <p className="text-white/80">This gate couldn't load. Please refresh the page.</p>
        ) : !gate ? (
          <p className="text-white/60">Loading Gate {n}...</p>
        ) : (
          <>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-8" data-testid="text-gate-title">
              Gate {gate.n}: {gate.name}
            </h1>
            <p className="text-lg text-white/85 leading-relaxed mb-10" data-testid="text-gate-summary">{gate.summary}</p>

            <section className={`${box} mb-10`} data-testid="section-gate-facts">
              <h2 className="font-serif text-2xl font-bold text-[#ffc534] mb-4">Where it sits</h2>
              <ul className="space-y-3 text-white/80">
                <li><strong className="text-white">Center:</strong> {gate.center}</li>
                <li>
                  <strong className="text-white">Programming partner:</strong>{" "}
                  <Link href={`/gates/${gate.partner.n}`} className="text-primary underline underline-offset-4">
                    Gate {gate.partner.n}, {gate.partner.name}
                  </Link>{" "}
                  (the gate opposite it on the wheel)
                </li>
                <li>
                  <strong className="text-white">The Sun passes through it:</strong> around {gate.sun.from} to {gate.sun.to} each year.
                </li>
                {gate.channels.map((c) => (
                  <li key={c.other}>
                    <Link href={`/channels/${Math.min(gate.n, c.other)}-${Math.max(gate.n, c.other)}`} className="font-bold text-primary underline underline-offset-4">
                      Channel {Math.min(gate.n, c.other)}-{Math.max(gate.n, c.other)}, {c.name}
                    </Link>:{" "}
                    with{" "}
                    <Link href={`/gates/${c.other}`} className="text-primary underline underline-offset-4">
                      Gate {c.other}, {c.otherName}
                    </Link>{" "}
                    in the {c.center}. {c.line}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-10" data-testid="section-gate-cards">
              <h2 className="font-serif text-3xl font-bold text-[#ffc534] mb-3">Try a practice card</h2>
              <p className="text-white/70 mb-6">
                These cards come from The Alignment Zone. They're written for people who have Gate {gate.n} in their chart,
                but anyone can try them. What would you do?
              </p>
              <div className="space-y-6">
                {gate.cards.map((c) => <PracticeCard key={c.id} card={c} gate={gate.n} />)}
              </div>
            </section>

            <section className={`${box} text-center mb-10`} data-testid="section-gate-app">
              <p className="text-white/85 mb-5">
                The Alignment Zone has practice cards like these for the gates in your own chart, with feedback on every answer.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href={PLAY_URL_GATES} target="_blank" rel="noopener noreferrer">
                  <Button className="rounded-full gap-2 w-full sm:w-auto" data-testid="button-gate-play">
                    <Smartphone className="w-4 h-4" /> Get it on Google Play <ExternalLink className="w-4 h-4" />
                  </Button>
                </a>
                <Link href="/iphone">
                  <Button variant="outline" className="rounded-full w-full sm:w-auto" data-testid="button-gate-iphone">
                    iPhone and iPad: early access
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-white/60 mt-5">
                Every Monday the Vonguul Discord posts the gate the Sun is moving through, with a card to talk about.{" "}
                <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
                  Join the Discord
                </a>
              </p>
            </section>

            <nav className="flex flex-col sm:flex-row justify-between gap-4 text-sm mb-6" data-testid="nav-gate-neighbors">
              <Link href={`/gates/${gate.prev.n}`} className="text-primary hover:opacity-80">← Gate {gate.prev.n}: {gate.prev.name}</Link>
              <Link href="/gates" className="text-white/70 hover:text-white">All 64 gates</Link>
              <Link href={`/gates/${gate.next.n}`} className="text-primary hover:opacity-80 sm:text-right">Gate {gate.next.n}: {gate.next.name} →</Link>
            </nav>
            <p className="text-xs text-white/50">
              The gates are listed in the order the Sun moves through them. Human Design is offered here as a tool for
              reflection, not a rulebook or a proven science.
            </p>
          </>
        )}
        <div className="mt-16 pt-8 border-t border-white/10">
          <NewsletterSection
            variant="dark"
            place="gates"
            title="Get Vonguul's updates by email"
            description="New guides, the app's updates and what we're building arrive by email first. Subscribe and get our free guide, The Starting Point You Should've Had, as soon as you confirm."
          />
        </div>
      </article>
      <SocialFooter />
      <BottomNavigation />
    </div>
  );
}
