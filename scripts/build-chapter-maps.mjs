import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const doodleDir = join(root, "public", "doodles");

const icons = {
  book: `<path d="M6 16c14-8 22-8 34 0v48c-12-7-22-7-34 0z"/><path d="M74 16c-14-8-22-8-34 0v48c12-7 22-7 34 0z"/><path d="M40 16v48"/>`,
  quill: `<path d="M18 62c18-28 28-40 46-50"/><path d="M46 22c6 10 8 22 4 34"/><path d="M18 62l-6 10 12-2"/>`,
  leaf: `<path d="M14 58c8-28 28-42 52-46-4 24-16 42-46 50z"/><path d="M22 54c10-8 22-16 36-24"/>`,
  tree: `<path d="M40 74V42"/><path d="M40 48c-16-2-26-16-22-28 12 2 20 12 22 22 2-10 10-20 22-22 4 12-6 26-22 28"/>`,
  boat: `<path d="M12 48h56l-8 16H22z"/><path d="M40 48V22"/><path d="M40 24l22 16"/><path d="M8 70c8 6 14 6 22 0s14-6 22 0 14 6 22 0"/>`,
  wave: `<path d="M6 28c8 8 14 8 22 0s14-8 22 0 14 8 22 0"/><path d="M6 46c8 8 14 8 22 0s14-8 22 0 14 8 22 0"/><path d="M6 64c8 8 14 8 22 0s14-8 22 0 14 8 22 0"/>`,
  mountain: `<path d="M6 66L30 24l14 22 10-14 20 34z"/><path d="M26 40l8 12"/>`,
  sun: `<circle cx="40" cy="40" r="14"/><path d="M40 12v8M40 60v8M12 40h8M60 40h8M20 20l6 6M54 54l6 6M54 20l-6 6M20 54l-6 6"/>`,
  flame: `<path d="M40 10c8 14 18 18 18 34a18 18 0 0 1-36 0c0-10 8-16 12-24 2 8 6 10 6 10z"/>`,
  rain: `<path d="M22 36a16 12 0 0 1 28-6 12 12 0 0 1 16 12H20a10 10 0 0 1 2-6z"/><path d="M24 52l-4 12M40 52l-4 12M56 52l-4 12"/>`,
  envelope: `<path d="M8 22h64v40H8z"/><path d="M8 22l32 24L72 22"/>`,
  scroll: `<path d="M18 16h40a8 8 0 0 1 8 8v40H26a8 8 0 0 1-8-8z"/><path d="M18 16c0 8-6 8-6 16"/><path d="M30 32h24M30 44h18"/>`,
  scale: `<path d="M40 16v48M24 64h32"/><path d="M16 28h48"/><path d="M16 28l-8 18h16z"/><path d="M64 28l-8 18h16z"/>`,
  flask: `<path d="M32 12h16M36 12v22L18 66a12 8 0 0 0 44 0L44 34V12"/><path d="M24 52h32"/>`,
  beaker: `<path d="M22 14h36M26 14v18l-8 36h44l-8-36V14"/><path d="M22 46h40"/>`,
  atom: `<circle cx="40" cy="40" r="4"/><ellipse cx="40" cy="40" rx="28" ry="12"/><ellipse cx="40" cy="40" rx="28" ry="12" transform="rotate(60 40 40)"/><ellipse cx="40" cy="40" rx="28" ry="12" transform="rotate(120 40 40)"/>`,
  magnet: `<path d="M18 18v28a22 22 0 0 0 44 0V18"/><path d="M18 18h12v20a10 10 0 0 1-20 0z" transform="translate(8 0)"/><path d="M18 18h14M48 18h14"/>`,
  sine: `<path d="M6 40h68"/><path d="M10 40c8-18 16-18 24 0s16 18 24 0 12-14 16-16"/>`,
  arrow: `<path d="M12 56L58 18"/><path d="M40 16h20v20"/>`,
  axes: `<path d="M14 64V16M14 64h52"/><path d="M14 16l-4 8h8z"/><path d="M66 64l-8-4v8z"/><path d="M14 58c16-8 24-28 40-40"/>`,
  circle: `<circle cx="40" cy="40" r="22"/><path d="M18 40h44M40 18v44"/><circle cx="40" cy="40" r="2" fill="#151515" stroke="none"/>`,
  grid: `<path d="M16 16h48v48H16z"/><path d="M32 16v48M48 16v48M16 32h48M16 48h48"/>`,
  pendulum: `<path d="M16 14h48"/><path d="M40 14l16 36"/><circle cx="56" cy="54" r="8"/>`,
  dna: `<path d="M24 12c16 12 16 20 0 32s-16 20 0 32"/><path d="M56 12c-16 12-16 20 0 32s16 20 0 32"/><path d="M28 24h24M30 40h20M28 56h24"/>`,
  cell: `<ellipse cx="40" cy="40" rx="30" ry="22"/><circle cx="46" cy="38" r="8"/><circle cx="26" cy="44" r="3"/><circle cx="34" cy="28" r="2.5"/>`,
  scope: `<circle cx="32" cy="36" r="14"/><path d="M42 46l16 16"/><path d="M22 36h20M32 26v20"/>`,
  heart: `<path d="M40 66c-16-12-28-22-28-34a14 14 0 0 1 28-4 14 14 0 0 1 28 4c0 12-12 22-28 34z"/>`,
  lungs: `<path d="M40 16v18"/><path d="M40 34c-4 2-16 4-22 14-6 16 4 22 14 16 6-4 8-12 8-18"/><path d="M40 34c4 2 16 4 22 14 6 16-4 22-14 16-6-4-8-12-8-18"/>`,
  bone: `<path d="M22 52c-8-2-12-12-6-16 6 0 8 6 10 8l28-28c2 2 8 4 8 10 4 6-6 14-10 12z"/>`,
  brain: `<path d="M28 28a12 12 0 0 1 24 0 12 12 0 0 1 8 20 14 14 0 0 1-20 12 14 14 0 0 1-20-12 12 12 0 0 1 8-20z"/><path d="M40 24v36M28 36c6 4 8 8 8 14M52 36c-6 4-8 8-8 14"/>`,
  fish: `<path d="M14 40c12-14 28-16 42-8 6 4 12 4 16 0-4 8-4 16 0 22-8-4-16-2-22 2-14 6-28 4-36-4 6-2 8-6 8-12z"/><circle cx="48" cy="36" r="2" fill="#151515" stroke="none"/>`,
  bug: `<ellipse cx="40" cy="44" rx="16" ry="20"/><circle cx="40" cy="22" r="8"/><path d="M24 30l-12-10M56 30l12-10M22 46H8M58 46h14M24 58l-10 10M56 58l10 10"/>`,
  shield: `<path d="M40 10l24 8v22c0 16-10 26-24 32-14-6-24-16-24-32V18z"/><path d="M40 22v28"/>`,
  gear: `<circle cx="40" cy="40" r="10"/><path d="M40 14v8M40 58v8M14 40h8M58 40h8M22 22l6 6M52 52l6 6M52 22l-6 6M22 52l-6 6"/>`,
  factory: `<path d="M8 66V36l16 10V30l16 10V24l16 12v30z"/><path d="M56 66V28h12v38"/><path d="M60 18c0 6 4 6 4 12"/>`,
  drop: `<path d="M40 12c12 16 20 26 20 36a20 20 0 0 1-40 0c0-10 8-20 20-36z"/>`,
  battery: `<path d="M18 24h40v36H18z"/><path d="M58 34h6v16h-6"/><path d="M28 42h20M38 32v20"/>`,
  lens: `<ellipse cx="34" cy="40" rx="16" ry="24"/><path d="M18 40h48M50 22l16-8M50 58l16 8"/>`,
  star: `<path d="M40 12l7 16 18 2-13 12 4 18-16-10-16 10 4-18L12 30l18-2z"/>`,
  ruler: `<path d="M10 28h60v24H10z"/><path d="M18 28v10M28 28v14M38 28v10M48 28v14M58 28v10"/>`,
  cube: `<path d="M16 28l24-12 24 12v28l-24 12-24-12z"/><path d="M16 28l24 12 24-12M40 40v28"/>`,
  spring: `<path d="M28 12h24M40 12v6c10 4 10 8 0 12s-10 8 0 12 10 8 0 12 10 8 0 12v6"/><path d="M28 72h24"/>`,
  orbit: `<circle cx="40" cy="40" r="8"/><ellipse cx="40" cy="40" rx="30" ry="12"/><circle cx="68" cy="36" r="4"/>`,
  circuit: `<path d="M14 28h16v-8h12v24H28v8H14z"/><path d="M42 28h24"/><circle cx="42" cy="28" r="3"/><path d="M54 52h12v12H42"/>`,
  people: `<circle cx="28" cy="22" r="8"/><path d="M14 58c2-14 8-18 14-18s12 4 14 18"/><circle cx="54" cy="24" r="7"/><path d="M42 58c2-12 6-16 12-16s10 4 12 16"/>`,
  seedling: `<path d="M40 70V36"/><path d="M40 48c-14-2-20-14-16-22 10 2 14 12 16 20"/><path d="M40 42c12-6 22-6 24-16-10 0-18 8-24 16"/>`,
  cloud: `<path d="M22 50a12 12 0 0 1 2-22 16 16 0 0 1 30-4 12 12 0 0 1 14 14 10 10 0 0 1-2 18z"/>`,
  bridge: `<path d="M8 50h64"/><path d="M14 50v18M66 50v18"/><path d="M14 50c8-16 16-16 26-4 8 10 16 10 26-4"/>`,
  clock: `<circle cx="40" cy="40" r="24"/><path d="M40 40V24M40 40l12 8"/>`,
  mask: `<path d="M14 24c8-8 44-8 52 0 4 18-2 34-12 40-6-10-10-14-14-14s-8 4-14 14c-10-6-16-22-12-40z"/><path d="M30 40h4M46 40h4M32 52c6 4 12 4 16 0"/>`,
  crown: `<path d="M12 54l8-24 20 16 20-16 8 24z"/><path d="M16 54h48v8H16z"/>`,
  speech: `<path d="M12 16h48a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H36l-12 12v-12H20a8 8 0 0 1-8-8V24a8 8 0 0 1 8-8z"/>`,
  lines: `<path d="M14 22h52M14 36h40M14 50h48M14 64h28"/>`,
  chain: `<ellipse cx="28" cy="40" rx="14" ry="10"/><ellipse cx="50" cy="40" rx="14" ry="10"/>`,
  diode: `<path d="M16 40h16l20-16v32L32 40h32"/><path d="M52 24v32"/>`,
  piston: `<path d="M28 16h24v18H28z"/><path d="M24 34h32v30H24z"/><path d="M40 16V8"/><path d="M30 48h20"/>`,
  coin: `<ellipse cx="40" cy="40" rx="22" ry="22"/><path d="M40 26v28M32 34c6-4 12-4 16 2s2 12-6 14"/>`,
  pin: `<path d="M40 70V38"/><circle cx="40" cy="26" r="12"/>`,
  house: `<path d="M12 36L40 14l28 22v32H12z"/><path d="M34 68V48h12v20"/>`,
  note: `<path d="M28 58V22l28-6v34"/><ellipse cx="24" cy="58" rx="10" ry="7"/><ellipse cx="50" cy="50" rx="10" ry="7"/>`,
  prism: `<path d="M40 14l26 46H14z"/><path d="M66 32h12M66 42h16M66 52h12"/>`,
  slit: `<path d="M22 16v48M34 16v20M34 44v20"/><path d="M8 40h10M48 28c8 6 16 8 24 4M48 40c8 6 16 8 24 4M48 52c8 6 16 8 24 4"/>`,
  charge: `<circle cx="26" cy="40" r="14"/><circle cx="56" cy="40" r="14"/><path d="M26 34v12M20 40h12M56 40h12"/>`,
  graphbar: `<path d="M14 66V14M14 66h54"/><path d="M24 66V42h10v24M40 66V28h10v38M54 66V18"/>`,
  parabola: `<path d="M12 64h56M40 64V16"/><path d="M18 28c8 28 14 36 22 36s14-8 22-36"/>`,
  molecule: `<circle cx="24" cy="48" r="8"/><circle cx="52" cy="26" r="8"/><circle cx="58" cy="54" r="7"/><path d="M30 44l16-14M30 50l22 6"/>`,
  apple: `<path d="M40 26c-12 2-20 14-20 26a16 18 0 0 0 40 0c0-12-8-24-20-26z"/><path d="M40 26c4-10 12-12 16-10"/><path d="M40 30c6 6 8 14 6 20"/>`,
  microscope: `<path d="M28 62h32"/><path d="M36 62V40"/><circle cx="36" cy="30" r="10"/><path d="M46 30h16l4 10"/><path d="M22 18h28"/>`,
};

