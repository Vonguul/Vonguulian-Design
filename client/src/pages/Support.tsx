import { usePageMeta } from "@/hooks/usePageMeta";
import { Button } from "@/components/ui/button";
import { Heart, ArrowRight, UserPlus, Mail, Star, MessageCircle, AudioLines } from "lucide-react";
import { Link } from "wouter";
import NewsletterSection from "@/components/NewsletterSection";

// Tracked Discord invites (see C:\Users\laker\Documents\Vonguul Discord\invites.json)
const DISCORD_WEBSITE = "https://discord.gg/z5AJnTgkEt";
const DISCORD_MEMBERS = "https://discord.gg/gySXrzQF3M";
const PLAY = "https://play.google.com/store/apps/details?id=com.alignment.zone";
// ElevenLabs affiliate link (PartnerStack). Always shown with the commission disclosure, rel="sponsored".
const ELEVENLABS = "https://try.elevenlabs.io/9ih3bc325ni2";

const ways = [
  {
    icon: UserPlus,
    title: "Bring someone",
    text: "Know someone who can follow the one rule? Send them our invite: discord.gg/gySXrzQF3M",
    href: DISCORD_MEMBERS,
    label: "Copy or share the invite",
    testId: "invite",
  },
  {
    icon: Mail,
    title: "Get the newsletter",
    text: "Updates on the movement, and the first word when membership testing opens.",
    href: "/join",
    label: "Subscribe",
    testId: "newsletter",
    internal: true,
  },
  {
    icon: Star,
    title: "Rate The Alignment Zone",
    text: "Download our app and leave an honest review on Google Play. Reviews help new people find it.",
    href: PLAY,
    label: "Open Google Play",
    testId: "app",
  },
  {
    icon: MessageCircle,
    title: "Join the conversation",
    text: "Answer the weekly question in #pillars, and bring your questions to the monthly live Q&A with the founder.",
    href: DISCORD_WEBSITE,
    label: "Open the Discord",
    testId: "conversation",
  },
];

export default function Support() {
  usePageMeta({
    title: "Support Vonguul: Free Ways to Help - Vonguul",
    description: "Free ways to support Vonguul: invite someone, get the newsletter, rate The Alignment Zone, and join the conversation.",
  });

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">
      <section className="bg-black py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-[#d9a520]/10 px-4 py-2 rounded-full mb-6">
            <Heart className="w-4 h-4 text-[#d9a520]" />
            <span className="text-sm font-medium text-[#d9a520]">Support Vonguul</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-5">
            Support in Passing
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            You can help Vonguul keep building toward a more thoughtful, capable, and connected future — without making a separate donation.
          </p>
        </div>
      </section>
      <main className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <section className="mb-16" aria-labelledby="ways-title" data-testid="section-ways-to-help">
            <h2 id="ways-title" className="font-serif text-3xl font-bold text-[#d9a520] text-center mb-3">
              Ways to help, all free
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-8">
              None of these cost you anything. Pick whatever fits.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {ways.map(({ icon: Icon, title, text, href, label, testId, internal }) => (
                <div key={testId} className="border border-black/10 dark:border-white/10 rounded-lg p-6 flex flex-col" data-testid={`way-${testId}`}>
                  <Icon className="w-7 h-7 text-[#d9a520] mb-4" />
                  <h3 className="font-serif text-xl font-bold mb-2">{title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-5 flex-1">{text}</p>
                  {internal ? (
                    <Link href={href} className="text-[#d9a520] font-semibold underline underline-offset-4" data-testid={`link-way-${testId}`}>
                      {label}
                    </Link>
                  ) : (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#d9a520] font-semibold underline underline-offset-4" data-testid={`link-way-${testId}`}>
                      {label}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>

          <div className="max-w-3xl mx-auto border border-black/10 dark:border-white/10 rounded-lg p-8 mb-12">
            <h2 className="font-serif text-2xl font-bold text-center mb-4">
              Why this matters
            </h2>
            <p className="text-muted-foreground text-center leading-relaxed max-w-2xl mx-auto">
              Every small act of support helps Vonguul create more educational resources, thoughtful tools, and spaces for people committed to growing themselves and the world around them.
            </p>
          </div>

          <section className="max-w-3xl mx-auto mb-16" aria-labelledby="tools-title" data-testid="section-tools">
            <h2 id="tools-title" className="font-serif text-3xl font-bold text-[#d9a520] text-center mb-6">
              Tools we build with
            </h2>
            <div className="border border-black/10 dark:border-white/10 rounded-lg p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start" data-testid="tool-elevenlabs">
              <AudioLines className="w-10 h-10 text-[#d9a520] flex-shrink-0" />
              <div>
                <h3 className="font-serif text-xl font-bold mb-2">ElevenLabs</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The voiceovers on our videos, the captions on our founder videos, and The Alignment Zone's sound
                  effects, soundscapes and guided-audio voice are all made with ElevenLabs. If you want to make your
                  own, sign up through our link: Vonguul earns a commission, at no extra cost to you.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href={ELEVENLABS} target="_blank" rel="sponsored noopener noreferrer" className="text-[#d9a520] font-semibold underline underline-offset-4" data-testid="link-tool-elevenlabs">
                    Try ElevenLabs
                  </a>
                  <Link href="/guides/ai-video-small-team" className="text-[#d9a520] font-semibold underline underline-offset-4" data-testid="link-tool-guide">
                    See how we use it
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <div className="max-w-3xl mx-auto mb-10">
            <NewsletterSection
              place="support"
              title="The easiest way to help: subscribe"
              description="Updates on the movement, and the first word when membership testing opens. You also get our free guide as soon as you confirm."
            />
          </div>

          <div className="max-w-3xl mx-auto bg-black text-white rounded-lg p-6 md:p-8 text-center">
            <p className="text-sm text-white/60 leading-relaxed">
              Affiliate disclosure: Vonguul earns a commission when someone subscribes to ElevenLabs through our link. This does not change the price you pay.
            </p>
          </div>

          <div className="flex justify-center mt-10">
            <Link href="/">
              <Button variant="outline" size="lg" className="rounded-full px-8 gap-2">
                Return to Vonguul
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}