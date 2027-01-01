"""Draws the picture people see when a vonguul.com page is shared (1200 x 630), one per page, into client/public/og/.

  npm run build                              first, so every page's title is known
  python scripts/link-pictures.py            draws the missing ones
  python scripts/link-pictures.py --all      draws all of them again
  python scripts/link-pictures.py /app /ideas/golden-rule     only these

Run it on the owner's Windows computer (it uses Georgia, Segoe UI and Segoe UI Symbol), then build again and commit the
pictures. scripts/prerender.mjs links each page to its picture. A page without one gets the home page's picture.
Gate pages show the I Ching figure with the gate's number, and channel pages show both.
"""
import glob
import html
import os
import re
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST, OUT = os.path.join(ROOT, "dist", "public"), os.path.join(ROOT, "client", "public", "og")
FONTS = os.path.join(os.environ.get("WINDIR", r"C:\Windows"), "Fonts")
W, H, LEFT = 1200, 630, 72
TOP, BOTTOM = 46, 520  # the words stay between these; vonguul.com sits below
GOLD, WHITE, SOFT = (217, 165, 32), (255, 255, 255), (205, 205, 205)
RULE = "Do not impose yourself onto others without their consent."

# Pages whose own title is not the best few words for a picture: (small line, large line, line under it)
SPECIAL = {
    "/": ("ONE RULE", RULE, ""),
    "/join": ("ONE RULE", RULE, ""),
    "/app": ("THE ALIGNMENT ZONE", "See your Human Design chart, then practice it", "Free on Android, early access on iPhone"),
    "/iphone": ("THE ALIGNMENT ZONE", "On iPhone and iPad: early access", "Free, and open to anyone"),
    "/one-rule": ("FREE TO PRINT", "One Rule conversation cards", "24 questions, and a short booklet"),
    "/take-part": ("OPEN TO ANYONE", "Take part without joining", "Talk, listen, and come to the live Q&A"),
}
PHONE = {"/app": "az-technograph.webp", "/iphone": "az-id-card.webp"}


def font(name, size):
    return ImageFont.truetype(os.path.join(FONTS, name), size)


def asset(pattern):
    found = glob.glob(os.path.join(ROOT, "attached_assets", pattern))
    if len(found) != 1:
        sys.exit(f"expected one {pattern}, found {len(found)}")
    return Image.open(found[0])


