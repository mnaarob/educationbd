import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { topics } from "./topics.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const diagramDir = join(root, "public/diagrams/bio2");
const migration = join(root, "supabase/migrations/20261113113000_biology_2nd_topics.sql");

function xml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function diagram(title, nodes) {
  const width = 720;
  const top = 68;
  const boxH = 56;
  const gap = 28;
  const height = top + nodes.length * (boxH + gap) + 20;
  const boxes = nodes
    .map((label, index) => {
      const y = top + index * (boxH + gap);
      const arrow =
        index < nodes.length - 1
          ? `<line x1="360" y1="${y + boxH}" x2="360" y2="${y + boxH + gap - 10}" stroke="#0054a5" stroke-width="2"/>
             <polygon points="360,${y + boxH + gap - 2} 353,${y + boxH + gap - 14} 367,${y + boxH + gap - 14}" fill="#0054a5"/>`
          : "";
      return `<rect x="70" y="${y}" width="580" height="${boxH}" rx="12" fill="#f4f7fb" stroke="#151515" stroke-width="1.5"/>
        <text x="360" y="${y + 35}" text-anchor="middle" font-size="18">${xml(label)}</text>
        ${arrow}`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${xml(title)}">
  <rect width="${width}" height="${height}" rx="16" fill="#ffffff"/>
  <text x="36" y="38" font-size="18" font-weight="700">${xml(title)}</text>
  ${boxes}
</svg>
`;
}

function body(topic) {
  const image = `![${topic.title}](/diagrams/bio2/${topic.slug}.svg)`;
  const paragraphs = topic.paragraphs.map((paragraph) => paragraph.trim()).join("\n\n");
  const remember = topic.remember.map((item) => `- ${item}`).join("\n");
  return `${image}\n\n${paragraphs}\n\n**মনে রাখো**\n\n${remember}\n`;
}

const byChapter = new Map();
for (const topic of topics) {
  const list = byChapter.get(topic.chapter) ?? [];
  list.push(topic);
  byChapter.set(topic.chapter, list);
}

mkdirSync(diagramDir, { recursive: true });

const inserts = [];
for (const [chapter, list] of byChapter) {
  list.forEach((topic, index) => {
    topic.sort = index + 1;
    writeFileSync(join(diagramDir, `${topic.slug}.svg`), diagram(topic.title, topic.nodes));
    const markdown = body(topic);
    inserts.push(`  ('${chapter}', '${topic.slug}', '${topic.title.replaceAll("'", "''")}', ${topic.sort}, $bio$${markdown}$bio$)`);
  });
}

const sql = `-- Original study notes for HSC Biology 2nd paper. Titles follow the NCTB section list.
-- Sentences and figures are written for this site; they are not copied from the textbook.

insert into public.topics (chapter_id, slug, title_bn, sort_order, body_md, published)
select chapters.id, seed.slug, seed.title_bn, seed.sort_order, seed.body_md, true
from (
  values
${inserts.join(",\n")}
) as seed(chapter_slug, slug, title_bn, sort_order, body_md)
join public.chapters on chapters.slug = seed.chapter_slug
join public.papers on papers.id = chapters.paper_id and papers.slug = 'biology-ditiyo'
on conflict (slug) do update
set
  title_bn = excluded.title_bn,
  body_md = excluded.body_md,
  sort_order = excluded.sort_order,
  published = true;
`;

writeFileSync(migration, sql);
console.log(`topics ${topics.length} chapters ${byChapter.size} -> ${migration}`);
