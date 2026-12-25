"""Build the data for vonguul.com/channels and /channels/:pair from The Alignment Zone's own content.

Like build_gate_pages.py, it reads the app repo's GitHub main with `git show`, so fetch first:
    git -c safe.directory=C:/Dev/TheAlignmentZone -C C:/Dev/TheAlignmentZone fetch
    python scripts/build_channel_pages.py

Run build_gate_pages.py first: gate names, centers and meanings come from its output, so the two always agree.
Writes client/public/data/channels/index.json and client/public/data/channels/<low>-<high>.json.
Only each channel's name and summary are used. The app's tips, warnings and myths came from an outside
reference and are left out.
"""
import json, os, re, subprocess

REPO, REF = "C:/Dev/TheAlignmentZone", "origin/main"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "client", "public", "data")
OUT = os.path.join(DATA, "channels")


def show(path):
    return subprocess.run(["git", "-c", f"safe.directory={REPO}", "-C", REPO, "show", f"{REF}:{path}"],
                          capture_output=True, check=True).stdout.decode("utf-8")


with open(os.path.join(DATA, "gates", "index.json"), encoding="utf-8") as f:
    gate_index = json.load(f)
gates = {g["n"]: g for g in gate_index["gates"]}

ts = show("client/src/lib/gateData.ts")
block = ts[ts.index("export const CHANNEL_DATA"):]
rows = {}
pattern = r'\n  "\d+-\d+": \{\s*gates: \[(\d+), (\d+)\],\s*centers: \[[^\]]*\],\s*name: "([^"]+)",\s*summary: "((?:[^"\\]|\\.)*)"'
for m in re.finditer(pattern, block):
    key = tuple(sorted((int(m[1]), int(m[2]))))
    rows.setdefault(key, (m[3], m[4].replace('\\"', '"').replace("\\'", "'").replace("\\n", " ")))
assert len(rows) == 36, len(rows)

cards = {n: [] for n in range(1, 65)}
for i in range(1, 9):
    for c in json.loads(show(f"card-tools/content/scenarios/practice_{i}.json")):
        tags = [t for t in c.get("requiredTags", []) if t.startswith("gate_")]
        if len(tags) == 1:
            cards[int(tags[0][5:])].append({
                "id": c["id"], "text": c["scenarioText"],
                "options": [{"text": o["text"], "aligned": bool(o["isCorrect"]),
                             "feedback": re.sub(r"^(Correct|Not quite|Incorrect)[.!]\s*", "", o["feedback"]).strip()}
                            for o in c["options"]]})


def gate(n):
    return {"n": n, "name": gates[n]["name"], "center": gates[n]["center"], "meaning": gates[n]["meaning"]}


os.makedirs(OUT, exist_ok=True)
index = []
for (a, b), (name, summary) in sorted(rows.items()):
    # Two summaries open with an older name for the channel; the page uses the name in its title.
    summary = re.sub(r"^(The Money Line|Mating) is ", f"{name} is ", summary)
    circuit = re.search(r"\b(Individual|Collective|Tribal) channel", summary)
    assert circuit, (a, b)
    parts = re.split(r"(?<=[.!?])\s+", summary)
    # Every summary runs: what it is, what both gates together mean, then one gate or neither (the last sentence)
    both, one = next(i for i, s in enumerate(parts) if "both gates" in s[:40]), len(parts) - 1
    assert re.match(r"(With|If).{0,40}(one gate|only one|neither)", parts[one]), (a, b)
    assert 0 < both < one, (a, b)
    page = {
        "id": f"{a}-{b}", "name": name, "circuit": circuit[1], "gates": [gate(a), gate(b)],
        "about": " ".join(parts[:both]), "both": " ".join(parts[both:one]), "one": " ".join(parts[one:]),
        # the gate pages show each gate's first two cards, so use the third here where there is one
        "cards": [dict(cards[n][min(2, len(cards[n]) - 1)], gate=n) for n in (a, b)],
    }
    index.append({"id": page["id"], "name": name, "circuit": circuit[1], "centers": [gates[a]["center"], gates[b]["center"]], "line": parts[0]})
    with open(os.path.join(OUT, page["id"] + ".json"), "w", encoding="utf-8") as f:
        json.dump(page, f, ensure_ascii=False, separators=(",", ":"))

for i, row in enumerate(index):  # neighbors for the links at the foot of each page
    p = os.path.join(OUT, row["id"] + ".json")
    page = json.load(open(p, encoding="utf-8"))
    prev, nxt = index[i - 1], index[(i + 1) % len(index)]
    page["prev"], page["next"] = ({"id": r["id"], "name": r["name"]} for r in (prev, nxt))
    with open(p, "w", encoding="utf-8") as f:
        json.dump(page, f, ensure_ascii=False, separators=(",", ":"))

with open(os.path.join(OUT, "index.json"), "w", encoding="utf-8") as f:
    json.dump({"channels": index}, f, ensure_ascii=False, separators=(",", ":"))
print(f"wrote {len(index)} channel files + index.json to {OUT}")
