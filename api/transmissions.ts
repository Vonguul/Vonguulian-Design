// Transmissions: the public archive of the Vonguul newsletter on vonguul.com.
//
// GET /api/transmissions            -> list of issues (no bodies)
// GET /api/transmissions?slug=...   -> one issue with its body
//
// Reads sent emails from Buttondown with the site's existing BUTTONDOWN_API_KEY (read only).
// Owner rules for what appears here (2026-12-10):
//   - issues sent on or after 2026-12-09 appear automatically: they are written under the current
//     public-content rules (the monthly routine drafts them; the owner says "send it" for each);
//   - older issues appear only if the owner adds their id to ALSO_PUBLISH;
//   - the welcome guide ("The Starting Point You Should've Had") has its own page, /starting-point;
//   - a greeting line that addresses readers as "Vonguulian(s)" is removed (the owner's rule);
//   - paragraphs about Vonguul Picks, Vonguul Clarity or Amazon are removed (closed 2026-12-29).
// Bodies are sanitized before they leave this function, because the page renders them as HTML.

const API = "https://api.buttondown.com/v1";
const AUTO_FROM = "2026-12-09T00:00:00Z";
const ALSO_PUBLISH = new Set<string>([]); // older issue ids the owner approves, e.g. "em_..."
const NEVER_PUBLISH_SLUG = /^the-starting-point-you-shouldve-had/;

type Email = {
  id: string;
  subject: string;
  slug: string;
  description?: string | null;
  publish_date?: string | null;
  body?: string;
  email_type?: string;
  status?: string;
};

export function isPublished(e: Email): boolean {
  if (e.status !== "sent" || e.email_type !== "public" || !e.slug) return false;
  if (NEVER_PUBLISH_SLUG.test(e.slug)) return false;
  if (ALSO_PUBLISH.has(e.id)) return true;
  return !!e.publish_date && new Date(e.publish_date).getTime() >= new Date(AUTO_FROM).getTime();
}

export function cleanBody(html: string): string {
  return (html || "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<p>\s*(?:dear\s+)?vonguulians?\s*[,!.:]?\s*<\/p>/gi, "") // greeting addressed to readers
    .replace(/<p\b[^>]*>(?:(?!<\/p>)[\s\S])*?(?:vonguul-picks|vonguulian-clarity|amazon associate)[\s\S]*?<\/p>/gi, "") // closed shopping sites
    .replace(/<(script|style|iframe|object|embed|form|input|button|textarea|select)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<(script|style|iframe|object|embed|form|input|button|textarea|select|link|meta|base)\b[^>]*\/?>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s(href|src)\s*=\s*("|')\s*(?:javascript|data|vbscript):[^"']*\2/gi, "")
    .replace(/\{\{[\s\S]*?\}\}|\{%[\s\S]*?%\}/g, "") // email template tags (subscriber fields etc.)
    .replace(/<a\s/gi, '<a target="_blank" rel="noopener noreferrer" ')
    .trim();
}

async function fetchSent(key: string): Promise<Email[]> {
  const out: Email[] = [];
  let url: string | null = `${API}/emails?status=sent&ordering=-publish_date`;
  for (let page = 0; url && page < 10; page++) {
    const res: Response = await fetch(url, { headers: { Authorization: `Token ${key}` } });
    if (!res.ok) throw new Error(`Buttondown ${res.status}`);
    const data: any = await res.json();
    out.push(...((data.results ?? []) as Email[]));
    url = typeof data.next === "string" && data.next.startsWith(API) ? data.next : null;
  }
  return out;
}

function json(data: unknown, status = 200, cache = true): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...(cache ? { "Cache-Control": "public, s-maxage=600, stale-while-revalidate=86400" } : {}),
    },
  });
}

export async function GET(request: Request): Promise<Response> {
  const key = process.env.BUTTONDOWN_API_KEY;
  if (!key) return json({ error: "newsletter archive not configured" }, 500, false);
  const slug = new URL(request.url).searchParams.get("slug");
  let emails: Email[];
  try {
    emails = (await fetchSent(key)).filter(isPublished);
  } catch {
    return json({ error: "newsletter archive unavailable" }, 502, false);
  }
  emails.sort((a, b) => (b.publish_date ?? "").localeCompare(a.publish_date ?? ""));
  if (slug) {
    const e = emails.find((x) => x.slug === slug);
    if (!e) return json({ error: "not found" }, 404);
    return json({
      slug: e.slug,
      subject: e.subject,
      description: e.description ?? "",
      publish_date: e.publish_date,
      body: cleanBody(e.body ?? ""),
    });
  }
  return json(emails.map((e) => ({
    slug: e.slug,
    subject: e.subject,
    description: e.description ?? "",
    publish_date: e.publish_date,
  })));
}