function place(name, x, y, scale) {
  const body = icons[name];
  if (!body) throw new Error(`missing icon ${name}`);
  const width = (1.7 / scale).toFixed(2);
  return `<g transform="translate(${x} ${y}) scale(${scale})" stroke-width="${width}">${body}</g>`;
}

function svg(parts) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180" fill="none" stroke="#151515" stroke-linecap="round" stroke-linejoin="round">
${parts.map(([name, x, y, scale]) => place(name, x, y, scale)).join("\n")}
</svg>
`;
}

function ch(slug, title, summary, scene) {
  return { slug, title, summary, scene };
}

const papers = [
  {
    slug: "bangla-prothom",
    subject: "bangla",
    title: "প্রথম পত্র",
    subtitle: "সাহিত্যপাঠ ও সহপাঠ: গদ্য, পদ্য, উপন্যাস ও নাটক।",
    sort: 3,
    chapters: [
      ch("bn-nabya", "বাঙ্গালার নব্য লেখকদিগের প্রতি নিবেদন", "নতুন লেখকের দায় ও সাহিত্যের মান নিয়ে এই গদ্যপাঠ সাজানো।", [["scroll", 36, 42, 1.15], ["quill", 145, 40, 1]]),
      ch("bn-oporichita", "অপরিচিতা", "অচেনা পরিচয়ের ভেতর মানুষকে বোঝার একটি গল্পপাঠ।", [["people", 34, 40, 1.1], ["mask", 145, 42, 0.95]]),
      ch("bn-sahitye-khela", "সাহিত্যে খেলা", "সাহিত্যকে হালকা খেলার ছলে দেখার একটি প্রবন্ধপাঠ।", [["book", 32, 44, 1.05], ["note", 148, 46, 0.9]]),
      ch("bn-bilasi", "বিলাসী", "একটি গ্রামীণ চরিত্রের ভাগ্য ও স্বভাব নিয়ে গল্পপাঠ।", [["house", 36, 42, 1.05], ["coin", 150, 46, 0.85]]),
      ch("bn-ordhangi", "অর্ধাঙ্গী", "নারীর জায়গা ও ঘরের সম্পর্ক নিয়ে একটি গদ্যপাঠ।", [["people", 30, 42, 1.05], ["house", 148, 44, 0.95]]),
      ch("bn-jouboner-gan", "যৌবনের গান", "যৌবনের উচ্ছ্বাস ও ডাক নিয়ে একটি গদ্যপাঠ।", [["note", 34, 44, 1], ["flame", 152, 40, 0.95]]),
      ch("bn-jibon-o-brikkho", "জীবন ও বৃক্ষ", "জীবনকে গাছের বৃদ্ধির সঙ্গে মিলিয়ে দেখার প্রবন্ধপাঠ।", [["tree", 36, 36, 1.15], ["seedling", 150, 48, 0.95]]),
      ch("bn-gantobbo-kabul", "গন্তব্য কাবুল", "দূরের পথ ও ভ্রমণের অভিজ্ঞতা নিয়ে একটি গদ্যপাঠ।", [["mountain", 28, 46, 1.05], ["pin", 158, 36, 0.9]]),
      ch("bn-masi-pisi", "মাসি-পিসি", "আত্মীয়তার টানাপোড়েন নিয়ে একটি ছোটগল্পপাঠ।", [["people", 40, 38, 1.15], ["house", 150, 50, 0.8]]),
      ch("bn-kopildas", "কপিলদাস মুর্মুর শেষ কাজ", "একজন মানুষের শেষ সিদ্ধান্ত নিয়ে গল্পপাঠ।", [["clock", 36, 42, 1], ["scroll", 145, 46, 0.95]]),
      ch("bn-necklace", "নেকলেস", "একটি অলংকারকে ঘিরে ভুল ও মূল্য নিয়ে গল্পপাঠ।", [["circle", 36, 42, 0.9], ["star", 148, 40, 0.85]]),
      ch("bn-raincoat", "রেইনকোট", "বৃষ্টিভেজা শহরের এক সন্ধ্যা নিয়ে গল্পপাঠ।", [["rain", 34, 36, 1.1], ["people", 145, 48, 0.9]]),
      ch("bn-ritu-bornon", "ঋতু বর্ণন", "ঋতুর বদল ও প্রকৃতির রূপ নিয়ে একটি পদ্যপাঠ।", [["sun", 28, 36, 0.85], ["leaf", 120, 40, 0.9], ["rain", 155, 70, 0.7]]),
      ch("bn-bibhishon", "বিভীষণের প্রতি মেঘনাদ", "যুদ্ধের মাঠে আত্মসম্মান ও সম্পর্ক নিয়ে পদ্যপাঠ।", [["shield", 34, 38, 1.05], ["flame", 150, 42, 0.9]]),
      ch("bn-sonar-tori", "সোনার তরী", "ফসল, নদী ও পারাপার নিয়ে একটি কবিতাপাঠ।", [["boat", 30, 40, 1.15], ["wave", 145, 55, 0.75]]),
      ch("bn-bidrohi", "বিদ্রোহী", "বাঁধ ভাঙার ঘোষণা নিয়ে একটি কবিতাপাঠ।", [["flame", 32, 34, 1.1], ["arrow", 140, 48, 0.95]]),
      ch("bn-suchetana", "সুচেতনা", "ইতিহাসের স্রোত ও মানুষের জেগে ওঠা নিয়ে কবিতাপাঠ।", [["wave", 28, 48, 0.9], ["sun", 150, 36, 0.8]]),
      ch("bn-protidan", "প্রতিদান", "গ্রাম, স্নেহ ও ফেরত দেওয়ার ভাব নিয়ে কবিতাপাঠ।", [["house", 30, 42, 1], ["heart", 155, 42, 0.8]]),
      ch("bn-taharei", "তাহারেই পড়ে মনে", "হারিয়ে যাওয়া মুখ মনে পড়ার একটি কবিতাপাঠ।", [["cloud", 30, 40, 1], ["leaf", 155, 50, 0.85]]),
      ch("bn-padma", "পদ্মা", "নদীর বিস্তার ও তীরের জীবন নিয়ে কবিতাপাঠ।", [["wave", 28, 42, 1.05], ["boat", 145, 48, 0.8]]),
      ch("bn-atharo-bochor", "আঠারো বছর বয়স", "তরুণ বয়সের সাহস ও স্বপ্ন নিয়ে কবিতাপাঠ।", [["sun", 30, 36, 0.9], ["arrow", 140, 55, 0.85]]),
      ch("bn-february-1969", "ফেব্রুয়ারি ১৯৬৯", "ভাষা আন্দোলনের সময় ও রাজপথ নিয়ে কবিতাপাঠ।", [["flame", 32, 36, 1], ["people", 140, 48, 0.95]]),
      ch("bn-kingbodonti", "আমি কিংবদন্তির কথা বলছি", "মুক্তিযুদ্ধের স্মৃতি ও বীরত্ব নিয়ে কবিতাপাঠ।", [["shield", 30, 38, 1], ["star", 150, 40, 0.85]]),
      ch("bn-prottaborton", "প্রত্যাবর্তনের লজ্জা", "ফিরে আসার দ্বিধা ও লজ্জা নিয়ে কবিতাপাঠ।", [["bridge", 26, 48, 1], ["pin", 160, 36, 0.8]]),
      ch("bn-lalshalu", "লালসালু", "গ্রামের বিশ্বাস ও ক্ষমতা নিয়ে একটি উপন্যাসপাঠ।", [["house", 28, 42, 1], ["scroll", 145, 44, 0.95]]),
      ch("bn-siraj", "সিরাজ-উদ-দৌলা", "ইতিহাসের একটি রাজদরবার নিয়ে নাটকপাঠ।", [["crown", 32, 40, 1.05], ["mask", 148, 44, 0.9]]),
    ],
  },
  {
    slug: "bangla-ditiyo",
    subject: "bangla",
    title: "দ্বিতীয় পত্র",
    subtitle: "ব্যাকরণ, তারপর নির্মিতি — ২০২৬ সালের প্রশ্নপত্রের ক্রমে।",
    sort: 4,
    chapters: [
      ch("bn2-uchcharon", "বাংলা উচ্চারণ", "ধ্বনি ও উচ্চারণের নিয়ম চেনার অনুশীলন।", [["speech", 40, 40, 1.15], ["wave", 145, 55, 0.7]]),
      ch("bn2-banan", "বাংলা বানান", "প্রমিত বানান চেনা ও ভুল বানান শোধরানোর অনুশীলন।", [["lines", 36, 42, 1.1], ["quill", 150, 42, 0.9]]),
      ch("bn2-shobdosreni", "ব্যাকরণিক শব্দশ্রেণি", "বাক্যের শব্দকে শ্রেণিতে ভাগ করার অনুশীলন।", [["grid", 36, 40, 1], ["lines", 145, 48, 0.75]]),
      ch("bn2-shobdogothon", "উপসর্গ, প্রত্যয় ও সমাস", "শব্দ কীভাবে গড়ে ওঠে তা চেনার অনুশীলন।", [["chain", 34, 46, 1.05], ["grid", 145, 42, 0.75]]),
      ch("bn2-bakko", "বাক্যতত্ত্ব", "বাক্যের গড়ন ও রূপান্তর চেনার অনুশীলন।", [["lines", 32, 40, 1.1], ["arrow", 150, 50, 0.8]]),
      ch("bn2-opoproyog", "অপপ্রয়োগ ও শুদ্ধ প্রয়োগ", "ভুল প্রয়োগ ধরে শুদ্ধ রূপ লেখার অনুশীলন।", [["scale", 32, 38, 1], ["quill", 155, 46, 0.85]]),
      ch("bn2-poribhasha", "পারিভাষিক শব্দ ও অনুবাদ", "পারিভাষিক শব্দ ও ইংরেজি থেকে বাংলা অনুবাদের অনুশীলন।", [["book", 30, 44, 1], ["speech", 145, 42, 0.9]]),
      ch("bn2-dinlipi", "দিনলিপি, ভাষণ ও প্রতিবেদন", "দিনলিপি, ভাষণ বা প্রতিবেদন সাজানোর অনুশীলন।", [["scroll", 30, 40, 1.05], ["people", 145, 46, 0.9]]),
      ch("bn2-chithi", "বৈদ্যুতিন চিঠি, পত্র ও আবেদনপত্র", "চিঠি, ইমেল বা আবেদনপত্র লেখার অনুশীলন।", [["envelope", 34, 42, 1.15], ["quill", 150, 46, 0.85]]),
      ch("bn2-sarangsho", "সারাংশ ও ভাবসম্প্রসারণ", "মূল ভাব সংক্ষেপে ও বিস্তারে লেখার অনুশীলন।", [["scroll", 30, 42, 1], ["lines", 145, 44, 0.85]]),
      ch("bn2-songlap", "সংলাপ ও ক্ষুদে গল্প", "কথোপকথন বা ছোট গল্প গড়ে তোলার অনুশীলন।", [["speech", 28, 40, 1], ["book", 145, 46, 0.9]]),
      ch("bn2-probandho", "প্রবন্ধ রচনা", "একটি বিষয় ধরে প্রবন্ধ সাজানোর অনুশীলন।", [["lines", 30, 38, 1.05], ["quill", 150, 40, 1]]),
    ],
  },
  {
    slug: "english-prothom",
    subject: "english",
    title: "First Paper",
    subtitle: "English For Today: twelve units, then reading for pleasure.",
    sort: 5,
    chapters: [
      ch("en-education-life", "Education and Life", "Reading about school, technology, and taking part in civic life.", [["book", 30, 42, 1.05], ["people", 145, 44, 0.95]]),
      ch("en-art-craft", "Art and Craft", "Reading about beauty, folk music, and making things by hand.", [["note", 32, 42, 1], ["leaf", 150, 46, 0.9]]),
      ch("en-myths-literature", "Myths and Literature", "Reading myths and legends from Bengal and beyond.", [["book", 30, 44, 1], ["star", 152, 38, 0.85]]),
      ch("en-history", "History", "Reading speeches and the lives of people who shaped events.", [["scroll", 30, 42, 1.05], ["clock", 150, 44, 0.85]]),
      ch("en-human-rights", "Human Rights", "Reading about rights to health, education, and a fair life.", [["scale", 28, 38, 1], ["people", 145, 46, 0.9]]),
      ch("en-dreams", "Dreams", "Reading what a dream is, in life and in literature.", [["cloud", 30, 38, 1.05], ["moon", 155, 48, 0.8]]),
      ch("en-youthful-achievers", "Youthful Achievers", "Reading about young people who crossed a hard limit.", [["mountain", 26, 46, 1], ["arrow", 150, 42, 0.85]]),
      ch("en-relationships", "Relationships", "Reading about family, warmth, and care between people.", [["people", 30, 40, 1.1], ["heart", 155, 44, 0.8]]),
      ch("en-adolescence", "Adolescence", "Reading about growing up, pressure, and saying no to bullying.", [["people", 28, 42, 1], ["cloud", 150, 40, 0.9]]),
      ch("en-lifestyle", "Lifestyle", "Reading about manners, food, fitness, and how people spend.", [["apple", 32, 40, 0.95], ["clock", 150, 44, 0.85]]),
      ch("en-peace-conflict", "Peace and Conflict", "Reading about conflict, war, and the wish for peace.", [["bridge", 24, 50, 0.95], ["shield", 155, 38, 0.8]]),
      ch("en-environment", "Environment and Nature", "Reading about water, species, and justice for the environment.", [["tree", 28, 36, 1.05], ["drop", 155, 44, 0.85]]),
      ch("en-pleasure-stories", "Reading for Pleasure: Short Stories", "Stories set aside for reading that is not tied to a unit test.", [["book", 40, 40, 1.2]]),
      ch("en-pleasure-poems", "Reading for Pleasure: Poems", "Poems set aside for unhurried reading.", [["quill", 40, 36, 1.15], ["leaf", 145, 48, 0.9]]),
      ch("en-pleasure-drama", "Reading for Pleasure: Drama", "A play set aside for reading aloud in the mind.", [["mask", 46, 38, 1.2]]),
    ],
  },
  {
    slug: "english-ditiyo",
    subject: "english",
    title: "Second Paper",
    subtitle: "Grammar first, then composition, in the order of the question paper.",
    sort: 6,
    chapters: [
      ch("en2-articles", "Articles", "Choosing a, an, the, or no article in a passage.", [["lines", 36, 42, 1.05], ["quill", 150, 44, 0.85]]),
      ch("en2-prepositions", "Prepositions", "Filling the small words that tie a sentence together.", [["chain", 40, 46, 1.15]]),
      ch("en2-phrases", "Phrases", "Using fixed phrases such as had better or let alone.", [["speech", 36, 40, 1.1]]),
      ch("en2-completing-sentences", "Completing sentences", "Finishing a sentence with the right clause.", [["lines", 30, 42, 1], ["arrow", 150, 50, 0.8]]),
      ch("en2-verbs", "Right form of verbs", "Putting the verb in the form the sentence needs.", [["clock", 34, 40, 0.95], ["lines", 130, 46, 0.8]]),
      ch("en2-transformation", "Transformation of sentences", "Rewriting a sentence as the instruction asks.", [["arrow", 32, 44, 1], ["lines", 140, 42, 0.85]]),
      ch("en2-narration", "Narration", "Moving speech between direct and indirect form.", [["speech", 28, 40, 1], ["people", 145, 46, 0.85]]),
      ch("en2-pronouns", "Pronoun reference", "Making each pronoun point at the right noun.", [["people", 36, 40, 1.05], ["arrow", 150, 55, 0.7]]),
      ch("en2-modifiers", "Modifiers", "Adding the word that narrows a noun or a verb.", [["lines", 32, 40, 1], ["pin", 155, 36, 0.75]]),
      ch("en2-connectors", "Sentence connectors", "Joining ideas with the linking word that fits.", [["chain", 32, 48, 1], ["bridge", 130, 40, 0.75]]),
      ch("en2-synonym-antonym", "Synonyms and antonyms", "Matching a word with one of similar or opposite sense.", [["scale", 36, 38, 1.05]]),
      ch("en2-punctuation", "Punctuation", "Marking pauses, stops, and speech in a passage.", [["quill", 36, 40, 1.05], ["lines", 140, 48, 0.8]]),
      ch("en2-letter", "Formal letter and email", "Writing a formal letter, email, or application.", [["envelope", 40, 42, 1.2]]),
      ch("en2-report", "Report writing", "Writing a short news report with a clear lead.", [["scroll", 32, 40, 1.05], ["pin", 155, 38, 0.8]]),
      ch("en2-paragraph", "Paragraph", "Writing one paragraph that stays on a single idea.", [["lines", 46, 40, 1.2]]),
      ch("en2-composition", "Composition", "Writing a short essay on the topic the paper sets.", [["book", 30, 42, 1], ["quill", 150, 42, 0.95]]),
    ],
  },
  {
    slug: "math-prothom",
    subject: "math",
    title: "প্রথম পত্র",
    subtitle: "উচ্চতর গণিত — ম্যাট্রিক্স, জ্যামিতি, ত্রিকোণমিতি ও ক্যালকুলাস।",
    sort: 7,
    chapters: [
      ch("math-matrix", "ম্যাট্রিক্স ও নির্ণায়ক", "সারি-কলাম সাজিয়ে নির্ণায়ক বের করার অঙ্ক।", [["grid", 46, 40, 1.2]]),
      ch("math-vector", "ভেক্টর", "দিক ও মান নিয়ে যোগ-বিয়োগের অঙ্ক।", [["arrow", 36, 48, 1.15], ["arrow", 70, 70, 0.7]]),
      ch("math-straight-line", "সরলরেখা", "ঢাল, ছেদ ও দুই রেখার সম্পর্কের অঙ্ক।", [["axes", 46, 38, 1.15]]),
      ch("math-circle", "বৃত্ত", "কেন্দ্র, ব্যাসার্ধ ও স্পর্শকের অঙ্ক।", [["circle", 50, 38, 1.2]]),
      ch("math-permutation", "বিন্যাস ও সমাবেশ", "সাজানো ও বেছে নেওয়ার গণনার অঙ্ক।", [["grid", 30, 44, 0.85], ["people", 140, 42, 0.95]]),
      ch("math-trig-ratio", "ত্রিকোণমিতিক অনুপাত", "কোণের অনুপাত ও পরিচিতির অঙ্ক।", [["axes", 28, 42, 0.9], ["circle", 145, 40, 0.75]]),
      ch("math-compound-angle", "সংযুক্ত কোণের ত্রিকোণমিতিক অনুপাত", "দুই কোণ জুড়ে সাইন-কোসাইনের অঙ্ক।", [["circle", 32, 40, 0.85], ["sine", 130, 50, 0.85]]),
      ch("math-function", "ফাংশন ও ফাংশনের লেখচিত্র", "ফাংশনের মান ও লেখ আঁকার অঙ্ক।", [["axes", 30, 40, 0.95], ["sine", 130, 48, 0.9]]),
      ch("math-differentiation", "অন্তরীকরণ", "ঢাল ও পরিবর্তনের হার বের করার অঙ্ক।", [["axes", 32, 40, 0.9], ["arrow", 145, 36, 0.75]]),
      ch("math-integration", "যোগজীকরণ", "ক্ষেত্রফল ও বিপরীত অন্তরীকরণের অঙ্ক।", [["parabola", 28, 40, 0.95], ["grid", 150, 46, 0.65]]),
    ],
  },
  {
    slug: "math-ditiyo",
    subject: "math",
    title: "দ্বিতীয় পত্র",
    subtitle: "উচ্চতর গণিত — সংখ্যা, কনিক, বলবিদ্যা ও সম্ভাবনা।",
    sort: 8,
    chapters: [
      ch("math2-real-numbers", "বাস্তব সংখ্যা ও অসমতা", "বাস্তব সংখ্যা ও অসমতার সমাধানের অঙ্ক।", [["axes", 32, 42, 0.95], ["scale", 145, 40, 0.75]]),
      ch("math2-linear-programming", "যোগাশ্রয়ী প্রোগ্রাম", "সীমারেখা এঁকে সর্বোচ্চ মান বের করার অঙ্ক।", [["graphbar", 30, 40, 0.95], ["axes", 140, 46, 0.7]]),
      ch("math2-complex", "জটিল সংখ্যা", "আর্গান্ড তলে জটিল সংখ্যার অঙ্ক।", [["axes", 30, 42, 0.9], ["circle", 150, 42, 0.7]]),
      ch("math2-polynomial", "বহুপদী ও বহুপদী সমীকরণ", "মূল ও সহগের সম্পর্ক বের করার অঙ্ক।", [["parabola", 36, 40, 1.05]]),
      ch("math2-binomial", "দ্বিপদী বিস্তৃতি", "দ্বিপদী রাশির পদ বের করার অঙ্ক।", [["grid", 32, 42, 0.9], ["lines", 140, 46, 0.8]]),
      ch("math2-conics", "কনিক", "পরাবৃত্ত, উপবৃত্ত ও অধিবৃত্তের লেখের অঙ্ক।", [["parabola", 26, 42, 0.9], ["circle", 155, 44, 0.65]]),
      ch("math2-inverse-trig", "বিপরীত ত্রিকোণমিতিক ফাংশন ও ত্রিকোণমিতিক সমীকরণ", "বিপরীত অনুপাত ও সমীকরণের সমাধান।", [["sine", 28, 46, 0.95], ["circle", 150, 40, 0.7]]),
      ch("math2-statics", "স্থিতিবিদ্যা", "বল, ভ্রামক ও সাম্যের অঙ্ক।", [["scale", 32, 36, 1], ["cube", 150, 50, 0.7]]),
      ch("math2-particle-motion", "সমতলে বস্তুকণার গতি", "সমতলে বেগ, ত্বরণ ও প্রাসের অঙ্ক।", [["parabola", 28, 44, 0.9], ["arrow", 150, 40, 0.75]]),
      ch("math2-probability", "বিস্তার পরিমাপ ও সম্ভাবনা", "বিচ্যুতি ও ঘটনার সম্ভাবনার অঙ্ক।", [["graphbar", 28, 40, 0.95], ["coin", 155, 44, 0.7]]),
    ],
  },
  {
    slug: "chemistry-prothom",
    subject: "chemistry",
    title: "প্রথম পত্র",
    subtitle: "পরীক্ষাগার, গুণগত রসায়ন, বন্ধন ও রাসায়নিক পরিবর্তন।",
    sort: 9,
    chapters: [
      ch("chem-lab-safety", "ল্যাবরেটরির নিরাপদ ব্যবহার", "ল্যাবে সতর্কতা, চিহ্ন ও দুর্ঘটনা এড়ানোর কাজ।", [["flask", 32, 38, 1.05], ["shield", 145, 42, 0.85]]),
      ch("chem-qualitative", "গুণগত রসায়ন", "পরমাণুর গঠন ও লবণ চেনার ধারণা।", [["atom", 30, 40, 0.9], ["beaker", 145, 42, 0.85]]),
      ch("chem-periodic", "মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন", "পর্যায় সারণি ও বন্ধনের ধরন চেনা।", [["grid", 28, 42, 0.85], ["molecule", 140, 42, 0.95]]),
      ch("chem-chemical-change", "রাসায়নিক পরিবর্তন", "বিক্রিয়ার হার, সাম্য ও অম্ল-ক্ষারকের হিসাব।", [["flask", 32, 38, 1], ["arrow", 145, 50, 0.8]]),
      ch("chem-applied", "কর্মমুখী রসায়ন", "খাবার, রক্ত ও কলয়েডের মতো প্রয়োগের রসায়ন।", [["apple", 32, 40, 0.95], ["beaker", 145, 42, 0.85]]),
    ],
  },
  {
    slug: "chemistry-ditiyo",
    subject: "chemistry",
    title: "দ্বিতীয় পত্র",
    subtitle: "পরিবেশ, জৈব, পরিমাণ, তড়িৎ ও অর্থনৈতিক রসায়ন।",
    sort: 10,
    chapters: [
      ch("chem2-environment", "পরিবেশ রসায়ন", "গ্যাস, বায়ু ও পানির দূষণ নিয়ে হিসাব ও ধারণা।", [["cloud", 28, 36, 1], ["factory", 140, 46, 0.8]]),
      ch("chem2-organic", "জৈব রসায়ন", "হাইড্রোকার্বন ও জৈব যৌগের বিক্রিয়া চেনা।", [["molecule", 30, 40, 1.05], ["chain", 145, 50, 0.8]]),
      ch("chem2-quantitative", "পরিমাণগত রসায়ন", "মোল, ঘনমাত্রা ও টাইট্রেশনের হিসাব।", [["beaker", 30, 38, 1], ["scale", 140, 42, 0.8]]),
      ch("chem2-electro", "তড়িৎ রসায়ন", "তড়িৎবিশ্লেষণ ও কোষের হিসাব।", [["battery", 32, 40, 1.05], ["circuit", 140, 46, 0.8]]),
      ch("chem2-economic", "অর্থনৈতিক রসায়ন", "সার, সিমেন্ট ও জ্বালানির শিল্পপ্রক্রিয়া।", [["factory", 30, 42, 1], ["gear", 150, 42, 0.75]]),
    ],
  },
  {
    slug: "biology-prothom",
    subject: "biology",
    title: "প্রথম পত্র",
    subtitle: "উদ্ভিদবিজ্ঞান — কোষ থেকে পরিবেশ পর্যন্ত।",
    sort: 11,
    chapters: [
      ch("bio-cell", "কোষ ও এর গঠন", "কোষপ্রাচীর, অঙ্গাণু ও বংশগতীয় বস্তু চেনা।", [["cell", 46, 38, 1.2]]),
      ch("bio-division", "কোষ বিভাজন", "এক কোষ থেকে দুই কোষ হওয়ার ধাপ।", [["cell", 28, 44, 0.85], ["cell", 130, 44, 0.85]]),
      ch("bio-cell-chemistry", "কোষ রসায়ন", "কোষের অণু ও তাদের কাজ চেনা।", [["molecule", 32, 40, 1], ["beaker", 145, 44, 0.8]]),
      ch("bio-microbes", "অণুজীব", "ভাইরাস ও ব্যাকটেরিয়ার মতো ক্ষুদ্র জীব চেনা।", [["scope", 32, 40, 1], ["bug", 145, 44, 0.75]]),
      ch("bio-algae-fungi", "শৈবাল ও ছত্রাক", "শৈবাল ও ছত্রাকের গঠন ও ভূমিকা।", [["leaf", 30, 40, 1], ["drop", 155, 46, 0.8]]),
      ch("bio-bryophyta", "ব্রায়োফাইটা ও টেরিডোফাইটা", "মস ও ফার্নজাতীয় উদ্ভিদের পরিচয়।", [["seedling", 32, 36, 1.1], ["leaf", 145, 48, 0.9]]),
      ch("bio-gymnosperm", "নগ্নবীজী ও আবৃতবীজী উদ্ভিদ", "বীজের আবরণ অনুসারে উদ্ভিদ চেনা।", [["tree", 30, 34, 1.05], ["apple", 150, 48, 0.75]]),
      ch("bio-tissue", "টিস্যু ও টিস্যুতন্ত্র", "উদ্ভিদ দেহের কলা ও তাদের বিন্যাস।", [["grid", 32, 42, 0.9], ["leaf", 145, 44, 0.9]]),
      ch("bio-physiology", "উদ্ভিদ শারীরতত্ত্ব", "পানি, খাদ্য তৈরি ও বৃদ্ধির প্রক্রিয়া।", [["leaf", 28, 40, 1], ["sun", 145, 36, 0.8]]),
      ch("bio-reproduction", "উদ্ভিদ প্রজনন", "ফুল, বীজ ও বংশবৃদ্ধির ধাপ।", [["seedling", 36, 36, 1.1], ["flower", 145, 44, 0.9]]),
      ch("bio-biotech", "জীবপ্রযুক্তি", "জীবের কৌশল কাজে লাগানোর ধারণা।", [["dna", 30, 38, 0.95], ["gear", 145, 44, 0.8]]),
      ch("bio-conservation", "জীবের পরিবেশ, বিস্তার ও সংরক্ষণ", "উদ্ভিদ কোথায় থাকে এবং কীভাবে রক্ষা পায়।", [["tree", 26, 36, 1], ["shield", 145, 42, 0.85]]),
    ],
  },
  {
    slug: "biology-ditiyo",
    subject: "biology",
    title: "দ্বিতীয় পত্র",
    subtitle: "প্রাণিবিজ্ঞান — শ্রেণিবিন্যাস থেকে আচরণ পর্যন্ত।",
    sort: 12,
    chapters: [
      ch("bio2-diversity", "প্রাণীর বিভিন্নতা ও শ্রেণিবিন্যাস", "প্রাণীকে পর্ব ও শ্রেণিতে ভাগ করার কাজ।", [["fish", 26, 44, 0.9], ["bug", 130, 40, 0.7], ["bird", 165, 36, 0.7]]),
      ch("bio2-introduction", "প্রাণীর পরিচিতি", "হাইড্রা, ঘাসফড়িং ও রুই মাছের গঠন চেনা।", [["bug", 28, 40, 0.9], ["fish", 130, 46, 0.9]]),
      ch("bio2-digestion", "মানব শারীরতত্ত্ব: পরিপাক ও শোষণ", "খাদ্য ভাঙা ও শোষণের পথ।", [["apple", 32, 40, 1], ["wave", 140, 55, 0.7]]),
      ch("bio2-blood", "মানব শারীরতত্ত্ব: রক্ত ও সঞ্চালন", "রক্তের উপাদান ও হৃৎপিণ্ডের কাজ।", [["heart", 40, 38, 1.15]]),
      ch("bio2-respiration", "মানব শারীরতত্ত্ব: শ্বাসক্রিয়া ও শ্বসন", "শ্বাস নেওয়া ও কোষে শক্তি ছাড়ার পথ।", [["lungs", 42, 36, 1.15]]),
      ch("bio2-excretion", "মানব শারীরতত্ত্ব: বর্জ্য ও নিষ্কাশন", "দেহ থেকে বর্জ্য বের করার পথ।", [["drop", 36, 36, 1], ["beaker", 140, 44, 0.8]]),
      ch("bio2-locomotion", "মানব শারীরতত্ত্ব: চলন ও অঙ্গচালনা", "হাড়, পেশি ও সন্ধির কাজ।", [["bone", 36, 42, 1.1]]),
      ch("bio2-coordination", "মানব শারীরতত্ত্ব: সমন্বয় ও নিয়ন্ত্রণ", "স্নায়ু, ইন্দ্রিয় ও হরমোনের সমন্বয়।", [["brain", 36, 38, 1.05], ["sine", 140, 55, 0.7]]),
      ch("bio2-continuity", "মানব জীবনের ধারাবাহিকতা", "প্রজনন ও বংশের ধারা বজায় রাখার পথ।", [["people", 30, 40, 1], ["dna", 140, 42, 0.75]]),
      ch("bio2-defense", "মানবদেহের প্রতিরক্ষা", "দেহ কীভাবে রোগের বিরুদ্ধে দাঁড়ায়।", [["shield", 36, 36, 1.1], ["cell", 145, 50, 0.7]]),
      ch("bio2-genetics", "জিনতত্ত্ব ও বিবর্তন", "বৈশিষ্ট্যের উত্তরাধিকার ও প্রজাতির বদল।", [["dna", 32, 36, 1], ["tree", 145, 44, 0.75]]),
      ch("bio2-behavior", "প্রাণীর আচরণ", "সহজাত ও শেখা আচরণ চেনা।", [["fish", 28, 46, 0.95], ["people", 135, 40, 0.9]]),
    ],
  },
];

const physicsScenes = {
  voutojagat: [["ruler", 28, 48, 1], ["cube", 140, 42, 0.95]],
  vector: [["arrow", 30, 50, 1.1], ["arrow", 70, 78, 0.75]],
  gotibidda: [["axes", 26, 40, 0.9], ["parabola", 120, 46, 0.75]],
  newton: [["cube", 30, 48, 0.95], ["arrow", 130, 40, 0.95]],
  "kaj-shokti": [["spring", 32, 32, 1], ["cube", 145, 52, 0.75]],
  mohakorsho: [["orbit", 46, 38, 1.15]],
  gathonik: [["spring", 28, 34, 0.95], ["drop", 150, 40, 0.9]],
  porjaybritto: [["pendulum", 36, 32, 1.15]],
  torongo: [["sine", 28, 50, 1.2]],
  "adorsho-gas": [["cube", 36, 40, 1.05], ["circle", 150, 48, 0.55]],
  tapogotibidda: [["piston", 46, 32, 1.15]],
  "sthir-torit": [["charge", 46, 42, 1.15]],
  "chol-torit": [["circuit", 36, 42, 1.1], ["battery", 145, 48, 0.7]],
  chumbok: [["magnet", 46, 36, 1.15]],
  abesh: [["magnet", 26, 40, 0.85], ["sine", 130, 55, 0.8]],
  "jyamitik-alok": [["lens", 40, 38, 1.15]],
  "voutik-alok": [["slit", 36, 40, 1.1]],
  adhunik: [["atom", 30, 40, 0.85], ["arrow", 140, 48, 0.8]],
  poromanu: [["atom", 46, 38, 1.1]],
  semiconductor: [["diode", 40, 46, 1.2]],
  jyotirbigyan: [["star", 28, 36, 0.85], ["scope", 130, 46, 0.9]],
};

icons.moon = `<circle cx="40" cy="40" r="18"/><path d="M48 28a16 16 0 1 0 0 28 12 12 0 0 1 0-28z"/>`;
icons.flower = `<circle cx="40" cy="42" r="6"/><circle cx="40" cy="24" r="8"/><circle cx="40" cy="60" r="8"/><circle cx="22" cy="42" r="8"/><circle cx="58" cy="42" r="8"/><path d="M40 68v10"/>`;
icons.bird = `<path d="M14 44c12-4 20-16 28-16 6 8 16 10 26 4-8 2-12 8-12 14-10 2-22 0-30-6-4 6-8 8-12 4z"/>`;

export { icons, svg };

const isDirectRun = process.argv[1]?.endsWith("build-chapter-maps.mjs");
if (isDirectRun) {
const seen = new Set(["prothom", "ditiyo", "voutojagat", "vector", "gotibidda", "newton", "kaj-shokti", "mohakorsho", "gathonik", "porjaybritto", "torongo", "adorsho-gas", "tapogotibidda", "sthir-torit", "chol-torit", "chumbok", "abesh", "jyamitik-alok", "voutik-alok", "adhunik", "poromanu", "semiconductor", "jyotirbigyan"]);
mkdirSync(doodleDir, { recursive: true });

for (const [slug, scene] of Object.entries(physicsScenes)) {
  writeFileSync(join(doodleDir, `${slug}.svg`), svg(scene));
}

const sqlChapters = [];
const sqlPapers = [];

for (const paper of papers) {
  if (seen.has(paper.slug)) throw new Error(`slug collision ${paper.slug}`);
  seen.add(paper.slug);
  sqlPapers.push(
    `('${paper.slug}', '${paper.subject}', '${paper.title.replaceAll("'", "''")}', '${paper.subtitle.replaceAll("'", "''")}', ${paper.sort})`,
  );
  paper.chapters.forEach((chapter, index) => {
    if (seen.has(chapter.slug)) throw new Error(`slug collision ${chapter.slug}`);
    seen.add(chapter.slug);
    writeFileSync(join(doodleDir, `${chapter.slug}.svg`), svg(chapter.scene));
    sqlChapters.push(
      `('${paper.slug}', '${chapter.slug}', ${index + 1}, '${chapter.title.replaceAll("'", "''")}', '${chapter.summary.replaceAll("'", "''")}')`,
    );
  });
}

const sql = `-- HSC chapter maps for Bangla, English, Higher Mathematics, Chemistry, and Biology.
-- Physics titles stay as they are. This migration only sets their doodle paths.
-- Summaries are original one-line notes, not textbook, poem, or guidebook text.
--
-- Bangla first paper titles: NCTB syllabus for the 2026-27 session (12 prose, 12 poems,
-- Lalshalu, Siraj-ud-daula), published 28 September 2026 and reported by Prothom Alo,
-- https://www.prothomalo.com/education/rgc6y1k8ax
-- Bangla second paper: HSC 2026 question order (grammar, then composition), from the
-- all-board 2026 paper: pronunciation, spelling, word class, word formation, sentence,
-- correction, terminology and translation, diary and report, letter and application,
-- summary and amplification, dialogue and short story, essay.
-- English first paper: unit titles from the NCTB English For Today book for classes 11-12
-- (2025-2026 edition table of contents). A 28 September 2026 NCTB notice for the 2028
-- exam reorders these same unit names; this list follows the printed book.
-- English second paper: HSC 2026 question order, grammar items 1-12 then letter,
-- report, paragraph, and composition.
-- Higher Mathematics, Chemistry, Biology: NCTB textbook chapter titles for the HSC
-- science books used with the physics chapters already stored here.
-- Higher math: 10 chapters each paper. Chemistry: 5 each. Botany 12, zoology 12.