def background():
    im = asset("*backdrop_for_a_website*.jpg").convert("RGB")
    scale = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)))
    x, y = (im.width - W) // 2, (im.height - H) // 2
    im = im.crop((x, y, x + W, y + H))
    # Nearly black on the left, where the words are, and clearer on the right
    shade = Image.linear_gradient("L").rotate(90).resize((W, H)).point(lambda v: 250 - v * 95 // 255)
    return Image.composite(Image.new("RGB", (W, H)), im, shade)


def wrap(draw, text, f, width):
    lines = [""]
    for word in text.split():
        trial = f"{lines[-1]} {word}".strip()
        if draw.textlength(trial, font=f) <= width or not lines[-1]:
            lines[-1] = trial
        else:
            lines.append(word)
    return lines


def fit(draw, text, width, height):
    for size in range(88, 43, -4):
        f = font("georgiab.ttf", size)
        lines = wrap(draw, text, f, width)
        if round(size * 1.16) * len(lines) <= height and all(draw.textlength(x, font=f) <= width for x in lines):
            return f, size, lines
    sys.exit(f"too long for a picture: {text}")


def words(page, title):
    if page in SPECIAL:
        return SPECIAL[page]
    if m := re.fullmatch(r"/gates/(\d+)", page):
        return f"HUMAN DESIGN GATE {m[1]}", re.sub(r"^Gate \d+: | in Human Design.*$", "", title), "What it means, in plain words"
    if m := re.fullmatch(r"/channels/(\d+)-(\d+)", page):
        return f"HUMAN DESIGN CHANNEL {m[1]}-{m[2]}", re.sub(r"^.*?\d+-\d+: | in Human Design.*$", "", title), "What it means, in plain words"
    title = re.sub(r" [-|] (Vonguul|Vonguulian Design|Vonguul Transmissions|The Alignment Zone.*)$", "", title)
    kinds = {"ideas": "THE IDEAS BEHIND VONGUUL", "guides": "GUIDE", "starting-point": "GUIDE", "resources": "ARTICLE",
             "gates": "HUMAN DESIGN", "channels": "HUMAN DESIGN", "basic-cheatsheets": "HUMAN DESIGN"}
    small = kinds.get(page.split("/")[1], "VONGUUL")
    large, _, under = title.partition(" - ")  # "About Vonguul - Philosophy, ..." reads better on two lines
    return small, large, under


def symbol(n):
    """The I Ching figure for a gate, trimmed to its ink."""
    f = font("seguisym.ttf", 400)
    im = Image.new("L", (600, 700), 0)
    ImageDraw.Draw(im).text((60, 60), chr(0x4DC0 + n - 1), font=f, fill=255)
    return im.crop(im.getbbox())


def draw(page, title, back, logo):
    im = back.copy()
    d = ImageDraw.Draw(im)
    small, large, under = words(page, title)
    gates = [int(x) for x in re.findall(r"\d+", page)] if re.match(r"/(gates|channels)/\d", page) else []

    if page in PHONE:
        shot = Image.open(os.path.join(ROOT, "client", "public", "media", "alignment-zone", PHONE[page])).convert("RGB")
        shot = shot.crop((126, 198, 594, 900)).resize((420, 630))
        mask = Image.new("L", shot.size, 0)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, 419, 900), 58, fill=255)
        im.paste(shot, (720, 52), mask)
        width = 590
    elif gates:
        height = 300 if len(gates) == 1 else 210
        marks = [symbol(n) for n in gates]
        marks = [m.resize((round(m.width * height / m.height), height), Image.LANCZOS) for m in marks]
        gap, total = 56, sum(m.width for m in marks)
        x = W - LEFT - total - gap * (len(marks) - 1)
        width = x - LEFT - 50
        for n, m in zip(gates, marks):
            y = (H - height) // 2 - 24
            im.paste(GOLD, (x, y), m)
            d.text((x + m.width / 2, y + height + 34), str(n), font=font("segoeuib.ttf", 40), fill=GOLD, anchor="mt")
            x += m.width + gap
    else:
        mark = logo.resize((360, round(360 * logo.height / logo.width)), Image.LANCZOS)
        im.paste(mark, (W - 360 - 56, (H - mark.height) // 2), mark)
        width = 670

    if d.textlength(under, font=font("segoeui.ttf", 32)) > width:
        sys.exit(f"{page}: the small line is too long: {under}")
    f, size, lines = fit(d, large, width, BOTTOM - TOP - 56 - (58 if under else 0))
    step = round(size * 1.16)
    block = 56 + step * len(lines) + (58 if under else 0)
    y = TOP + (BOTTOM - TOP - block) // 2
    fs = font("segoeuib.ttf", 27)
    x = LEFT
    for ch in small:  # spaced out, like the small gold lines on the site
        d.text((x, y), ch, font=fs, fill=GOLD)
        x += d.textlength(ch, font=fs) + 4
    y += 56
    for line in lines:
        d.text((LEFT, y), line, font=f, fill=WHITE)
        y += step
    if under:
        d.text((LEFT, y + 18), under, font=font("segoeui.ttf", 32), fill=SOFT)
    d.rectangle((LEFT, H - 84, LEFT + 56, H - 81), fill=GOLD)
    d.text((LEFT, H - 70), "vonguul.com", font=font("segoeuib.ttf", 30), fill=GOLD)
    return im


def main():
    asked = [a for a in sys.argv[1:] if a.startswith("/")]
    os.makedirs(OUT, exist_ok=True)
    back = background()
    logo = asset("Vonguulian Elite LogoClean_*.png").convert("RGBA")
    logo = logo.crop(logo.getbbox())
    done = 0
    for file in sorted(glob.glob(os.path.join(DIST, "**", "index.html"), recursive=True)):
        page = "/" + os.path.relpath(os.path.dirname(file), DIST).replace(os.sep, "/").strip(".")
        out = os.path.join(OUT, (page.strip("/").replace("/", "_") or "home") + ".jpg")
        if asked and page not in asked or not asked and "--all" not in sys.argv and os.path.exists(out):
            continue
        with open(file, encoding="utf-8") as fh:
            title = html.unescape(re.search(r"<title>([^<]*)</title>", fh.read())[1])
        draw(page, title, back, logo).save(out, quality=72, optimize=True, progressive=True)
        done += 1
    files = glob.glob(os.path.join(OUT, "*.jpg"))
    print(f"{done} drawn, {len(files)} in all, {sum(map(os.path.getsize, files)) / 1048576:.1f} MB")


if __name__ == "__main__":
    main()
