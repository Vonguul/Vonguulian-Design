import { useState } from "react";
import { Link } from "wouter";
import { X } from "lucide-react";
import { DISCORD_WEBSITE, nextQa } from "@/lib/liveQa";

const key = (id: string) => `vonguul-qa-banner-${id}`;

function wasClosed(id: string) {
  try {
    return localStorage.getItem(key(id)) === "closed";
  } catch {
    return false;
  }
}

/** A slim strip under the header for the next live Q&A. Closing it hides that call only; the next one shows again. */
export default function LiveQaBanner() {
  const [closedId, setClosedId] = useState("");
  const qa = nextQa();
  if (!qa || closedId === qa.id || wasClosed(qa.id)) return null;
  const close = () => {
    setClosedId(qa.id);
    try {
      localStorage.setItem(key(qa.id), "closed");
    } catch {
      // private browsing: it just comes back on the next visit
    }
  };
  return (
    <aside aria-label="Live Q&A" className="bg-[#d9a520] text-black" data-testid="banner-live-qa">
      <div className="max-w-7xl mx-auto pl-4 pr-2 py-1 flex items-center gap-3">
        <p className="flex-1 text-sm md:text-base leading-snug py-2">
          <strong>Live Q&amp;A with the founder:</strong> {qa.when}, on Discord. Open to anyone, no membership needed.{" "}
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
