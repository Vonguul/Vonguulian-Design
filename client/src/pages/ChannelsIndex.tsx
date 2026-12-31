import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ExternalLink, Smartphone } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { pageData } from "@/lib/pageData";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import { Button } from "@/components/ui/button";
import SocialFooter from "@/components/SocialFooter";
import BottomNavigation from "@/components/BottomNavigation";
import { CIRCUITS, PLAY_URL_CHANNELS, type Circuit } from "@/pages/ChannelPage";

interface ChannelItem { id: string; name: string; circuit: Circuit; centers: [string, string]; line: string }

export default function ChannelsIndex() {
  useScrollMemory();
  usePageMeta({
    title: "The 36 Human Design Channels in Plain Words - Vonguul",
    description:
      "All 36 Human Design channels in plain words: the two gates in each one, what it means to have both or only one, and practice cards from The Alignment Zone.",
  });
  const [channels, setChannels] = useState<ChannelItem[] | null>(
    () => pageData<{ channels: ChannelItem[] }>("/data/channels/index.json")?.channels ?? null,
  );
  const [error, setError] = useState(false);

  useEffect(() => {
    if (pageData("/data/channels/index.json")) return;
    fetch("/data/channels/index.json")
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((data) => setChannels(data.channels))
      .catch(() => setError(true));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-5xl mx-auto px-4 py-16">
        <p className="uppercase tracking-[0.25em] text-xs font-semibold text-primary mb-4">Human Design</p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6" data-testid="text-page-title">The 36 Channels in Plain Words</h1>
        <p className="text-lg text-white/80 max-w-3xl mb-4">
          In Human Design, a channel is made of two <Link href="/gates" className="text-primary underline underline-offset-4">gates</Link>{" "}
          that sit at either end of the same line on your chart. When you have both, the two themes work together all the
          time. When you have one, you tend to notice the other half in the people around you.
        </p>
        <p className="text-sm text-white/60 max-w-3xl mb-12">
          Human Design is offered here as a tool for reflection, not a rulebook or a proven science.
        </p>

        {error && <p className="text-white/80">The channels couldn't load. Please refresh the page.</p>}
        {!channels && !error && <p className="text-white/60">Loading the channels...</p>}

        {channels && (Object.keys(CIRCUITS) as Circuit[]).map((circuit) => (
          <section key={circuit} className="mb-12" data-testid={`section-circuit-${circuit}`}>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#ffc534] mb-1">{circuit}</h2>
            <p className="text-white/70 mb-4">These channels are {CIRCUITS[circuit]}.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {channels.filter((c) => c.circuit === circuit).map((c) => (
                <Link key={c.id} href={`/channels/${c.id}`}>
                  <div className="h-full bg-white/5 border border-white/10 rounded-lg p-5 hover:border-primary transition-colors cursor-pointer" data-testid={`link-channel-${c.id}`}>
                    <p className="font-semibold text-white">{c.id}: {c.name}</p>
                    <p className="text-sm text-white/60 mt-1">{c.centers[0]} and {c.centers[1]}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="bg-white/5 border border-white/10 rounded-lg p-6 text-center" data-testid="section-channels-app">
          <p className="text-white/85 mb-5">
            Not sure which channels you have? The Alignment Zone works out your chart from your birth details.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={PLAY_URL_CHANNELS} target="_blank" rel="noopener noreferrer">
              <Button className="rounded-full gap-2 w-full sm:w-auto" data-testid="button-channels-play">
                <Smartphone className="w-4 h-4" /> Get it on Google Play <ExternalLink className="w-4 h-4" />
              </Button>
            </a>
            <Link href="/iphone">
              <Button variant="outline" className="rounded-full w-full sm:w-auto" data-testid="button-channels-iphone">
                iPhone and iPad: early access
              </Button>
            </Link>
          </div>
        </section>
      </div>
      <SocialFooter />
      <BottomNavigation />
    </div>
  );
}
