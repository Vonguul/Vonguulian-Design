import { useEffect, useState } from "react";
import { Link, useRoute } from "wouter";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowRight, PlayCircle } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { pageData } from "@/lib/pageData";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import NewsletterSection from "@/components/NewsletterSection";
import SocialFooter from "@/components/SocialFooter";
import BottomNavigation from "@/components/BottomNavigation";
import { IDEAS } from "@/lib/ideas";

const eyebrow = "uppercase tracking-[0.25em] text-xs font-semibold text-primary mb-4";
const link = "text-primary underline underline-offset-4 hover:opacity-80";

export function IdeasIndex() {
  useScrollMemory();
  usePageMeta({
    title: "Ideas Behind Vonguul, in the Founder's Words - Vonguul",
    description: "Short reads from the founder of Vonguul: the golden rule and where it falls apart, saying no without guilt, family, culture, mindset and leadership.",
  });
  return (
    <div className="min-h-screen bg-black text-white">
      <main id="main-content" className="max-w-3xl mx-auto px-4 py-16">
        <p className={eyebrow}>Ideas</p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">In the founder's words</h1>
        <p className="text-lg text-white/80 leading-relaxed mb-12">Short reads from the founder's videos and conversations. Start with the golden rule.</p>
        <ul data-testid="list-ideas">
          {IDEAS.map((idea) => (
            <li key={idea.slug} className="border-t border-primary/30">
              <Link href={`/ideas/${idea.slug}`} className="group block py-7" data-testid={`link-idea-${idea.slug}`}>
                <h2 className="font-serif text-2xl font-bold text-[#ffc534] group-hover:underline underline-offset-4">{idea.title}</h2>
                <p className="text-white/80 leading-relaxed mt-2">{idea.description}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-16">
          <NewsletterSection
            variant="dark"
            place="ideas"
            title="Get Vonguul's updates by email"
            description="New reads and what we're building arrive by email first. Subscribe and get our free guide, The Starting Point You Should've Had, as soon as you confirm."
          />
        </div>
      </main>
      <SocialFooter />
      <BottomNavigation />
    </div>
  );
}

export default function IdeaPage() {
  useScrollMemory();
  const [, params] = useRoute("/ideas/:slug");
  const slug = params?.slug ?? "";
  const at = IDEAS.findIndex((i) => i.slug === slug);
  const idea = at < 0 ? undefined : IDEAS[at];
  const next = IDEAS[(at + 1) % IDEAS.length];
  usePageMeta({
    title: idea ? `${idea.title} - Vonguul` : "Page not found - Vonguul",
    description: idea?.description ?? "This page isn't here.",
  });
  const [content, setContent] = useState<string | null>(() => pageData(`/ideas/${slug}.md`));
  const [error, setError] = useState(false);

  useEffect(() => {
    let current = true;
    const ready = pageData<string>(`/ideas/${slug}.md`);
    setContent(ready);
    setError(false);
    if (!idea || ready) return;
    fetch(`/ideas/${slug}.md`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.text();
      })
      .then((t) => current && setContent(t))
      .catch(() => current && setError(true));
    return () => {
      current = false;
    };
  }, [slug, idea]);

  return (
    <div className="min-h-screen bg-black text-white">
      <main id="main-content" className="max-w-3xl mx-auto px-4 py-16">
        {!idea ? (
          <>
            <h1 className="font-serif text-3xl font-bold mb-6">This page isn't here.</h1>
            <Link href="/ideas" className={link}>See all the ideas</Link>
          </>
        ) : (
          <article data-testid={`article-idea-${slug}`}>
            <p className={eyebrow}>From the founder of Vonguul</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-8" data-testid="text-idea-title">{idea.title}</h1>
            {idea.video && (
              <a href={idea.video} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 mb-10 ${link}`} data-testid="link-idea-video">
                <PlayCircle className="w-5 h-5" />
                Watch the video
              </a>
            )}
            {error && <p className="text-white/80">The text couldn't load. Please refresh the page.</p>}
            {!content && !error && <p className="text-white/60">Loading...</p>}
            {content && (
              <div
                className="prose prose-invert md:prose-lg max-w-none
                prose-headings:font-serif prose-headings:font-bold prose-h2:text-[#ffc534] prose-h2:mt-12
                prose-p:text-white/80 prose-li:text-white/80 prose-strong:text-white prose-em:text-white
                prose-blockquote:border-primary prose-blockquote:not-italic prose-blockquote:font-serif prose-blockquote:text-white
                prose-a:text-primary prose-li:marker:text-primary"
                data-testid="idea-content"
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
              </div>
            )}
            <div className="mt-16 pt-8 border-t border-primary/30 flex flex-col sm:flex-row gap-6 sm:justify-between">
              <Link href={`/ideas/${next.slug}`} className={`inline-flex items-center gap-2 ${link}`} data-testid="link-idea-next">
                Next: {next.title}
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
              <Link href="/take-part" className={link} data-testid="link-idea-take-part">Take part, no joining needed</Link>
            </div>
            <div className="mt-16">
              <NewsletterSection
                variant="dark"
                place="ideas"
                title="Get Vonguul's updates by email"
                description="New reads and what we're building arrive by email first. Subscribe and get our free guide, The Starting Point You Should've Had, as soon as you confirm."
              />
            </div>
          </article>
        )}
      </main>
      <SocialFooter />
      <BottomNavigation />
    </div>
  );
}
