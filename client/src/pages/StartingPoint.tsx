import { useEffect, useState } from "react";
import { Link } from "wouter";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { usePageMeta } from "@/hooks/usePageMeta";
import { pageData } from "@/lib/pageData";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import SocialFooter from "@/components/SocialFooter";
import BottomNavigation from "@/components/BottomNavigation";

/**
 * "The Starting Point You Should've Had": the free guide new subscribers get.
 * Linked from /welcome (where Buttondown sends people after they confirm) and
 * promised in the signup copy. The text lives in /public/guides/starting-point.md.
 */
export default function StartingPoint() {
  useScrollMemory();
  usePageMeta({
    title: "The Starting Point You Should've Had - Vonguul",
    description: "A free Vonguul guide to three key areas of life: purpose, money and relationships.",
  });
  const [content, setContent] = useState<string | null>(() => pageData("/guides/starting-point.md"));
  const [error, setError] = useState(false);

  useEffect(() => {
    if (pageData("/guides/starting-point.md")) return;
    fetch("/guides/starting-point.md")
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.text();
      })
      .then(setContent)
      .catch(() => setError(true));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <article className="max-w-3xl mx-auto px-4 py-16" data-testid="article-starting-point">
        <p className="uppercase tracking-[0.25em] text-xs font-semibold text-primary mb-4">A free guide from Vonguul</p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-10" data-testid="text-guide-title">
          The Starting Point You Should've Had
        </h1>

        {error && (
          <p className="text-white/80">The guide couldn't load. Please refresh the page.</p>
        )}
        {!content && !error && <p className="text-white/60">Loading the guide...</p>}
        {content && (
          <div
            className="prose prose-invert prose-sm md:prose-base max-w-none
            prose-headings:font-serif prose-headings:font-bold prose-headings:text-white
            prose-h2:text-3xl prose-h2:text-[#ffc534] prose-h2:mt-14 prose-h3:text-xl
            prose-p:text-white/80 prose-li:text-white/80 prose-strong:text-white
            prose-blockquote:border-primary prose-blockquote:text-white/80
            prose-a:text-primary prose-li:marker:text-primary
            prose-table:text-sm prose-th:text-white prose-td:text-white/80"
            data-testid="guide-content"
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                // The formula table is wide: let it scroll sideways on phones.
                table: ({ node, ...props }) => (
                  <div className="overflow-x-auto">
                    <table {...props} />
                  </div>
                ),
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        )}

        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-white/80 mb-3">
            More transmissions arrive by email, including when membership testing opens.
          </p>
          <Link href="/join" className="text-primary underline underline-offset-4 hover:opacity-80" data-testid="link-guide-join">
            Subscribe at vonguul.com
          </Link>
          <p className="text-white/80 mt-6 mb-3">Want to talk about it?</p>
          <a href="https://discord.gg/JdnF8gwpYy" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4 hover:opacity-80" data-testid="link-guide-discord">
            Join the Vonguul Discord
          </a>
        </div>
      </article>
      <SocialFooter />
      <BottomNavigation />
    </div>
  );
}