alter table public.chapters add column if not exists image_path text;

insert into public.papers (slug, title_bn, subtitle_bn, sort_order, subject_id)
select v.slug, v.title_bn, v.subtitle_bn, v.sort_order, s.id
from (values
  ${sqlPapers.join(",\n  ")}
) as v(slug, subject_slug, title_bn, subtitle_bn, sort_order)
join public.subjects s on s.track = 'hsc' and s.slug = v.subject_slug
on conflict (slug) do update
set title_bn = excluded.title_bn,
    subtitle_bn = excluded.subtitle_bn,
    sort_order = excluded.sort_order,
    subject_id = excluded.subject_id;

insert into public.chapters (paper_id, slug, number, title_bn, summary_bn, sort_order, image_path)
select p.id, c.slug, c.number, c.title_bn, c.summary_bn, c.number, '/doodles/' || c.slug || '.svg'
from public.papers p
join (values
  ${sqlChapters.join(",\n  ")}
) as c(paper_slug, slug, number, title_bn, summary_bn)
  on p.slug = c.paper_slug
on conflict (paper_id, slug) do update
set number = excluded.number,
    title_bn = excluded.title_bn,
    summary_bn = excluded.summary_bn,
    sort_order = excluded.sort_order,
    image_path = excluded.image_path;

update public.chapters as c
set image_path = '/doodles/' || c.slug || '.svg'
from public.papers as p
where c.paper_id = p.id
  and p.slug in ('prothom', 'ditiyo')
  and c.image_path is distinct from '/doodles/' || c.slug || '.svg';

update public.subjects as s
set ready = true
where s.track = 'hsc'
  and s.slug in ('bangla', 'english', 'math', 'chemistry', 'biology')
  and (
    select count(*) from public.papers p where p.subject_id = s.id
  ) >= 2
  and (
    select count(*)
    from public.chapters c
    join public.papers p on p.id = c.paper_id
    where p.subject_id = s.id
  ) > 0;
`;

const out = process.argv[2];
if (!out) throw new Error("pass the migration sql path");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, sql);
const counts = {};
for (const paper of papers) {
  counts[paper.slug] = paper.chapters.length;
}
console.log(JSON.stringify({ doodles: seen.size - 2, counts }, null, 2));
}
