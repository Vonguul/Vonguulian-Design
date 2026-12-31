// Discord slash commands for the Vonguul server ("Claudette Bot").
//
// Discord sends each command here as a signed HTTPS request (the bot's "Interactions Endpoint URL"),
// and the answer goes back in the response. Nothing runs between commands and no bot token is needed:
// requests are checked against the application's Public Key, which is public by design.
//
// The command names and descriptions are registered with Discord by `dc.py register`
// (C:\Users\laker\Documents\Vonguul Discord). Keep the names below in step with that list.
//
// Every answer is fixed, owner-approved text taken from vonguul.com: no AI, nothing about how the
// membership test works, no money or medical claims, never "Vonguulians".

import { createPublicKey, verify } from "node:crypto";

const DEFAULT_PUBLIC_KEY = "38927e74ac889a4055f74b0947a99103192d730d6baccbf13715738105040ab7";
const SPKI_ED25519_PREFIX = "302a300506032b6570032100";

const SITE = "https://vonguul.com";
// Tracked invite for members inviting friends (invites.json in the Vonguul Discord folder: "members")
const INVITE = "https://discord.gg/gySXrzQF3M";
const PLAY = "https://play.google.com/store/apps/details?id=com.alignment.zone";
const PILLARS_FORUM = "<#1580166366252769369>";
const AZ_CHANNEL = "<#1580166384288006215>";
const GOLD = 0xd9a520;

const SEND_MESSAGES = BigInt(1) << BigInt(11);
const SEND_MESSAGES_IN_THREADS = BigInt(1) << BigInt(38);
const ADMINISTRATOR = BigInt(1) << BigInt(3);
const THREAD_TYPES = [10, 11, 12];
const EPHEMERAL = 64;

type Answer = { title: string; description: string; url?: string };

export const ANSWERS: Record<string, Answer> = {
  help: {
    title: "What I can answer",
    description: [
      "Type any of these. Only you see the answer, unless you add `share: True` in a channel where you can post.",
      "",
      "`/about` What Vonguul is",
      "`/rule` Our one rule",
      "`/pillars` The five pillars",
      "`/membership` How joining works",
      "`/guide` The free starting guide",
      "`/newsletter` Updates by email",
      "`/app` The Alignment Zone app",
      "`/library` Open or close the Alignment Zone Library",
      "`/invite` A link to invite someone",
      "`/support` Free ways to support Vonguul",
    ].join("\n"),
  },
  about: {
    title: "About Vonguul",
    url: SITE,
    description: [
      "Vonguul is a community built on one rule and five pillars.",
      "",
      "**Our one rule:** Do not impose yourself onto others without their consent.",
      "",
      "**Five pillars:** Administration, Technology, Education, Private Security and Medicine. A structured approach to these is how we build a system designed for our growth and development.",
      "",
      "**Our culture:** We have music. We have art pieces, and we have artists. We have technological ideas for the advancement of humanity, and a new approach to education that shows we believe our children are the future.",
      "",
      "**The name:** It originally meant \"From a negative place, that the people made great.\" Every member is here to make this place greater than it was when it was found.",
      "",
      `Learn more at ${SITE}`,
    ].join("\n"),
  },
  rule: {
    title: "Our One Rule",
    url: `${SITE}/#one-rule`,
    description: [
      "> **Do not impose yourself onto others without their consent.**",
      "",
      "We do not discriminate against anyone for anything other than your mindset. We do not care about your religion, your politics, or your affiliations. As long as you are capable of following this one rule, with the betterment of society at the forefront, we will accept you.",
      "",
      "There are other rule-like suggestions, but this is the only rule we require of all of our members.",
      "",
      `Read the Code of Conduct: ${SITE}/about`,
    ].join("\n"),
  },
  pillars: {
    title: "The Five Pillars",
    url: `${SITE}/#pillars`,
    description: [
      "We believe a structured approach to these five areas is the key to an economical system designed for our growth and development.",
      "",
      "**Administration:** Governance with clear accountability, defined roles, and checks and balances that protect our members.",
      "**Technology:** Innovation and systems that support growth and connectivity, and ideas for the advancement of humanity.",
      "**Education:** Fundamentals before applications. A new approach built on the belief that our children are the future.",
      "**Private Security:** Protecting our members, their families, and everything we build together.",
      "**Medicine:** Dedicated to the wellness and well-being of all members and their families.",
      "",
      `Each week a new question opens in ${PILLARS_FORUM}. Add your answer.`,
    ].join("\n"),
  },
  membership: {
    title: "Joining Vonguul",
    url: `${SITE}/#joining`,
    description: [
      "**You don't have to join to take part.** Anyone here can read, talk and come to the live Q&A. None of that makes you a member or signs you up to be tested.",
      "",
      "Membership is separate. You cannot join Vonguul simply by expressing a desire to be a part. Everyone has to be tested, even the founding individuals. Future generations will experience this same testing through a coming of age ceremony.",
      "",
      `**Testing is not open to the public yet.** Subscribe at ${SITE}/join to hear when it opens.`,
      "",
      `What's open to everyone: ${SITE}/take-part`,
    ].join("\n"),
  },
  guide: {
    title: "The Starting Point You Should've Had",
    url: `${SITE}/starting-point`,
    description: [
      "Our free guide on three key points: **the Key to Your Purpose**, **the Key to Money**, and **the Key to Relationships**. No strings attached.",
      "",
      `Read it: ${SITE}/starting-point`,
    ].join("\n"),
  },
  newsletter: {
    title: "Vonguul by email",
    url: `${SITE}/join`,
    description: [
      "Get updates on what Vonguul is building, and hear first when testing opens. You also get the free guide as soon as you confirm.",
      "",
      `Subscribe: ${SITE}/join`,
    ].join("\n"),
  },
  app: {
    title: "The Alignment Zone",
    url: PLAY,
    description: [
      "Our app, live on Google Play.",
      "",
      `Get it: ${PLAY}`,
      `Updates, questions and feedback go in ${AZ_CHANNEL}.`,
    ].join("\n"),
  },
  library: {
    title: "The Alignment Zone Library",
    description: [
      "The Human Design material lives in the Alignment Zone Library, kept out of the main channel list so it stays tidy.",
      "",
      "**To open it:** go to <id:customize> and pick **The Alignment Zone and Human Design**.",
      "**To close it:** unpick it in the same place.",
    ].join("\n"),
  },
  invite: {
    title: "Invite someone to Vonguul",
    url: INVITE,
    description: ["Share this link with anyone who can follow the one rule:", INVITE].join("\n"),
  },
  support: {
    title: "Support Vonguul, for free",
    url: `${SITE}/support`,
    description: [
      "None of these cost you anything:",
      "",
      `**Bring someone** who can follow the one rule: ${INVITE}`,
      `**Get the newsletter:** ${SITE}/join`,
      `**Rate The Alignment Zone** honestly on Google Play: ${PLAY}`,
      "**Making your own voice or audio?** We build ours with ElevenLabs: https://try.elevenlabs.io/9ih3bc325ni2 (Vonguul earns a commission if you subscribe).",
      "",
      `More at ${SITE}/support`,
    ].join("\n"),
  },
};

