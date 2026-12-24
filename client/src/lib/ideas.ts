/**
 * Written versions of the founder's videos, at /ideas and /ideas/:slug. Each page's text is
 * /public/ideas/<slug>.md and uses only what the founder says in the video. `video` is added once that video is public.
 */
export interface Idea {
  slug: string;
  title: string;
  description: string;
  video?: string;
}

export const IDEAS: Idea[] = [
  {
    slug: "golden-rule",
    title: "The Golden Rule, and the One Case Where It Falls Apart",
    description:
      "Do unto others as you would have them do unto you works, except in one case. Here's where the golden rule falls apart, and the one rule Vonguul uses instead.",
    video: "https://youtube.com/shorts/eCczV7UN0pA",
  },
  {
    slug: "why-i-started-vonguul",
    title: "Why I Started Vonguul",
    description: "Years of listening to people with the same complaints and the same problems, and what the founder of Vonguul decided to do about it.",
    video: "https://youtube.com/shorts/MORQ2MofRzw",
  },
  {
    slug: "culture-not-just-a-community",
    title: "The Difference Between a Community and a Culture",
    description: "A community is the people. The culture is what the people do together. Why Vonguul is a culture, not just a community.",
  },
  {
    slug: "mindset-not-demographics",
    title: "Mindset, Not Demographics",
    description: "Not your race, not your religion, not the choices you've made for yourself. The only thing Vonguul cares about is your mindset.",
  },
  {
    slug: "leaders-not-workers",
    title: "Leaders, Not Workers",
    description: "Schools taught us to follow instruction. Vonguul starts with fundamentals, critical thinking and discernment, and what you do with them is up to you.",
  },
  {
    slug: "what-vonguul-means",
    title: "What the Name Vonguul Means",
    description: "Vonguul means \"from a negative place.\" Three more letters change the meaning to a place that the people made positive.",
  },
];
