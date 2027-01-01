import { Link } from "wouter";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import SocialFooter from "@/components/SocialFooter";
import BottomNavigation from "@/components/BottomNavigation";
import FounderVideo from "@/components/FounderVideo";
import AddToCalendar from "@/components/AddToCalendar";
import { nextQa } from "@/lib/liveQa";
import { Scale, Cpu, GraduationCap, Shield, HeartPulse } from "lucide-react";

/**
 * Where Buttondown sends new subscribers after they click "confirm".
 * Stands in for a custom welcome email (Buttondown's custom transactional
 * emails need a paid plan). Subscribers are not addressed as Vonguulians:
 * only people who pass testing are.
 */
const pillars = [
  { icon: Scale, title: "Administration" },
  { icon: Cpu, title: "Technology" },
  { icon: GraduationCap, title: "Education" },
  { icon: Shield, title: "Private Security" },
  { icon: HeartPulse, title: "Medicine" },
];

const block = "bg-white/5 border border-primary/30 rounded-lg p-6 md:p-8 text-left";
const heading = "font-serif text-2xl md:text-3xl font-bold text-[#ffc534] mb-3";
const body = "text-lg text-white/80 leading-relaxed";
const DISCORD_WELCOME = "https://discord.gg/JdnF8gwpYy"; // tracked "welcome page" invite
const link = "text-primary underline underline-offset-4 hover:opacity-80";

export default function Welcome() {
  useScrollMemory();
  usePageMeta({
    title: "Welcome to Vonguul",
    description: "Your Vonguul newsletter subscription is confirmed. Here is what Vonguul is about and what to expect.",
  });

  const qa = nextQa();

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="py-20 px-4" data-testid="section-welcome">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="uppercase tracking-[0.25em] text-xs font-semibold text-primary mb-4" data-testid="text-welcome-status">
              Subscription confirmed
            </p>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6" data-testid="text-welcome-title">
              Welcome to Vonguul
            </h1>
            <p className={body}>
              You're now connected to Vonguul: a new community created to support ourselves efficiently, and a
              culture designed to thrive in an ever-changing environment.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border-2 border-primary bg-primary/10 p-6 md:p-8 text-center" data-testid="block-free-guide">
              <p className="uppercase tracking-[0.25em] text-xs font-semibold text-primary mb-3">Your free guide</p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-3">The Starting Point You Should've Had</h2>
              <p className={`${body} mb-6`}>
                A simple guide to three key areas of life: your purpose, money and relationships.
              </p>
              <Link
                href="/starting-point"
                className="inline-block rounded-full bg-primary px-8 py-3 font-semibold text-black hover:opacity-90"
                data-testid="link-welcome-guide"
              >
                Read the guide
              </Link>
            </div>

            <div className={`${block} flex flex-col md:flex-row items-center gap-8`}>
              <div>
                <h2 className={heading}>Our one rule</h2>
                <p className={body}>
                  Do not impose yourself onto others without their consent. We don't care about your religion, your
                  politics or your affiliations. We care about your mindset.
                </p>
              </div>
              <div className="w-full max-w-[220px] shrink-0">
                <FounderVideo id="Hzv1bTMUGRg" cover="one-rule" title="Vonguul's one rule, from the founder" />
                <p className="text-sm text-white/70 mt-3 text-center">Hear it from the founder in 24 seconds.</p>
              </div>
            </div>

            <div className={block} data-testid="block-take-part">
              <h2 className={heading}>You can take part today</h2>
              <p className={`${body} mb-5`}>
                You don't have to join. None of this makes you a member of Vonguul, and nobody will test you for it.
              </p>
              <ul className={`${body} space-y-3`}>
                {qa && (
                  <li data-testid="text-welcome-qa">
                    <strong className="text-white">Come to the next live Q&amp;A:</strong> {qa.when}, on our Discord. Ask
                    the founder a question, or just listen.
                    <div className="mt-3">
                      <AddToCalendar qa={qa} />
                    </div>
                  </li>
                )}
                <li>
                  <a href={DISCORD_WELCOME} target="_blank" rel="noopener noreferrer" className={link} data-testid="link-welcome-discord">Open the Discord</a>: read along or join a conversation
                </li>
                <li>
                  <Link href="/ideas" className={link} data-testid="link-welcome-ideas">Read the ideas</Link>: short reads in the founder's words
                </li>
                <li>
                  <Link href="/take-part" className={link} data-testid="link-welcome-take-part">See every way to take part</Link>
                </li>
              </ul>
            </div>

            <div className={block}>
              <h2 className={heading}>Five pillars</h2>
              <p className={`${body} mb-5`}>
                We believe a structured approach to these five is the key to an economical system designed for our
                growth and development.
              </p>
              <div className="flex flex-wrap gap-3">
                {pillars.map(({ icon: Icon, title }) => (
                  <span key={title} className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-sm text-white">
                    <Icon className="w-4 h-4 text-primary" />
                    {title}
                  </span>
                ))}
              </div>
            </div>

            <div className={block}>
              <h2 className={heading}>Membership is separate</h2>
              <p className={body}>
                You can't become a member simply by wanting to. Everyone is tested, even the founders, and future generations will
                be tested through a coming of age ceremony. Testing isn't open to the public yet, and the newsletter is
                where you'll hear about it first.
              </p>
            </div>

            <div className={block}>
              <h2 className={heading}>What to expect</h2>
              <p className={body}>
                No set schedule and no spam. When something real happens (a launch, a new business, a lesson learned),
                you'll get a transmission. Catch up on past ones in the{" "}
                <a href="https://buttondown.com/Vonguul/archive/" target="_blank" rel="noopener noreferrer" className={link} data-testid="link-welcome-archive">
                  newsletter archive
                </a>
                .
              </p>
            </div>

            <div className={block}>
              <h2 className={heading}>Explore</h2>
              <ul className={`${body} space-y-2`}>
                <li>
                  <Link href="/" className={link} data-testid="link-welcome-home">vonguul.com</Link>: who we are and what we're building
                </li>
                <li>
                  <Link href="/app" className={link} data-testid="link-welcome-app">The Alignment Zone</Link>: our app, on Google Play
                </li>
                <li>
                  <Link href="/support" className={link} data-testid="link-welcome-support">Support Vonguul</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-14">
            <p className="font-serif text-2xl md:text-3xl text-white mb-4">
              To be Vonguulian is to be utterly and completely free.
            </p>
            <p className={body}>
              The name originally meant "From a negative place, that the people made great." Remember where we came from.
            </p>
          </div>
        </div>
      </section>
      <SocialFooter />
      <BottomNavigation />
    </div>
  );
}
