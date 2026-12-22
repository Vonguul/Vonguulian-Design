import { useState, type ClipboardEvent, type FormEvent } from "react";
import { Search, Link2, ExternalLink, Copy, Check, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AMAZON_DISCLOSURE, AMAZON_HOME, AMAZON_PROBLEM, AMAZON_TAG, convertPasted, type AmazonResult } from "@shared/amazon";

// Two ways to shop Amazon through Vonguul's Associates tag: Amazon's own search (a plain form that opens Amazon
// in a new tab on the visitor's click) and a product link converter. Amazon links keep the referrer (no
// "noreferrer") so Amazon sees the click came from vonguul.com, the site registered with the Associates program.
export default function AmazonTools() {
  const [link, setLink] = useState("");
  const [result, setResult] = useState<AmazonResult | null>(null);
  const [copied, setCopied] = useState(false);

  const convert = (text: string) => {
    setCopied(false);
    setResult(convertPasted(text));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    convert(link);
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text");
    if (!text) return;
    e.preventDefault();
    setLink(text.trim());
    convert(text);
  };

  const copy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="shop-amazon" className="mb-16 scroll-mt-24" aria-labelledby="amazon-title" data-testid="section-amazon-tools">
      <div className="text-center mb-8">
        <ShoppingCart className="w-9 h-9 text-[#d9a520] mx-auto mb-4" />
        <h2 id="amazon-title" className="font-serif text-3xl font-bold text-[#d9a520] mb-3">
          Shopping on Amazon anyway?
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Start here and Vonguul earns a small commission, at no extra cost to you. Only buy what you'd buy anyway.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <div className="border border-black/10 dark:border-white/10 rounded-lg p-6 flex flex-col" data-testid="amazon-search">
          <Search className="w-7 h-7 text-[#d9a520] mb-4" />
          <h3 className="font-serif text-xl font-bold mb-2">Search Amazon</h3>
          <p className="text-muted-foreground leading-relaxed mb-5">
            Type what you're looking for. Amazon's results open in a new tab, and what you buy in the next 24 hours
            supports Vonguul.
          </p>
          <form
            action="https://www.amazon.com/s"
            method="get"
            target="_blank"
            className="flex flex-col sm:flex-row gap-3"
            data-testid="form-amazon-search"
          >
            <label htmlFor="amazon-search-input" className="sr-only">
              Search Amazon
            </label>
            <Input
              id="amazon-search-input"
              name="k"
              type="search"
              required
              maxLength={200}
              placeholder="What are you looking for?"
              className="flex-1"
              autoComplete="off"
              data-testid="input-amazon-search"
            />
            <input type="hidden" name="tag" value={AMAZON_TAG} />
            <Button type="submit" className="gap-2 bg-[#d9a520] text-black hover:bg-[#c4921a]" data-testid="button-amazon-search">
              Search Amazon
              <ExternalLink className="w-4 h-4" />
            </Button>
          </form>
        </div>

        <div className="border border-black/10 dark:border-white/10 rounded-lg p-6 flex flex-col" data-testid="amazon-converter">
          <Link2 className="w-7 h-7 text-[#d9a520] mb-4" />
          <h3 className="font-serif text-xl font-bold mb-2">Have a product link?</h3>
          <p className="text-muted-foreground leading-relaxed mb-5">
            Paste an amazon.com product link and get one that supports Vonguul. Any other tracking in the link is removed.
          </p>
          <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3" data-testid="form-amazon-convert">
            <label htmlFor="amazon-link-input" className="sr-only">
              Amazon product link
            </label>
            <Input
              id="amazon-link-input"
              type="text"
              inputMode="url"
              value={link}
              onChange={(e) => {
                setLink(e.target.value);
                setResult(null);
              }}
              onPaste={onPaste}
              placeholder="https://www.amazon.com/..."
              className="flex-1"
              autoComplete="off"
              spellCheck={false}
              data-testid="input-amazon-link"
            />
            <Button type="submit" variant="outline" className="border-[#d9a520] text-[#d9a520] hover:bg-[#d9a520] hover:text-black" data-testid="button-amazon-convert">
              Convert
            </Button>
          </form>

          <div aria-live="polite" className="mt-4">
            {result?.ok && (
              <div className="rounded-md bg-[#d9a520]/10 border border-[#d9a520]/30 p-4" data-testid="amazon-result">
                <p className="text-sm font-semibold mb-2">Your Vonguul link</p>
                <Input
                  readOnly
                  value={result.url}
                  onFocus={(e) => e.currentTarget.select()}
                  className="font-mono text-xs mb-3"
                  aria-label="Your Vonguul Amazon link"
                  data-testid="output-amazon-link"
                />
                <div className="flex flex-wrap gap-3">
                  <a href={result.url} target="_blank" rel="sponsored noopener" data-testid="link-amazon-open">
                    <Button type="button" className="gap-2 bg-[#d9a520] text-black hover:bg-[#c4921a]">
                      Open on Amazon
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </a>
                  <Button type="button" variant="outline" className="gap-2" onClick={() => copy(result.url)} data-testid="button-amazon-copy">
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? "Copied" : "Copy link"}
                  </Button>
                </div>
              </div>
            )}
            {result && !result.ok && (
              <p className="text-sm text-red-600 dark:text-red-400" data-testid="amazon-error">
                {AMAZON_PROBLEM[result.reason]}
              </p>
            )}
            {!result && (
              <p className="text-xs text-muted-foreground">
                On a phone? The Amazon app's Share button gives a short a.co link, which can't be converted. Open the
                product in your browser and copy the address instead.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="text-center mt-6 space-y-2">
        <p className="text-sm">
          <a href={AMAZON_HOME} target="_blank" rel="sponsored noopener" className="text-[#d9a520] font-semibold underline underline-offset-4" data-testid="link-amazon-home">
            Or start at Amazon's home page
          </a>
          <span className="text-muted-foreground"> · In the Vonguul Discord, type /amazon for the same thing.</span>
        </p>
        <p className="text-xs text-muted-foreground" data-testid="text-amazon-disclosure">
          {AMAZON_DISCLOSURE}
        </p>
      </div>
    </section>
  );
}
