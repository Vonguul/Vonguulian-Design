import { useRef, useState } from "react";
import { Link } from "wouter";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import SocialFooter from "@/components/SocialFooter";
import BottomNavigation from "@/components/BottomNavigation";
import { CARDS } from "@/lib/cards";

const heading = "font-serif text-3xl font-bold text-[#ffc534] mb-4";
const body = "text-lg text-white/80 leading-relaxed";
const link = "text-primary underline underline-offset-4 hover:opacity-80";
const FIRST = 1; // the card on show before anyone draws one

/** Every card once, in a new order each time. */
function shuffled() {
  const order = CARDS.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function DrawACard() {
  const [current, setCurrent] = useState(FIRST);
  const left = useRef<number[]>([]);
  const draw = () => {
    if (!left.current.length) left.current = shuffled().filter((i) => i !== current);
    setCurrent(left.current.pop()!);
  };
  const card = CARDS[current];
  return (
    <div className="flex flex-col items-center gap-6" data-testid="draw-a-card">
      <div className="w-full max-w-[300px] aspect-[5/7] rounded-2xl bg-white text-black p-3 shadow-xl" aria-live="polite">
        <div className="h-full rounded-xl border-2 border-primary px-5 py-5 flex flex-col">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#7d5c08]" data-testid="text-card-group">{card.group}</p>
          <p className="my-auto font-serif text-2xl font-bold leading-snug" data-testid="text-card-question">{card.question}</p>
        </div>
      </div>
      <Button size="lg" className="rounded-full" onClick={draw} data-testid="button-draw-card">Draw another card</Button>
    </div>
  );
}

const downloads = [
  {
    title: "The cards, to print",
    text: "27 cards on three pages, and an optional back. Print at “Actual size” on Letter or A4 paper, then cut along the dotted lines.",
    file: "One-Rule-Conversation-Cards.pdf",
    picture: "cards",
    alt: "Three One Rule conversation cards",
    label: "Download the cards",
    more: { file: "One-Rule-Cards-For-Phones.pdf", label: "Or get the version for phones, one card at a time" },
  },
  {
    title: "The booklet",
    text: "Nine short reads from the founder, 16 small pages. Read it on a screen, or print it on both sides with “Booklet” and fold it.",
    file: "One-Rule-Booklet.pdf",
    picture: "booklet",
    alt: "The cover of the One Rule booklet",
    label: "Download the booklet",
  },
];

export default function OneRule() {
  useScrollMemory();
  usePageMeta({
    title: "One Rule: Free Conversation Cards and Booklet - Vonguul",
    description: "24 questions about asking first, saying no and living your own way, to talk about with family or friends. Free to print, and nobody has to join anything.",
  });
  return (
    <div className="min-h-screen bg-black text-white">
      <main id="main-content" className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Talk about the one rule</h1>
        <p className="text-xl text-white/80 leading-relaxed mb-4">
          &ldquo;Do not impose yourself onto others without their consent.&rdquo; It&rsquo;s one sentence, and there&rsquo;s a lot to say about it.
        </p>
        <p className={`${body} mb-12`}>
          These cards and this booklet are free to use, print and share with your family, your friends or a group. Using them
          doesn&rsquo;t make anyone a member of Vonguul.
        </p>

        <section className="mb-16" aria-labelledby="draw-title">
          <h2 id="draw-title" className={`${heading} text-center`}>Try one now</h2>
          <DrawACard />
        </section>

        <section className="mb-16" aria-labelledby="how-title">
          <h2 id="how-title" className={heading}>How it works</h2>
          <ol className={`${body} list-decimal pl-6 space-y-2 mb-4`}>
            <li>Take turns. Pick a card and read it out loud.</li>
            <li>Answer it, or pass. Nobody has to say why.</li>
            <li>Listen. Don&rsquo;t fix, correct or argue.</li>
          </ol>
          <p className={body}>
            <strong className="text-white">Passing is always fine.</strong> That&rsquo;s the one rule at work. There are no wrong answers.
          </p>
        </section>

        <section className="mb-16" aria-labelledby="download-title">
          <h2 id="download-title" className={heading}>Free downloads</h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {downloads.map((d) => (
              <div key={d.file} className="border border-primary/30 rounded-lg p-6 flex flex-col" data-testid={`download-${d.picture}`}>
                <img src={`/media/one-rule/${d.picture}.webp`} alt={d.alt} width={600} height={927} loading="lazy" className="w-44 h-auto mx-auto mb-6" />
                <h3 className="font-serif text-2xl font-bold mb-2">{d.title}</h3>
                <p className="text-white/80 leading-relaxed mb-6">{d.text}</p>
                <div className="mt-auto">
                  <Button asChild size="lg" className="rounded-full w-full whitespace-normal">
                    <a href={`/downloads/${d.file}`} download>
                      <Download className="w-5 h-5 mr-2" aria-hidden="true" />
                      {d.label}
                    </a>
                  </Button>
                  {d.more && (
                    <p className="mt-4 text-center">
                      <a href={`/downloads/${d.more.file}`} download className={link}>{d.more.label}</a>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16" aria-labelledby="night-title">
          <h2 id="night-title" className={heading}>Host a card night</h2>
          <div className="border border-primary/30 rounded-lg p-6 grid sm:grid-cols-[11rem_1fr] gap-8 items-center" data-testid="download-card-night">
            <img src="/media/one-rule/card-night.webp" alt="The one-page card night guide" width={720} height={932} loading="lazy" className="w-44 h-auto mx-auto rounded" />
            <div>
              <p className="text-white/80 leading-relaxed mb-4">
                30 minutes, a few people you like, and the cards. This one-page guide has an invitation to copy, four
                promises to read out loud, and what to do if it goes quiet.
              </p>
              <p className="text-white/80 leading-relaxed mb-6">
                It&rsquo;s your evening, not a Vonguul event. Hosting or coming doesn&rsquo;t make anyone a member.
              </p>
              <Button asChild size="lg" className="rounded-full whitespace-normal">
                <a href="/downloads/One-Rule-Card-Night-Guide.pdf" download>
                  <Download className="w-5 h-5 mr-2" aria-hidden="true" />
                  Download the guide
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section aria-labelledby="next-title">
          <h2 id="next-title" className={heading}>Want to keep talking?</h2>
          <p className={body}>
            Bring an answer to <Link href="/take-part" className={link}>the conversation</Link>, or read{" "}
            <Link href="/ideas" className={link}>the ideas</Link> behind the questions. You don&rsquo;t have to join anything.
          </p>
        </section>
      </main>
      <SocialFooter />
      <BottomNavigation />
    </div>
  );
}
