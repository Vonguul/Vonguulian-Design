import { useEffect, useState } from "react";
import { Link, useRoute } from "wouter";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { usePageMeta } from "@/hooks/usePageMeta";
import { pageData } from "@/lib/pageData";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import SocialFooter from "@/components/SocialFooter";
import BottomNavigation from "@/components/BottomNavigation";
import NewsletterSection from "@/components/NewsletterSection";

/**
 * Guides: longer how-to articles at /guides/:slug. Each guide's text is /public/guides/<slug>.md; its title and
 * description live in GUIDES below. (The welcome guide keeps its own page, /starting-point.)
 * Affiliate links get rel="sponsored", and every guide that has one carries the commission disclosure in its text.
 */
const GUIDES: Record<string, { title: string; description: string; eyebrow: string }> = {
  "ai-video-small-team": {
    title: "How a Small Team Makes Daily Videos with AI Voice and Captions",
    description:
      "How Vonguul posts short videos every day without a full-time editor: one template, AI voiceovers, captions from speech-to-text, music levels, and honest AI labels.",
    eyebrow: "Behind the scenes",
  },
};

const SPONSORED = /(^https?:\/\/)?(try\.elevenlabs\.io)\//i;

export default function Guide() {
  useScrollMemory();
  const [, params] = useRoute("/guides/:slug");
  const slug = params?.slug ?? "";
  const guide = GUIDES[slug];
  usePageMeta({
    title: guide ? `${guide.title} - Vonguul` : "Guide not found - Vonguul",
    description: guide?.description ?? "This guide isn't here.",
  });
  const [content, setContent] = useState<string | null>(() => pageData(`/guides/${slug}.md`));
  const [error, setError] = useState(false);

  useEffect(() => {
    const ready = pageData<string>(`/guides/${slug}.md`);
    setContent(ready);
    setError(false);
    if (!guide || ready) return;
    fetch(`/guides/${slug}.md`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.text();
      })
      .then(setContent)
      .catch(() => setError(true));
  }, [slug, guide]);

  return (
    <div className="min-h-screen bg-black text-white">
      <article className="max-w-3xl mx-auto px-4 py-16" data-testid={`article-guide-${slug}`}>
        {!guide ? (
          <h1 className="font-serif text-3xl font-bold text-white">This guide isn't here.</h1>
        ) : (
          <>
            <p className="uppercase tracking-[0.25em] text-xs font-semibold text-primary mb-4">{guide.eyebrow}</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-10" data-testid="text-guide-title">
              {guide.title}
            </h1>
            {error && <p className="text-white/80">The guide couldn't load. Please refresh the page.</p>}
            {!content && !error && <p className="text-white/60">Loading the guide...</p>}
            {content && (
              <div
                className="prose prose-invert prose-sm md:prose-base max-w-none
                prose-headings:font-serif prose-headings:font-bold prose-headings:text-white
                prose-h2:text-3xl prose-h2:text-[#ffc534] prose-h2:mt-14 prose-h3:text-xl
                prose-p:text-white/80 prose-li:text-white/80 prose-strong:text-white
                prose-a:text-primary prose-li:marker:text-primary prose-em:text-white/70"
                data-testid="guide-content"
              >
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    a: ({ node, href, children, ...props }) => {
                      const external = !!href && /^https?:\/\//i.test(href);
                      const sponsored = !!href && SPONSORED.test(href);
                      return (
                        <a
                          href={href}
                          {...props}
                          {...(external ? { target: "_blank" } : {})}
                          rel={sponsored ? "sponsored noopener noreferrer" : external ? "noopener noreferrer" : undefined}
                        >
                          {children}
                        </a>
                      );
                    },
                  }}
                >
                  {content}
                </ReactMarkdown>
              </div>
            )}
          </>
        )}
        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <NewsletterSection
            variant="dark"
            place="guide"
            title="Get Vonguul's next guide"
            description="Guides and updates on what we're building arrive by email first. Subscribe and get our free guide, The Starting Point You Should've Had, as soon as you confirm."
          />
          <p className="text-white/80 mt-8 mb-3">Other free ways to support what we're building:</p>
          <Link href="/support" className="text-primary underline underline-offset-4 hover:opacity-80" data-testid="link-guide-support">
            Support Vonguul
          </Link>
        </div>
      </article>
      <SocialFooter />
      <BottomNavigation />
    </div>
  );
}
