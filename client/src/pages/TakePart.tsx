import { Link } from "wouter";
import { AudioLines, BookOpen, Mail, MessageCircle, MessagesSquare, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import SocialFooter from "@/components/SocialFooter";
import BottomNavigation from "@/components/BottomNavigation";
import { DISCORD_WEBSITE, nextQa } from "@/lib/liveQa";
import AddToCalendar from "@/components/AddToCalendar";

const heading = "font-serif text-3xl font-bold text-[#ffc534] mb-4";
const body = "text-lg text-white/80 leading-relaxed";
const link = "text-primary underline underline-offset-4 hover:opacity-80";

const ways = [
  { icon: MessageCircle, title: "Talk with us on Discord", text: "Read along, join a conversation, or answer the weekly question.", href: DISCORD_WEBSITE, label: "Open the Discord", external: true },
  { icon: AudioLines, title: "Come to a live Q&A", text: "The founder answers questions live on the first Tuesday of every month. Ask one, or just listen.", href: DISCORD_WEBSITE, label: "Find it on Discord", external: true },
  { icon: BookOpen, title: "Read the ideas", text: "Short reads in the founder's words, starting with the golden rule and where it falls apart.", href: "/ideas", label: "Read the ideas" },
  { icon: MessagesSquare, title: "Talk about it at home", text: "Free conversation cards about the one rule, and a booklet, for family or friends.", href: "/one-rule", label: "Get the cards and booklet" },
  { icon: Mail, title: "Get the newsletter", text: "Updates by email, and a free guide when you confirm.", href: "/join", label: "Subscribe" },
  { icon: Smartphone, title: "Use The Alignment Zone", text: "Our app, on Google Play, for anyone curious about Human Design as a tool for reflection.", href: "/app", label: "See the app" },
];

export default function TakePart() {
  useScrollMemory();
  usePageMeta({
    title: "Take Part Without Joining - Vonguul",
    description: "Anyone can talk with us, come to the live Q&A and read along. Taking part doesn't make you a member of Vonguul or sign you up to be tested.",
  });
  const qa = nextQa();
  return (
    <div className="min-h-screen bg-black text-white">
      <main id="main-content" className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">You don't have to join to take part</h1>
        <p className="text-xl text-white/80 leading-relaxed mb-12" data-testid="text-take-part-lead">
          Anyone can read along, talk with us and come to the live Q&amp;A. None of that makes you a member of Vonguul, and
          nobody will test you for it.
        </p>

        {qa && (
          <section className="border border-primary rounded-lg p-6 md:p-8 mb-14" aria-labelledby="qa-title" data-testid="card-next-qa">
            <h2 id="qa-title" className="font-serif text-2xl md:text-3xl font-bold mb-3">Next live Q&amp;A: {qa.when}</h2>
            <p className={`${body} mb-6`}>
              It's a voice call in the Town Hall room on our Discord. Bring a question, or just listen. If you'd rather not
              speak, type your question in the chat.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full">
                <a href={DISCORD_WEBSITE} target="_blank" rel="noopener noreferrer" data-testid="button-qa-discord">Open the Discord</a>
              </Button>
              <AddToCalendar qa={qa} />
            </div>
          </section>
        )}

        <section className="mb-14" aria-labelledby="ways-title">
          <h2 id="ways-title" className={heading}>Open to anyone</h2>
          <ul>
            {ways.map(({ icon: Icon, title, text, href, label, external }) => (
              <li key={title} className="border-t border-primary/30 py-6 flex gap-5">
                <Icon className="w-6 h-6 text-primary shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-xl font-bold">{title}</h3>
                  <p className="text-white/80 leading-relaxed mt-1 mb-2">{text}</p>
                  {external ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className={link}>{label}</a>
                  ) : (
                    <Link href={href} className={link}>{label}</Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-14" aria-labelledby="ask-title">
          <h2 id="ask-title" className={heading}>The one thing we ask</h2>
          <blockquote className="font-serif text-2xl md:text-3xl font-bold leading-snug">
            &ldquo;Do not impose yourself onto others without their consent.&rdquo;
          </blockquote>
        </section>

        <section aria-labelledby="membership-title" data-testid="section-membership">
          <h2 id="membership-title" className={heading}>Membership is separate</h2>
          <p className={`${body} mb-4`}>
            Every member of Vonguul is tested, even the founders. Testing isn't open to the public yet, and nothing on this
            page signs you up for it.
          </p>
          <p className={body}>
            If you ever want to know more about it, <Link href="/join" className={link}>the newsletter</Link> will say when
            it opens. If you never do, you're still welcome here.
          </p>
        </section>
      </main>
      <SocialFooter />
      <BottomNavigation />
    </div>
  );
}
