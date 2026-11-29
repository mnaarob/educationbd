"""Build original bio1 diagrams and an idempotent topics migration from content/bio1."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "content" / "bio1"
DIAGRAMS = ROOT / "public" / "diagrams" / "bio1"
MIGRATION_DIR = ROOT / "supabase" / "migrations"

W, H = 760, 440
INK = "#151515"
MUTED = "#3a3a3a"
LINE = "#151515"
BANDS = ("#f4f4f4", "#e7e7e7", "#f7f7f7", "#ececec", "#f2f2f2", "#e3e3e3")


def esc(text: str) -> str:
    return (
        text.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def text(x: float, y: float, value: str, size: int = 16, weight: int = 600, anchor: str = "middle") -> str:
    return (
        f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" '
        f'font-family="Noto Sans Bengali, Bangla Sangam MN, sans-serif" '
        f'font-size="{size}" font-weight="{weight}" fill="{INK}">{esc(value)}</text>'
    )


def wrap(value: str, limit: int = 18) -> list[str]:
    value = value.strip()
    if len(value) <= limit:
        return [value]
    parts: list[str] = []
    current = ""
    for word in value.split(" "):
        trial = word if not current else f"{current} {word}"
        if len(trial) <= limit:
            current = trial
        else:
            if current:
                parts.append(current)
            current = word
    if current:
        parts.append(current)
    return parts[:3]


def centered_lines(x: float, y: float, value: str, size: int = 15, limit: int = 16) -> str:
    lines = wrap(value, limit)
    start = y - (len(lines) - 1) * 9
    return "".join(text(x, start + i * 18, line, size) for i, line in enumerate(lines))


def shell(title: str, body: str) -> str:
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="{esc(title)}">
  <rect width="{W}" height="{H}" fill="#ffffff"/>
  <rect x="16" y="16" width="{W - 32}" height="{H - 32}" fill="#ffffff" stroke="{LINE}" stroke-width="1.5"/>
  {text(W / 2, 48, title, 20, 700)}
  {body}
</svg>
'''


def draw_flow(spec: dict) -> str:
    nodes = spec["nodes"]
    n = len(nodes)
    gap = 18
    left, right = 40, W - 40
    width = (right - left - gap * (n - 1)) / n
    y, h = 150, 150
    bits = []
    for i, node in enumerate(nodes):
        x = left + i * (width + gap)
        bits.append(f'<rect x="{x:.1f}" y="{y}" width="{width:.1f}" height="{h}" rx="8" fill="{BANDS[i % len(BANDS)]}" stroke="{LINE}" stroke-width="1.5"/>')
        bits.append(text(x + 16, y + 28, str(i + 1), 14, 700, "start"))
        bits.append(centered_lines(x + width / 2, y + h / 2 + 8, node, 16, max(8, int(width / 14))))
        if i < n - 1:
            x2 = x + width + 2
            bits.append(f'<path d="M{x2:.1f} {y + h / 2} H{x2 + gap - 6:.1f}" stroke="{LINE}" stroke-width="1.5" marker-end="url(#arrow)"/>')
    return shell(spec["title"], '<defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#151515"/></marker></defs>' + "".join(bits))


def draw_stack(spec: dict) -> str:
    bands = spec["bands"]
    n = len(bands)
    top, bottom = 90, H - 48
    height = (bottom - top) / n
    bits = []
    for i, band in enumerate(bands):
        y = top + i * height
        bits.append(f'<rect x="80" y="{y:.1f}" width="{W - 160}" height="{height:.1f}" fill="{BANDS[i % len(BANDS)]}" stroke="{LINE}" stroke-width="1.25"/>')
        bits.append(centered_lines(W / 2, y + height / 2 + 6, band, 18, 28))
    return shell(spec["title"], "".join(bits))


def draw_cycle(spec: dict) -> str:
    steps = spec["steps"]
    n = len(steps)
    cx, cy, r = W / 2, 250, 132
    import math

    bits = [f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{LINE}" stroke-width="1.5" stroke-dasharray="7 6"/>']
    for i, step in enumerate(steps):
        angle = -math.pi / 2 + i * (2 * math.pi / n)
        x = cx + r * math.cos(angle)
        y = cy + r * math.sin(angle)
        bits.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="46" fill="#ffffff" stroke="{LINE}" stroke-width="1.5"/>')
        bits.append(text(x, y - 8, str(i + 1), 12, 700))
        bits.append(centered_lines(x, y + 14, step, 13, 8))
    return shell(spec["title"], "".join(bits))


def draw_compare(spec: dict) -> str:
    bits = []
    cols = (
        (48, spec["left_title"], spec["left"]),
        (W / 2 + 12, spec["right_title"], spec["right"]),
    )
    width = W / 2 - 64
    for x, title, items in cols:
        bits.append(f'<rect x="{x:.1f}" y="86" width="{width:.1f}" height="{H - 130}" rx="8" fill="#f7f7f7" stroke="{LINE}" stroke-width="1.5"/>')
        bits.append(text(x + width / 2, 118, title, 18, 700))
        for i, item in enumerate(items):
            y = 160 + i * 58
            bits.append(f'<circle cx="{x + 24:.1f}" cy="{y - 4}" r="4" fill="{INK}"/>')
            bits.append(centered_lines(x + width / 2 + 8, y, item, 15, 16))
    return shell(spec["title"], "".join(bits))


def draw_callout(spec: dict) -> str:
    labels = spec["labels"]
    cx, cy = W / 2, 250
    bits = [f'<ellipse cx="{cx}" cy="{cy}" rx="92" ry="64" fill="#f3f3f3" stroke="{LINE}" stroke-width="1.75"/>']
    bits.append(centered_lines(cx, cy + 6, spec["center"], 16, 10))
    slots = (
        (150, 130),
        (610, 130),
        (140, 330),
        (620, 330),
        (W / 2, 390),
    )
    for (x, y), label in zip(slots, labels):
        bits.append(f'<line x1="{cx}" y1="{cy}" x2="{x}" y2="{y - 16}" stroke="{MUTED}" stroke-width="1.25"/>')
        bits.append(f'<rect x="{x - 78}" y="{y - 18}" width="156" height="36" rx="6" fill="#ffffff" stroke="{LINE}"/>')
        bits.append(centered_lines(x, y + 4, label, 14, 14))
    return shell(spec["title"], "".join(bits))


def draw_stages(spec: dict) -> str:
    return draw_flow({"title": spec["title"], "nodes": spec["steps"]})


DRAW = {
    "flow": draw_flow,
    "stack": draw_stack,
    "cycle": draw_cycle,
    "compare": draw_compare,
    "callout": draw_callout,
    "stages": draw_stages,
}


def render(spec: dict) -> str:
    kind = spec.get("kind", "flow")
    if kind not in DRAW:
        raise SystemExit(f"unknown diagram kind {kind}")
    return DRAW[kind](spec)


def load_topics() -> list[dict]:
    files = sorted(CONTENT.glob("ch*.json"))
    if len(files) != 12:
        raise SystemExit(f"expected 12 chapter files, found {len(files)}: {[p.name for p in files]}")
    rows = []
    seen = set()
    for path in files:
        data = json.loads(path.read_text(encoding="utf-8"))
        chapter = data["chapter_slug"]
        for topic in data["topics"]:
            slug = topic["slug"]
            if not slug.startswith("bio1-") or not re.fullmatch(r"[a-z0-9-]{1,80}", slug):
                raise SystemExit(f"bad slug {slug}")
            if slug in seen:
                raise SystemExit(f"duplicate slug {slug}")
            seen.add(slug)
            if "$" in topic["body_md"] or "\\" in topic["body_md"]:
                raise SystemExit(f"{slug} contains $ or backslash")
            if f"/diagrams/bio1/{slug}.svg" not in topic["body_md"]:
                raise SystemExit(f"{slug} missing diagram link")
            if "## মনে রাখো" not in topic["body_md"]:
                raise SystemExit(f"{slug} missing মনে রাখো")
            topic["chapter_slug"] = chapter
            rows.append(topic)
    return rows


def write_diagrams(rows: list[dict]) -> None:
    DIAGRAMS.mkdir(parents=True, exist_ok=True)
    for topic in rows:
        svg = render(topic["diagram"])
        (DIAGRAMS / f"{topic['slug']}.svg").write_text(svg, encoding="utf-8")


def sql(rows: list[dict]) -> str:
    values = []
    for topic in rows:
        body = topic["body_md"].replace("'", "''")
        title = topic["title_bn"].replace("'", "''")
        values.append(
            "  ("
            f"'{topic['chapter_slug']}', '{topic['slug']}', '{title}', "
            f"$bio1md${topic['body_md']}$bio1md$, {int(topic['sort_order'])}, true)"
        )
    joined = ",\n".join(values)
    return f"""-- Original HSC biology first-paper study notes.
-- Chapter ids come from paper slug biology-prothom and chapter slug.

insert into public.topics (chapter_id, slug, title_bn, body_md, sort_order, published)
select c.id, v.slug, v.title_bn, v.body_md, v.sort_order, v.published
from (values
{joined}
) as v(chapter_slug, slug, title_bn, body_md, sort_order, published)
join public.chapters c on c.slug = v.chapter_slug
join public.papers p on p.id = c.paper_id and p.slug = 'biology-prothom'
on conflict (slug) do update
set chapter_id = excluded.chapter_id,
    title_bn = excluded.title_bn,
    body_md = excluded.body_md,
    sort_order = excluded.sort_order,
    published = excluded.published;
"""


def main() -> None:
    rows = load_topics()
    write_diagrams(rows)
    out = MIGRATION_DIR / "bio1_topics.sql"
    out.write_text(sql(rows), encoding="utf-8")
    by_chapter: dict[str, int] = {}
    for row in rows:
        by_chapter[row["chapter_slug"]] = by_chapter.get(row["chapter_slug"], 0) + 1
    print(f"topics {len(rows)}")
    for key in by_chapter:
        print(f"{key} {by_chapter[key]}")
    print(f"sql {out}")


if __name__ == "__main__":
    main()
