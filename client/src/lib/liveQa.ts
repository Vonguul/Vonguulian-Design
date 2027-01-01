export type LiveQa = { id: string; when: string; starts: number; ends: number };

/**
 * The live Q&As with the founder, earliest first. The banner and the /take-part card show the first one that isn't
 * over yet, move to the next by themselves, and hide when none are left. To add a call, add a line (times are UTC).
 * `ends` is when the page stops showing it, half an hour after the call. The build makes a calendar file for each one.
 */
export const LIVE_QAS: LiveQa[] = [
  { id: "2027-01-05", when: "Tuesday, January 5, 7 PM Central", starts: Date.UTC(2027, 0, 6, 1), ends: Date.UTC(2027, 0, 6, 2, 30) }, // 8:30 PM Central
  { id: "2027-02-02", when: "Tuesday, February 2, 7 PM Central", starts: Date.UTC(2027, 1, 3, 1), ends: Date.UTC(2027, 1, 3, 2, 30) },
];

export const DISCORD_WEBSITE = "https://discord.gg/z5AJnTgkEt"; // tracked "website" invite

const HOUR = 3_600_000;
const EVENT = {
  title: "Live Q&A with the founder of Vonguul",
  place: DISCORD_WEBSITE,
  text: `A voice call in the Town Hall room on the Vonguul Discord. Anyone can come, no membership needed. Ask a question, or just listen.\n\nOpen the Discord: ${DISCORD_WEBSITE}\nHow it works: https://vonguul.com/take-part`,
};
const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]|\.\d+/g, ""); // 20270106T010000Z

export const googleCalendar = (qa: LiveQa) =>
  `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: EVENT.title,
    dates: `${stamp(qa.starts)}/${stamp(qa.starts + HOUR)}`,
    details: EVENT.text,
    location: EVENT.place,
  })}`;

/** Written by scripts/prerender.mjs from icsFile() below. Opens in Apple Calendar and Outlook. */
export const icsPath = (qa: LiveQa) => `/calendar/vonguul-qa-${qa.id}.ics`;

export function icsFile(qa: LiveQa) {
  const esc = (s: string) => s.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Vonguul//Live Q&A//EN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:live-qa-${qa.id}@vonguul.com`,
    `DTSTAMP:${stamp(qa.starts - 7 * 24 * HOUR)}`,
    `DTSTART:${stamp(qa.starts)}`,
    `DTEND:${stamp(qa.starts + HOUR)}`,
    `SUMMARY:${esc(EVENT.title)}`,
    `LOCATION:${esc(EVENT.place)}`,
    `DESCRIPTION:${esc(EVENT.text)}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc(EVENT.title)}`,
    "TRIGGER:-PT1H",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  // Calendar files fold lines over 75 characters: the next line starts with a space.
  return lines.map((l) => l.replace(/(.{74})(?=.)/g, "$1\r\n ")).join("\r\n") + "\r\n";
}

// Left out of the HTML made at build time, which can be weeks old; the browser fills it in.
export const nextQa = (now: number = Date.now()) =>
  import.meta.env.SSR ? undefined : LIVE_QAS.find((qa) => now < qa.ends);
