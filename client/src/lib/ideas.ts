/**
 * Short reads at /ideas and /ideas/:slug. Each page's text is /public/ideas/<slug>.md. The first six are written
 * versions of the founder's videos and use only what the founder says there; `video` (its YouTube id) is added once that
 * video is public, with its details in lib/videos.ts and its cover in /public/media/founder/<slug>.webp. The later ones come from answers the founder gave to people's questions on Threads.
 */
import type { VideoId } from "./videos";

export interface Idea {
  slug: string;
  title: string;
  description: string;
  video?: VideoId;
  /** The cover picture, when it isn't named after the slug */
  cover?: string;
}

export const IDEAS: Idea[] = [
  {
    slug: "golden-rule",
    title: "The Golden Rule, and the One Case Where It Falls Apart",
    description:
      "Do unto others as you would have them do unto you works, except in one case. Here's where the golden rule falls apart, and the one rule Vonguul uses instead.",
    video: "eCczV7UN0pA",
    cover: "one-rule",
  },
  {
    slug: "why-i-started-vonguul",
    title: "Why I Started Vonguul",
    description: "Years of listening to people with the same complaints and the same problems, and what the founder of Vonguul decided to do about it.",
    video: "MORQ2MofRzw",
  },
  {
    slug: "culture-not-just-a-community",
    title: "The Difference Between a Community and a Culture",
    description: "A community is the people. The culture is what the people do together. Why Vonguul is a culture, not just a community.",
    video: "WgZ54YNPXhw",
  },
  {
    slug: "mindset-not-demographics",
    title: "Mindset, Not Demographics",
    description: "Not your race, not your religion, not the choices you've made for yourself. The only thing Vonguul cares about is your mindset.",
    video: "hP-BljyazHk",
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
  {
    slug: "feeling-guilty-for-saying-no",
    title: "Feeling Guilty for Saying No",
    description: "If you'd want someone to be able to tell you no without paying for it, then your no should be allowed too. Where the guilt comes from, and how to check it.",
  },
  {
    slug: "when-a-yes-is-not-a-yes",
    title: "When a Yes Isn't Really a Yes",
    description: "A yes from someone who doesn't feel free to say no isn't really consent. Two questions that help you notice, and what children learn from it.",
  },
  {
    slug: "holidays-your-own-way",
    title: "Doing the Holidays Your Own Way Without Shutting Your Parents Out",
    description: "Your parents are allowed to be disappointed, and you're allowed to do it your way anyway. How to make it a plan instead of a rejection.",
  },
];
