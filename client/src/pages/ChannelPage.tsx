import { useEffect, useState } from "react";
import { Link, useLocation, useRoute } from "wouter";
import { ExternalLink, Smartphone } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { pageData } from "@/lib/pageData";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import { Button } from "@/components/ui/button";
import SocialFooter from "@/components/SocialFooter";
import BottomNavigation from "@/components/BottomNavigation";
import NewsletterSection from "@/components/NewsletterSection";
import { PracticeCard, type Card } from "@/pages/GatePage";

/**
 * One page per Human Design channel, /channels/1-8 to /channels/47-64 (lower gate first). The data
 * (public/data/channels/<pair>.json) is built by scripts/build_channel_pages.py from The Alignment Zone's own content.
 * Human Design is framed as a tool for reflection, never as proven.
 */
export const PLAY_URL_CHANNELS =
  "https://play.google.com/store/apps/details?id=com.alignment.zone&referrer=utm_source%3Dvonguul.com%26utm_medium%3Dwebsite%26utm_campaign%3Dchannel-pages";

export type Circuit = "Individual" | "Collective" | "Tribal";
export const CIRCUITS: Record<Circuit, string> = {
  Individual: "about being yourself, and changing others by example",
  Collective: "about sharing what you've learned or lived with everyone",
  Tribal: "about supporting family, friends and community",
};

interface ChannelGate { n: number; name: string; center: string; meaning: string }
interface ChannelRef { id: string; name: string }
interface Channel {
  id: string; name: string; circuit: Circuit; gates: [ChannelGate, ChannelGate];
  about: string; both: string; one: string; cards: (Card & { gate: number })[];
  prev: ChannelRef; next: ChannelRef;
}

export default function ChannelPage() {
  useScrollMemory();
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/channels/:pair");
  const pair = params?.pair ?? "";
  const nums = /^(\d{1,2})-(\d{1,2})$/.exec(pair)?.slice(1).map(Number);
  const id = nums ? `${Math.min(...nums)}-${Math.max(...nums)}` : "";
  const [channel, setChannel] = useState<Channel | null>(() => pageData(`/data/channels/${id}.json`));
  const [missing, setMissing] = useState(false);

  usePageMeta({
    title: channel
      ? `Channel ${channel.id}: ${channel.name} in Human Design - Vonguul`
      : missing ? "Channel not found - Vonguul" : `Channel ${id || pair} in Human Design - Vonguul`,
    description: channel
      ? `What the ${channel.id} channel (${channel.name}) means in Human Design, in plain words: Gate ${channel.gates[0].n} and Gate ${channel.gates[1].n} together, what it means to have only one of them, and practice cards to try.`
      : "The 36 Human Design channels in plain words, with practice cards from The Alignment Zone.",
  });

  // /channels/36-35 is the same channel as /channels/35-36
  useEffect(() => {
    if (id && id !== pair) setLocation(`/channels/${id}`, { replace: true });
  }, [id, pair, setLocation]);

  useEffect(() => {
    const ready = pageData<Channel>(`/data/channels/${id}.json`);
    setChannel(ready);
    setMissing(!id);
    if (!id || ready) return;
    let current = true;
    fetch(`/data/channels/${id}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((data) => current && setChannel(data))
      .catch(() => current && setMissing(true));
    return () => {
      current = false;
    };
  }, [id]);

  const box = "bg-white/5 border border-white/10 rounded-lg p-6";
  const heading = "font-serif text-2xl md:text-3xl font-bold text-[#ffc534] mb-3";
  const link = "text-primary underline underline-offset-4";

  return (
    <div className="min-h-screen bg-black text-white">
      <article className="max-w-3xl mx-auto px-4 py-16" data-testid={`page-channel-${id}`}>
        <p className="uppercase tracking-[0.25em] text-xs font-semibold text-primary mb-4">
          <Link href="/channels" className="hover:opacity-80">Human Design channels</Link>
          {channel && ` · ${channel.circuit}`}
        </p>
        {missing ? (
          <h1 className="font-serif text-3xl font-bold">
            We couldn't find that channel. <Link href="/channels" className={link}>See all 36</Link>.
          </h1>
        ) : !channel ? (
          <p className="text-white/60">Loading channel {id}...</p>
        ) : (
          <>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-8" data-testid="text-channel-title">
              Channel {channel.id}: {channel.name}
            </h1>
            <p className="text-lg text-white/85 leading-relaxed mb-10" data-testid="text-channel-about">{channel.about}</p>

            <section className={`${box} mb-10`} data-testid="section-channel-gates">
              <h2 className={heading}>The two gates</h2>
              <ul className="space-y-4 text-white/80">
                {channel.gates.map((g) => (
                  <li key={g.n}>
                    <Link href={`/gates/${g.n}`} className={link}>Gate {g.n}, {g.name}</Link> ({g.center}). {g.meaning}
                  </li>
                ))}
                <li>
                  <strong className="text-white">Circuit:</strong> {channel.circuit}, {CIRCUITS[channel.circuit]}.
                </li>
              </ul>
            </section>

            <section className="mb-10" data-testid="section-channel-both">
              <h2 className={heading}>If you have both gates</h2>
              <p className="text-lg text-white/85 leading-relaxed">{channel.both}</p>
            </section>
            <section className="mb-10" data-testid="section-channel-one">
              <h2 className={heading}>If you have one gate, or neither</h2>
              <p className="text-lg text-white/85 leading-relaxed">{channel.one}</p>
            </section>

            <section className="mb-10" data-testid="section-channel-cards">
              <h2 className={heading}>Try a practice card</h2>
              <p className="text-white/70 mb-6">
                One card for each gate, from The Alignment Zone. Anyone can try them. What would you do?
              </p>
              <div className="space-y-6">
                {channel.cards.map((c) => <PracticeCard key={c.id} card={c} gate={c.gate} />)}
              </div>
            </section>

            <section className={`${box} text-center mb-10`} data-testid="section-channel-app">
              <p className="text-white/85 mb-5">
                Not sure which channels you have? The Alignment Zone works out your chart from your birth details, then gives
                you practice cards made for it.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href={PLAY_URL_CHANNELS} target="_blank" rel="noopener noreferrer">
                  <Button className="rounded-full gap-2 w-full sm:w-auto" data-testid="button-channel-play">
                    <Smartphone className="w-4 h-4" /> Get it on Google Play <ExternalLink className="w-4 h-4" />
                  </Button>
                </a>
                <Link href="/iphone">
                  <Button variant="outline" className="rounded-full w-full sm:w-auto" data-testid="button-channel-iphone">
                    iPhone and iPad: early access
                  </Button>
                </Link>
              </div>
            </section>

            <nav className="flex flex-col sm:flex-row justify-between gap-4 text-sm mb-6" aria-label="Other channels" data-testid="nav-channel-neighbors">
              <Link href={`/channels/${channel.prev.id}`} className="text-primary hover:opacity-80">← {channel.prev.id}: {channel.prev.name}</Link>
              <Link href="/channels" className="text-white/70 hover:text-white">All 36 channels</Link>
              <Link href={`/channels/${channel.next.id}`} className="text-primary hover:opacity-80 sm:text-right">{channel.next.id}: {channel.next.name} →</Link>
            </nav>
            <p className="text-sm text-white/60">
              Human Design is offered here as a tool for reflection, not a rulebook or a proven science.
            </p>
          </>
        )}
        <div className="mt-16 pt-8 border-t border-white/10">
          <NewsletterSection
            variant="dark"
            place="channels"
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
