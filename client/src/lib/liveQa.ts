export type LiveQa = { id: string; when: string; ends: number };

/**
 * The live Q&As with the founder, earliest first. The banner and the /take-part card show the first one that isn't
 * over yet, move to the next by themselves, and hide when none are left. To add a call, add a line (times are UTC).
 */
export const LIVE_QAS: LiveQa[] = [
  { id: "2027-01-05", when: "Tuesday, January 5, 7 PM Central", ends: Date.UTC(2027, 0, 6, 2, 30) }, // 8:30 PM Central
  { id: "2027-02-02", when: "Tuesday, February 2, 7 PM Central", ends: Date.UTC(2027, 1, 3, 2, 30) },
];

export const DISCORD_WEBSITE = "https://discord.gg/z5AJnTgkEt"; // tracked "website" invite

// Left out of the HTML made at build time, which can be weeks old; the browser fills it in.
export const nextQa = (now: number = Date.now()) =>
  import.meta.env.SSR ? undefined : LIVE_QAS.find((qa) => now < qa.ends);
