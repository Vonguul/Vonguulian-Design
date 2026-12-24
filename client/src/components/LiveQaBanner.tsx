import { useState } from "react";
import { Link } from "wouter";
import { X } from "lucide-react";
import { DISCORD_WEBSITE, LIVE_QA, qaIsAhead } from "@/lib/liveQa";

const KEY = `vonguul-qa-banner-${LIVE_QA.id}`;

function wasClosed() {
  try {
    return localStorage.getItem(KEY) === "closed";
  } catch {
    return false;
  }
}

/** A slim strip under the header until the live Q&A is over. Visitors can close it for good. */
export default function LiveQaBanner() {
  const [closed, setClosed] = useState(wasClosed);
  if (closed || !qaIsAhead()) return null;
  const close = () => {
    setClosed(true);
    try {
      localStorage.setItem(KEY, "closed");
    } catch {
      // private browsing: it just comes back on the next visit
    }
  };
  return (
    <aside aria-label="Live Q&A" className="bg-[#d9a520] text-black" data-testid="banner-live-qa">
      <div className="max-w-7xl mx-auto pl-4 pr-2 py-1 flex items-center gap-3">
        <p className="flex-1 text-sm md:text-base leading-snug py-2">
          <strong>Live Q&amp;A with the founder:</strong> {LIVE_QA.when}, on Discord. Open to anyone, no membership needed.{" "}
          <a href={DISCORD_WEBSITE} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2" data-testid="link-qa-discord">
            Open the Discord
          </a>{" "}
          or{" "}
          <Link href="/take-part" className="font-semibold underline underline-offset-2" data-testid="link-qa-take-part">
            see how it works
          </Link>
          .
        </p>
        <button type="button" onClick={close} aria-label="Close this notice" className="w-11 h-11 shrink-0 flex items-center justify-center rounded-full hover:bg-black/10" data-testid="button-qa-close">
          <X className="w-5 h-5" />
        </button>
      </div>
    </aside>
  );
}
