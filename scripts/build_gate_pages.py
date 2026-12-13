"""Build the data for vonguul.com/gates and /gates/:n from The Alignment Zone's own content.

Reads the app repo's GitHub main with `git show` (the local working copy is never touched), so fetch first:
    git -c safe.directory=C:/Dev/TheAlignmentZone -C C:/Dev/TheAlignmentZone fetch
    python scripts/build_gate_pages.py

Writes client/public/data/gates/index.json and client/public/data/gates/<n>.json.

Only text written for Vonguul goes on the site: the gate meanings (summary), channel names and the first sentence of
each channel summary, and the practice cards. The app's tips, warnings and myths came from an outside reference
and are deliberately left out. Sun dates are calculated with the Swiss Ephemeris (Moshier fallback), using the
same gate wheel as D:/Books/Metaphysics_KB/tools/hd_chart.py.
"""
import json, os, re, subprocess
from datetime import datetime, timedelta, timezone

import swisseph as swe

REPO, REF = "C:/Dev/TheAlignmentZone", "origin/main"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "client", "public", "data", "gates")
EPHE = "C:/Users/laker/Documents/eurjpy-trading-bot/research/ephe"
if all(os.path.exists(os.path.join(EPHE, f)) for f in ("sepl_18.se1", "semo_18.se1", "seas_18.se1")):
    swe.set_ephe_path(EPHE); FLAGS = swe.FLG_SWIEPH
else:
    FLAGS = swe.FLG_MOSEPH

WHEEL = [41,19,13,49,30,55,37,63,22,36,25,17,21,51,42,3,27,24,2,23,8,20,16,35,45,12,15,52,39,53,62,56,
         31,33,7,4,29,59,40,64,47,6,46,18,48,57,32,50,28,44,1,43,14,34,9,5,26,11,10,58,38,54,61,60]
START, GW = 302.0, 5.625
CENTERS = {
    "Head": [64, 61, 63], "Ajna": [47, 24, 4, 17, 43, 11],
    "Throat": [62, 23, 56, 35, 12, 45, 33, 8, 31, 20, 16], "G Center": [1, 13, 25, 46, 2, 15, 10, 7],
    "Heart": [21, 40, 26, 51], "Spleen": [48, 57, 44, 50, 32, 28, 18],
    "Sacral": [5, 14, 29, 59, 9, 3, 42, 27, 34], "Solar Plexus": [6, 37, 22, 36, 30, 55, 49],
    "Root": [53, 60, 52, 19, 39, 41, 58, 38, 54]}
CENTER_ORDER = list(CENTERS)
G2C = {g: c for c, gs in CENTERS.items() for g in gs}


def show(path):
    return subprocess.run(["git", "-c", f"safe.directory={REPO}", "-C", REPO, "show", f"{REF}:{path}"],
                          capture_output=True, check=True).stdout.decode("utf-8")


def unq(s):
    return s.replace('\\"', '"').replace("\\'", "'").replace("\\n", " ")


def first_sentence(text):
    return re.split(r"(?<=[.!?])\s+", text, maxsplit=1)[0]


ts = show("client/src/lib/gateData.ts")
gate_block = ts[ts.index("export const GATE_DATA"):ts.index("export const GATE_NAMES")]
gates = {}
for m in re.finditer(r'\n  (\d+): \{\s*name: "([^"]+)",\s*keyword: "[^"]*",\s*summary: "((?:[^"\\]|\\.)*)"', gate_block):
    # The app appends "Center: X. Programming partner: ..." to each summary; the page shows those as facts instead.
    gates[int(m.group(1))] = {"name": m.group(2), "summary": re.sub(r"\s*Center:\s.*$", "", unq(m.group(3)))}
assert len(gates) == 64, len(gates)

chan_block = ts[ts.index("export const CHANNEL_DATA"):]
channels = {}
for m in re.finditer(r'\n  "(\d+)-(\d+)": \{\s*gates: \[(\d+), (\d+)\],\s*centers: \[[^\]]*\],\s*name: "([^"]+)",\s*summary: "((?:[^"\\]|\\.)*)"', chan_block):
    a, b = int(m.group(3)), int(m.group(4))
    key = tuple(sorted((a, b)))
    channels.setdefault(key, {"name": m.group(5), "line": first_sentence(unq(m.group(6)))})
assert len(channels) == 36, len(channels)

