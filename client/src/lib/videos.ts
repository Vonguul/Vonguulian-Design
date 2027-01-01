/**
 * The founder's videos shown on this site, by YouTube id. FounderVideo turns these into the labels Google reads
 * (schema.org VideoObject), so a video can't be added to a page without them. Dates and lengths come from YouTube.
 */
export const VIDEOS = {
  lbzkuSy0_RU: {
    name: "What is Vonguul? The founder explains",
    description:
      "Vonguul is a culture with one rule: do not impose yourself onto others without their consent. The founder on the rule, why Vonguul started, what the name means, and the culture being built.",
    uploaded: "2026-12-31T20:33:40-08:00",
    seconds: 283,
  },
  eCczV7UN0pA: {
    name: "Vonguul has one rule. That's it.",
    description: "Where Vonguul's one rule came from: looking at the golden rule, and the one case where it falls apart.",
    uploaded: "2026-12-21T03:37:34-08:00",
    seconds: 51,
  },
  Hzv1bTMUGRg: {
    name: "The golden rule, and the one case where it falls apart",
    description: "The golden rule falls apart in one case. Here it is, and the one rule Vonguul uses instead, in 24 seconds.",
    uploaded: "2026-12-26T09:30:48-08:00",
    seconds: 24,
  },
  MORQ2MofRzw: {
    name: "Why I started Vonguul",
    description: "The founder listened to people complain for years about the same problems, and started Vonguul to solve them.",
    uploaded: "2026-12-23T09:31:33-08:00",
    seconds: 41,
  },
  WgZ54YNPXhw: {
    name: "The difference between a community and a culture",
    description: "A community is the people. The culture is what the people do together: the music, the art, how we raise children, how we celebrate and how we mourn.",
    uploaded: "2026-12-31T09:31:22-08:00",
    seconds: 43,
  },
  "hP-BljyazHk": {
    name: "Mindset, not demographics",
    description: "Not your race, not your religion, not the choices you've made for yourself. The only thing Vonguul cares about is your mindset.",
    uploaded: "2026-12-30T09:31:52-08:00",
    seconds: 19,
  },
} as const;

export type VideoId = keyof typeof VIDEOS;

/** What Google needs to know about a video, as JSON for a script tag. */
export function videoLabel(id: VideoId, cover: string) {
  const v = VIDEOS[id];
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.name,
    description: v.description,
    thumbnailUrl: [`https://vonguul.com/media/founder/${cover}.webp`, `https://i.ytimg.com/vi/${id}/hqdefault.jpg`],
    uploadDate: v.uploaded,
    duration: `PT${Math.floor(v.seconds / 60)}M${v.seconds % 60}S`,
    embedUrl: `https://www.youtube.com/embed/${id}`,
    publisher: { "@type": "Organization", name: "Vonguul", url: "https://vonguul.com" },
  }).replace(/</g, "\\u003c");
}
