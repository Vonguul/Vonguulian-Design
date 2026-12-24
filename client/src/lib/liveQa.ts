/**
 * The next live Q&A with the founder. The banner and the /take-part card show it until the call is over, then hide by
 * themselves. For a new call, change these three values (times are UTC).
 */
export const LIVE_QA = {
  id: "2027-01-05",
  when: "Tuesday, January 5, 7 PM Central",
  ends: Date.UTC(2027, 0, 6, 2, 30), // Jan 5, 8:30 PM Central
};

export const DISCORD_WEBSITE = "https://discord.gg/z5AJnTgkEt"; // tracked "website" invite

export const qaIsAhead = (now: number = Date.now()) => now < LIVE_QA.ends;
