import { useEffect, useState } from "react";
import { Link, useRoute } from "wouter";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import SocialFooter from "@/components/SocialFooter";
import BottomNavigation from "@/components/BottomNavigation";
import NewsletterSection from "@/components/NewsletterSection";

/**
 * Transmissions: the public archive of the Vonguul newsletter (/transmissions and /transmissions/:slug).
 * Issues come from /api/transmissions, which applies the owner's publishing rules and sanitizes the HTML.
 */

// Audio versions (made by audio_transmission.py in the newsletter folder): /audio/transmissions/index.json
type AudioEntry = { file: string; seconds: number; voice: string };
function useAudioIndex() {
  const [index, setIndex] = useState<Record<string, AudioEntry>>({});
  useEffect(() => {
    fetch("/audio/transmissions/index.json")
      .then((r) => (r.ok ? r.json() : {}))
      .then((j: unknown) => setIndex(j && typeof j === "object" ? (j as Record<string, AudioEntry>) : {}))
      .catch(() => setIndex({}));
  }, []);
  return index;
}

type Issue = { slug: string; subject: string; description: string; publish_date: string | null; body?: string };

const DISCORD_WEBSITE = "https://discord.gg/z5AJnTgkEt";

function formatDate(value: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function SubscribeBox() {
  return (
    <div className="mt-16 pt-8 border-t border-white/10 text-center">
      <NewsletterSection
        variant="dark"
        place="transmission"
        title="Get the next transmission"
        description="New transmissions arrive by email first, including when membership testing opens. Subscribe and get our free guide as soon as you confirm."
      />
      <p className="text-white/80 mt-8 mb-3">Want to talk about it?</p>
      <a href={DISCORD_WEBSITE} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:opacity-80" data-testid="link-transmissions-discord">
        Join the Vonguul Discord
      </a>
    </div>
  );
}

function TransmissionList() {
  usePageMeta({
    title: "Transmissions: the Vonguul Newsletter Archive - Vonguul",
    description: "Every Vonguul newsletter in one place: updates on the movement, The Alignment Zone, and the businesses that fund Vonguul's growth.",
  });
  const [issues, setIssues] = useState<Issue[] | null>(null);
  const audioIndex = useAudioIndex();
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/transmissions")
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then(setIssues)
      .catch(() => setError(true));
  }, []);

  return (
    <article className="max-w-3xl mx-auto px-4 py-16" data-testid="page-transmissions">
      <p className="uppercase tracking-[0.25em] text-xs font-semibold text-primary mb-4">The Vonguul newsletter</p>
      <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">Transmissions</h1>
      <p className="text-white/80 text-lg mb-12">
        Updates on the movement, The Alignment Zone, and the businesses that fund Vonguul's growth. They arrive by
        email first and live here after.
      </p>
      {error && <p className="text-white/80">The archive couldn't load. Please refresh the page.</p>}
      {!issues && !error && <p className="text-white/60">Loading transmissions...</p>}
      {issues && issues.length === 0 && <p className="text-white/80">The first transmission is on its way.</p>}
      {issues && issues.length > 0 && (
        <ul className="space-y-6">
          {issues.map((issue) => (
            <li key={issue.slug}>
              <Link href={`/transmissions/${issue.slug}`} className="block rounded-lg border border-white/10 p-6 hover:border-primary transition-colors" data-testid={`link-transmission-${issue.slug}`}>
                <p className="text-sm text-white/50 mb-2">{formatDate(issue.publish_date)}</p>
                <h2 className="font-serif text-2xl font-bold text-white mb-2">{issue.subject}</h2>
                {issue.description && <p className="text-white/70">{issue.description}</p>}
                {audioIndex[issue.slug] && (
                  <p className="text-sm text-primary mt-2" data-testid={`audio-badge-${issue.slug}`}>
                    Audio version, about {Math.max(1, Math.round(audioIndex[issue.slug].seconds / 60))} min
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
      <SubscribeBox />
    </article>
  );
}

function TransmissionDetail({ slug }: { slug: string }) {
  const [issue, setIssue] = useState<Issue | null>(null);
  const [error, setError] = useState<"missing" | "failed" | null>(null);
  const audio = useAudioIndex()[slug];
  usePageMeta({
    title: issue ? `${issue.subject} - Vonguul Transmissions` : "Transmissions - Vonguul",
    description: issue?.description || "A transmission from the Vonguul newsletter.",
  });

  useEffect(() => {
    setIssue(null);
    setError(null);
    fetch(`/api/transmissions?slug=${encodeURIComponent(slug)}`)
      .then((r) => {
        if (r.status === 404) throw new Error("missing");
        if (!r.ok) throw new Error("failed");
        return r.json();
      })
      .then(setIssue)
      .catch((e) => setError(e.message === "missing" ? "missing" : "failed"));
  }, [slug]);

  return (
    <article className="max-w-3xl mx-auto px-4 py-16" data-testid="page-transmission">
      <Link href="/transmissions" className="text-primary underline underline-offset-4 hover:opacity-80 text-sm" data-testid="link-back-transmissions">
        All transmissions
      </Link>
      {error === "missing" && <h1 className="font-serif text-3xl font-bold text-white mt-8">This transmission isn't here.</h1>}
      {error === "failed" && <p className="text-white/80 mt-8">The transmission couldn't load. Please refresh the page.</p>}
      {!issue && !error && <p className="text-white/60 mt-8">Loading...</p>}
      {issue && (
        <>
          <p className="text-sm text-white/50 mt-8 mb-3">{formatDate(issue.publish_date)}</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-10" data-testid="text-transmission-title">{issue.subject}</h1>
          {audio && (
            <div className="rounded-lg border border-white/10 bg-white/5 p-4 mb-10" data-testid="transmission-audio">
              <p className="text-sm text-white/70 mb-3">
                Listen to this transmission (about {Math.max(1, Math.round(audio.seconds / 60))} min). Read by an AI voice from ElevenLabs.
              </p>
              <audio controls preload="none" src={audio.file} className="w-full" />
            </div>
          )}
          {/* Server-sanitized HTML from /api/transmissions (the owner's own newsletter) */}
          <div
            className="prose prose-invert prose-sm md:prose-base max-w-none
            prose-headings:font-serif prose-headings:font-bold prose-headings:text-white
            prose-h2:text-3xl prose-h2:text-[#ffc534] prose-h2:mt-14 prose-h3:text-xl
            prose-p:text-white/80 prose-li:text-white/80 prose-strong:text-white
            prose-blockquote:border-primary prose-blockquote:text-white/80
            prose-a:text-primary prose-li:marker:text-primary prose-img:rounded-lg"
            data-testid="transmission-body"
            dangerouslySetInnerHTML={{ __html: issue.body ?? "" }}
          />
        </>
      )}
      <SubscribeBox />
    </article>
  );
}

export default function Transmissions() {
  useScrollMemory();
  const [isDetail, params] = useRoute("/transmissions/:slug");
  return (
    <div className="min-h-screen bg-black text-white">
      {isDetail && params ? <TransmissionDetail slug={params.slug} /> : <TransmissionList />}
      <SocialFooter />
      <BottomNavigation />
    </div>
  );
}
