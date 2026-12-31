import { useState } from "react";
import { Play } from "lucide-react";

interface FounderVideoProps {
  /** The YouTube video id */
  id: string;
  /** The cover picture's name in /public/media/founder, without .webp */
  cover: string;
  title: string;
}

/** A vertical founder video. Nothing loads from YouTube until someone presses play. */
export default function FounderVideo({ id, cover, title }: FounderVideoProps) {
  const [playing, setPlaying] = useState(false);
  return (
    <div
      className="relative w-full max-w-[270px] aspect-[9/16] rounded-lg overflow-hidden border border-primary/30 bg-black"
      data-testid={`video-${cover}`}
    >
      {playing ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 w-full h-full focus-visible:outline focus-visible:outline-4 focus-visible:outline-primary"
        >
          <img src={`/media/founder/${cover}.webp`} alt="" width={540} height={960} loading="lazy" className="w-full h-full object-cover" />
          <span className="absolute top-3 right-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-black shadow-lg transition-transform group-hover:scale-110">
            <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />
          </span>
        </button>
      )}
    </div>
  );
}