function isFromDiscord(body: string, signature: string | null, timestamp: string | null): boolean {
  if (!signature || !timestamp || !/^[0-9a-f]{128}$/i.test(signature)) return false;
  const publicKey = process.env.DISCORD_PUBLIC_KEY || DEFAULT_PUBLIC_KEY;
  try {
    const key = createPublicKey({
      key: Buffer.from(SPKI_ED25519_PREFIX + publicKey, "hex"),
      format: "der",
      type: "spki",
    });
    return verify(null, Buffer.from(timestamp + body), key, Buffer.from(signature, "hex"));
  } catch {
    return false;
  }
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

// The member may post the answer for everyone only where they could post a message themselves,
// so `share` can't be used to put bot posts in read-only channels like #announcements or #welcome.
function canPostHere(interaction: any): boolean {
  let perms: bigint;
  try {
    perms = BigInt(interaction?.member?.permissions ?? "0");
  } catch {
    return false;
  }
  if ((perms & ADMINISTRATOR) !== BigInt(0)) return true;
  const inThread = THREAD_TYPES.includes(interaction?.channel?.type);
  return (perms & (inThread ? SEND_MESSAGES_IN_THREADS : SEND_MESSAGES)) !== BigInt(0);
}

export function answerCommand(interaction: any) {
  const name: string = interaction?.data?.name ?? "";
  const answer = ANSWERS[name];
  if (!answer) {
    return {
      type: 4,
      data: { content: "I don't know that one yet. Type `/help` to see what I can answer.", flags: EPHEMERAL },
    };
  }
  const options: any[] = Array.isArray(interaction?.data?.options) ? interaction.data.options : [];
  const wantsShare = options.some((o) => o?.name === "share" && o?.value === true);
  const share = wantsShare && canPostHere(interaction);
  const embed: Record<string, unknown> = {
    title: answer.title,
    description: answer.description,
    color: GOLD,
    footer: { text: "vonguul.com" },
  };
  if (answer.url) embed.url = answer.url;
  return {
    type: 4,
    data: {
      ...(wantsShare && !share ? { content: "You can't post in this channel, so only you can see this." } : {}),
      embeds: [embed],
      allowed_mentions: { parse: [] },
      ...(share ? {} : { flags: EPHEMERAL }),
    },
  };
}

export async function POST(request: Request): Promise<Response> {
  const body = await request.text();
  const ok = isFromDiscord(
    body,
    request.headers.get("x-signature-ed25519"),
    request.headers.get("x-signature-timestamp"),
  );
  if (!ok) return json({ error: "invalid request signature" }, 401);

  let interaction: any;
  try {
    interaction = JSON.parse(body);
  } catch {
    return json({ error: "invalid body" }, 400);
  }

  if (interaction?.type === 1) return json({ type: 1 }); // PING: Discord checking the endpoint
  if (interaction?.type === 2) return json(answerCommand(interaction)); // slash command
  return json({ error: "unsupported interaction" }, 400);
}

export function GET(): Response {
  return json({ ok: true, service: "vonguul-discord-commands" });
}