cards = {n: [] for n in range(1, 65)}
for i in range(1, 9):
    for c in json.loads(show(f"card-tools/content/scenarios/practice_{i}.json")):
        tags = [t for t in c.get("requiredTags", []) if t.startswith("gate_")]
        if len(tags) != 1:
            continue
        opts = []
        for o in c["options"]:
            fb = re.sub(r"^(Correct|Not quite|Incorrect)[.!]\s*", "", o["feedback"]).strip()
            opts.append({"text": o["text"], "aligned": bool(o["isCorrect"]), "feedback": fb})
        cards[int(tags[0][5:])].append({"id": c["id"], "text": c["scenarioText"], "options": opts})
assert all(len(v) >= 2 for v in cards.values())


def jd_of(dt):
    return swe.julday(dt.year, dt.month, dt.day, dt.hour + dt.minute / 60 + dt.second / 3600)


def dt_of(jd):
    y, m, d, h = swe.revjul(jd)
    return datetime(y, m, d, tzinfo=timezone.utc) + timedelta(hours=h)


def sun_gate(jd):
    lon = swe.calc_ut(jd, swe.SUN, FLAGS)[0][0] % 360.0
    return WHEEL[min(int(((lon - START) % 360.0) // GW), 63)]


# Sun transits from 2026-12-01 to 2029-01-01 (UTC), to the minute.
transits = []
jd, end = jd_of(datetime(2026, 12, 1, tzinfo=timezone.utc)), jd_of(datetime(2029, 1, 1, tzinfo=timezone.utc))
cur, cur_start = sun_gate(jd), jd
while jd < end:
    nxt = jd + 0.25
    if sun_gate(nxt) != cur:
        lo, hi = jd, nxt
        while hi - lo > 1 / 1440:
            mid = (lo + hi) / 2
            lo, hi = (mid, hi) if sun_gate(mid) == cur else (lo, mid)
        transits.append({"gate": cur, "start": dt_of(cur_start).strftime("%Y-%m-%dT%H:%MZ"), "end": dt_of(hi).strftime("%Y-%m-%dT%H:%MZ")})
        cur, cur_start = sun_gate(hi), hi
    jd = nxt


def sun_dates(n):
    for t in transits:  # the 2027 pass, as "around" dates for every year
        if t["gate"] == n and t["start"].startswith("2027"):
            s, e = datetime.strptime(t["start"], "%Y-%m-%dT%H:%MZ"), datetime.strptime(t["end"], "%Y-%m-%dT%H:%MZ")
            return {"from": f"{s:%B} {s.day}", "to": f"{e:%B} {e.day}"}
    raise SystemExit(f"no 2027 transit for gate {n}")


os.makedirs(OUT, exist_ok=True)
index = []
for n in range(1, 65):
    i = WHEEL.index(n)
    partner = WHEEL[(i + 32) % 64]
    prev_g, next_g = WHEEL[(i - 1) % 64], WHEEL[(i + 1) % 64]
    chans = []
    for (a, b), ch in sorted(channels.items()):
        if n in (a, b):
            other = b if n == a else a
            chans.append({"other": other, "otherName": gates[other]["name"], "name": ch["name"],
                          "line": ch["line"], "center": G2C[other]})
    page = {
        "n": n, "name": gates[n]["name"], "center": G2C[n], "summary": gates[n]["summary"],
        "meaning": first_sentence(gates[n]["summary"]),
        "partner": {"n": partner, "name": gates[partner]["name"]},
        "channels": chans, "sun": sun_dates(n),
        "prev": {"n": prev_g, "name": gates[prev_g]["name"]}, "next": {"n": next_g, "name": gates[next_g]["name"]},
        "cards": cards[n][:2],
    }
    with open(os.path.join(OUT, f"{n}.json"), "w", encoding="utf-8") as f:
        json.dump(page, f, ensure_ascii=False, separators=(",", ":"))
    index.append({"n": n, "name": gates[n]["name"], "center": G2C[n], "meaning": page["meaning"], "sun": page["sun"]})

with open(os.path.join(OUT, "index.json"), "w", encoding="utf-8") as f:
    json.dump({"centers": CENTER_ORDER, "gates": index, "transits": transits}, f, ensure_ascii=False, separators=(",", ":"))
print(f"wrote 64 gate files + index.json ({len(transits)} Sun transits) to {OUT}")
