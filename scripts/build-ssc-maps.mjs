import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { svg } from "./build-chapter-maps.mjs";

const root = new URL("..", import.meta.url).pathname;
const doodleDir = join(root, "public", "doodles");

function scene(title, index) {
  const rules = [
    [/বৃষ্টি|জল|নদ|কপোতাক্ষ|সাগর|তরঙ্গ|শব্দ/, ["wave", "boat"]],
    [/ফুল|বোশেখ|নিম|গাছ|পাতা|প্রাণ|জীব|কৃষি|বন/, ["leaf", "flower"]],
    [/স্বাধীন|যুদ্ধ|মিছিল|একাত্তর|একুশ|ভাষা|বঙ্গ/, ["flame", "shield"]],
    [/বই|লাইব্রেরি|সাহিত্য|শব্দ|পড়/, ["book", "quill"]],
    [/দেশ|গ্রাম|ঘর|মাঠ|আর্কেডিয়া/, ["house", "pin"]],
    [/চাঁদ|সূর্য|রাত|আকাশ|তারা/, ["sun", "star"]],
    [/মানুষ|বন্ধু|মা|মমতা|বিবাহ/, ["people", "heart"]],
    [/গান|কবিতা|সঙ্গীত|ঝরনা/, ["note", "quill"]],
    [/চিঠি|আবেদন|ইমেইল|letter|mail/i, ["envelope", "quill"]],
    [/ঘড়ি|সময়|ধারা/, ["clock", "lines"]],
    [/সংখ্যা|সেট|বীজ|সমীকরণ|সূচক|লগ|অনুপাত|ধারা|পরিসংখ্যান|সম্ভাবনা/, ["axes", "graphbar"]],
    [/রেখা|কোণ|ত্রিভুজ|বৃত্ত|জ্যামিতি|অঙ্কন|স্থানাঙ্ক|ভেক্টর|ঘন/, ["circle", "ruler"]],
    [/বল|গতি|চাপ|তাপ|শক্তি|কাজ/, ["spring", "cube"]],
    [/আলো|প্রতিফলন|প্রতিসরণ|লেন্স/, ["prism", "lens"]],
    [/বিদ্যুৎ|চৌম্বক|তেজ|ইলেকট্র/, ["circuit", "magnet"]],
    [/পরমাণু|অণু|মোল|বন্ধন|পর্যায়|অম্ল|ক্ষার|এসিড/, ["atom", "molecule"]],
    [/কোষ|টিস্যু|বিভাজন|প্রজনন|বংশ|জিন|প্রযুক্তি/, ["cell", "dna"]],
    [/খাদ্য|পুষ্টি|পরিপাক|পরিবহণ|রক্ত|গ্যাস|রেচন|চলন/, ["apple", "lungs"]],
    [/পরিবেশ|Climate|Energy|Heritage/i, ["tree", "sun"]],
  ];
  for (const [pattern, pair] of rules) {
    if (pattern.test(title)) return [[pair[0], 32, 42, 1], [pair[1], 148, 44, 0.9]];
  }
  const fallback = [
    ["book", "leaf"],
    ["scroll", "star"],
    ["people", "house"],
    ["cloud", "bird"],
    ["mountain", "sun"],
  ];
  const pair = fallback[index % fallback.length];
  return [[pair[0], 32, 42, 1], [pair[1], 148, 44, 0.9]];
}

function chapters(rows) {
  return rows.map(([slug, title, summary], index) => ({
    slug,
    title,
    summary,
    scene: scene(title, index),
  }));
}

const papers = [
  {
    slug: "ssc-bangla-prothom",
    subject: "ssc-bangla",
    title: "প্রথম পত্র",
    subtitle: "নবম–দশম সাহিত্য: গদ্য, কবিতা, উপন্যাস ও নাটক, বইয়ের ক্রমে।",
    sort: 13,
    chapters: chapters([
      ["ssc-bn-protyupokar", "প্রত্যুপকার", "উপকার ফিরিয়ে দেওয়ার প্রশ্ন নিয়ে এই গদ্যপাঠ।"],
      ["ssc-bn-fuler-bibaho", "ফুলের বিবাহ", "ফুলের সাজানো বিয়ে নিয়ে একটি রূপকথার গদ্যপাঠ।"],
      ["ssc-bn-subha", "সুভা", "কথা বলতে না পারা মেয়েটির জীবন নিয়ে গল্পপাঠ।"],
      ["ssc-bn-library", "লাইব্রেরি", "বইয়ের ঘর ও পড়ার অভ্যাস নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-boi-pora", "বই পড়া", "পড়ার আনন্দ ও লাভ নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-abhagir-swarga", "অভাগীর স্বর্গ", "অভাবের ঘরে এক টুকরো আশা নিয়ে গল্পপাঠ।"],
      ["ssc-bn-nirih-bangali", "নিরীহ বাঙালি", "সাদাসিধে মানুষের স্বভাব নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-pollisahityo", "পল্লিসাহিত্য", "গ্রামের গান ও গল্পের ঐতিহ্য নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-uddom", "উদ্যম ও পরিশ্রম", "চেষ্টা ও খাটুনির দাম নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-shilpo", "জীবনে শিল্পের স্থান", "দৈনন্দিন জীবনে শিল্প কেন লাগে, এই প্রশ্ন নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-aam-atir-bhepu", "আম-আঁটির ভেঁপু", "শৈশবের খেলা ও স্মৃতি নিয়ে গল্পপাঠ।"],
      ["ssc-bn-manush-muhammad", "মানুষ মুহম্মদ (স.)", "নবীর মানবিক দিক নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-upekkhito", "উপেক্ষিত শক্তির উদ্বোধন", "অলক্ষিত শক্তিকে জাগানোর কথা নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-neem", "নিমগাছ", "একটি গাছকে ঘিরে গ্রামজীবনের গদ্যপাঠ।"],
      ["ssc-bn-shikkha", "শিক্ষা ও মনুষ্যত্ব", "পড়াশোনা মানুষকে কী করে গড়ে, এই প্রশ্ন নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-probash", "প্রবাস বন্ধু", "দূরে থেকেও টিকে থাকা বন্ধুত্ব নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-momotadi", "মমতাদি", "স্নেহ ও পারিবারিক সম্পর্ক নিয়ে গল্পপাঠ।"],
      ["ssc-bn-bonmanush", "বনমানুষ", "জঙ্গল ও মানুষের সীমানা নিয়ে গল্পপাঠ।"],
      ["ssc-bn-ekattor", "একাত্তরের দিনগুলি", "মুক্তিযুদ্ধের দিনগুলোর স্মৃতি নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-swadhinota-amar", "স্বাধীনতা আমার স্বাধীনতা", "স্বাধীনতার নিজস্ব অর্থ নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-ekusher-golpo", "একুশের গল্প", "ভাষা আন্দোলনের স্মৃতি নিয়ে গল্পপাঠ।"],
      ["ssc-bn-songskriti", "আমাদের সংস্কৃতি", "নিজের সংস্কৃতি চেনার গদ্যপাঠ।"],
      ["ssc-bn-sahityer-rup", "সাহিত্যের রূপ ও রীতি", "সাহিত্য কোন কোন রূপে লেখা হয়, এই পরিচয়ের গদ্যপাঠ।"],
      ["ssc-bn-bangla-shobdo", "বাঙলা শব্দ", "বাংলা শব্দ কীভাবে গড়ে ওঠে, এই ভাষাপাঠ।"],
      ["ssc-bn-gourob", "আমাদের নতুন গৌরবগাথা", "নতুন সময়ের গৌরবের কথা নিয়ে গদ্যপাঠ।"],
      ["ssc-bn-bandona", "বন্দনা", "প্রার্থনার সুরে লেখা কবিতাপাঠ।"],
      ["ssc-bn-hamd", "হাম্‌দ্", "স্তুতির সুরে লেখা কবিতাপাঠ।"],
      ["ssc-bn-bongobani", "বঙ্গবাণী", "ভাষা ও মাতৃভূমি নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-kapotakkho", "কপোতাক্ষ নদ", "নদীর টান নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-jibon-songit", "জীবন-সঙ্গীত", "জীবনের গতি নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-pran", "প্রাণ", "জীবনের স্পন্দন নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-juta", "জুতা-আবিষ্কার", "হাস্যরসের কবিতাপাঠ।"],
      ["ssc-bn-ondhobodhu", "অন্ধবধূ", "দৃষ্টি ও ভালোবাসা নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-jhorna", "ঝরনার গান", "ঝরনার সুর নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-chayabaji", "ছায়াবাজি", "ছায়ার খেলা নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-jibon-binimoy", "জীবন বিনিময়", "দেওয়া-নেওয়ার কবিতাপাঠ।"],
      ["ssc-bn-manush", "মানুষ", "মানুষের মর্যাদা নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-umar", "উমর ফারুক", "ন্যায়ের চরিত্র নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-sei-din", "সেইদিন এই মাঠ", "মাঠের স্মৃতি নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-jab-ami", "যাব আমি তোমার দেশে", "দেশের টান নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-ekti-kafi", "একটি কাফি", "ছোট ছন্দের কবিতাপাঠ।"],
      ["ssc-bn-amar-desh", "আমার দেশ", "দেশচেনার কবিতাপাঠ।"],
      ["ssc-bn-agontuk", "আমি কোনো আগন্তুক নই", "নিজের জায়গা দাবির কবিতাপাঠ।"],
      ["ssc-bn-brishti", "বৃষ্টি", "বৃষ্টির মেজাজ নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-me-din", "মে-দিনের কবিতা", "বসন্তের দিন নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-asha", "আশা", "আশার সুর নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-poster", "পোস্টার", "দেয়ালে লেখা ডাক নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-runner", "রানার", "দৌড় ও জেদ নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-tomake-paoar", "তোমাকে পাওয়ার জন্যে, হে স্বাধীনতা", "স্বাধীনতার আকুলতা নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-obak-surjo", "অবাক সূর্যোদয়", "ভোরের বিস্ময় নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-boishakh", "বোশেখ", "গ্রীষ্মের মাস নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-chunia", "চুনিয়া আমার আর্কেডিয়া", "গ্রামের স্বপ্নভূমি নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-michhil", "মিছিল", "মিছিলের ছন্দ নিয়ে কবিতাপাঠ।"],
      ["ssc-bn-1971", "১৯৭১", "একাত্তরের পটভূমিতে সাজানো উপন্যাসপাঠ।"],
      ["ssc-bn-bohipir", "বহিপীর", "মঞ্চে পড়ার জন্য রাখা নাটকপাঠ।"],
    ]),
  },
  {
    slug: "ssc-bangla-ditiyo",
    subject: "ssc-bangla",
    title: "দ্বিতীয় পত্র",
    subtitle: "ব্যাকরণ আগে, তারপর নির্মিতি, প্রশ্নপত্রের ক্রমে।",
    sort: 14,
    chapters: chapters([
      ["ssc-bn2-dhvani", "ধ্বনি, বর্ণ ও উচ্চারণ", "শব্দ মুখে কীভাবে ওঠে, এই ব্যাকরণপাঠ।"],
      ["ssc-bn2-banan", "বানান", "শুদ্ধ বানানের নিয়ম চেনার ব্যাকরণপাঠ।"],
      ["ssc-bn2-gothon", "উপসর্গ, প্রত্যয় ও সমাস", "শব্দ কীভাবে জোড়া লাগে, এই ব্যাকরণপাঠ।"],
      ["ssc-bn2-shreni", "শব্দশ্রেণি", "শব্দকে দলে ভাগ করার ব্যাকরণপাঠ।"],
      ["ssc-bn2-bakko", "বাক্য", "বাক্য কীভাবে দাঁড়ায়, এই ব্যাকরণপাঠ।"],
      ["ssc-bn2-bagdhara", "বাগধারা, প্রতিশব্দ ও বিপরীত শব্দ", "বাঁধা কথা ও কাছাকাছি অর্থের শব্দ চেনার পাঠ।"],
      ["ssc-bn2-bhab", "ভাবসম্প্রসারণ", "একটি ভাবকে নিজের ভাষায় খুলে লেখার নির্মিতি।"],
      ["ssc-bn2-sarangsho", "সারাংশ", "দীর্ঘ লেখা সংক্ষেপে বলার নির্মিতি।"],
      ["ssc-bn2-chithi", "চিঠি", "চিঠির খাত ও ভাষা সাজানোর নির্মিতি।"],
      ["ssc-bn2-abedon", "আবেদনপত্র", "আবেদনের কাঠামো লেখার নির্মিতি।"],
      ["ssc-bn2-onuchchhed", "অনুচ্ছেদ", "একটি বিষয়ে গুছিয়ে অনুচ্ছেদ লেখার নির্মিতি।"],
      ["ssc-bn2-rochona", "রচনা", "বিষয় ধরে দীর্ঘ রচনা সাজানোর নির্মিতি।"],
      ["ssc-bn2-protibedon", "প্রতিবেদন", "ঘটনা বা কাজের খবর গুছিয়ে লেখার নির্মিতি।"],
    ]),
  },
  {
    slug: "ssc-english-prothom",
    subject: "ssc-english",
    title: "First Paper",
    subtitle: "English For Today: all sixteen units, in book order.",
    sort: 15,
    chapters: chapters([
      ["ssc-en-sense-of-self", "Sense of Self", "Reading about who we are and how we see ourselves."],
      ["ssc-en-climate", "Climate Change", "Reading about a warming climate and what people can change."],
      ["ssc-en-pastimes", "Pastimes", "Reading about how people spend free hours."],
      ["ssc-en-events", "Events and Festivals", "Reading about gatherings and days a community keeps."],
      ["ssc-en-problems", "Problems Around Us", "Reading about troubles close to home and how people face them."],
      ["ssc-en-neighbours", "Our Neighbours", "Reading about the countries and people next door."],
      ["ssc-en-stand-out", "People Who Stand Out", "Reading about lives that left a clear mark."],
      ["ssc-en-heritage", "World Heritage", "Reading about places the world has agreed to keep."],
      ["ssc-en-jobs", "Unconventional Jobs", "Reading about work that does not follow the usual path."],
      ["ssc-en-dreams", "Dreams", "Reading about hopes, night dreams, and plans."],
      ["ssc-en-literature", "Reading from English Literature", "A set of short literary pieces kept for close reading."],
      ["ssc-en-roots", "Roots", "Reading about where people, words, and customs come from."],
      ["ssc-en-loneliness", "Loneliness", "Reading about being alone and finding company."],
      ["ssc-en-energy", "Renewable Energy", "Reading about power that can be renewed."],
      ["ssc-en-media", "Media and Modes of E-communication", "Reading about news, screens, and messages sent online."],
      ["ssc-en-graffiti", "Graffiti", "Reading about writing and pictures left on a wall."],
    ]),
  },
  {
    slug: "ssc-english-ditiyo",
    subject: "ssc-english",
    title: "Second Paper",
    subtitle: "Grammar first, then composition, in the order of the question paper.",
    sort: 16,
    chapters: chapters([
      ["ssc-en2-articles", "Articles and determiners", "Choosing a, an, the, and the words that limit a noun."],
      ["ssc-en2-verbs", "Right form of verbs", "Putting the verb in the form the sentence needs."],
      ["ssc-en2-changing", "Changing sentences", "Rewriting a sentence as affirmative, negative, simple, complex, or compound."],
      ["ssc-en2-tags", "Tag questions", "Adding the short question that checks a statement."],
      ["ssc-en2-affixes", "Suffixes and prefixes", "Building a word by adding a piece at either end."],
      ["ssc-en2-prepositions", "Prepositions", "Choosing the small word that ties a noun to the rest."],
      ["ssc-en2-connectors", "Connectors", "Joining ideas with the linking word that fits."],
      ["ssc-en2-punctuation", "Punctuation and capitalization", "Marking sentences and starting names with a capital."],
      ["ssc-en2-paragraph", "Paragraph", "Writing one clear paragraph on a given topic."],
      ["ssc-en2-email", "E-mail, letter, and application", "Writing a message, a letter, or an application in the right shape."],
      ["ssc-en2-composition", "Composition", "Writing a short composition that stays on the topic."],
    ]),
  },
  {
    slug: "ssc-math-general",
    subject: "ssc-math",
    title: "গণিত",
    subtitle: "নবম–দশম গণিত বইয়ের সতেরোটি অধ্যায়।",
    sort: 17,
    chapters: chapters([
      ["ssc-m-real", "বাস্তব সংখ্যা", "সংখ্যারেখায় বাস্তব সংখ্যা বসানোর পাঠ।"],
      ["ssc-m-set", "সেট ও ফাংশন", "দল বেঁধে সংখ্যা ও ফাংশন চেনার পাঠ।"],
      ["ssc-m-algebra", "বীজগাণিতিক রাশি", "বর্ণ ও সংখ্যা মিলিয়ে রাশি গঠনের পাঠ।"],
      ["ssc-m-log", "সূচক ও লগারিদম", "ঘাত ও তার উল্টো হিসাবের পাঠ।"],
      ["ssc-m-linear", "এক চলকবিশিষ্ট সমীকরণ", "একটি অজানা নিয়ে সমীকরণ সমাধানের পাঠ।"],
      ["ssc-m-triangle", "রেখা, কোণ ও ত্রিভুজ", "রেখা, কোণ ও ত্রিভুজের ধর্ম চেনার পাঠ।"],
      ["ssc-m-construction", "ব্যবহারিক জ্যামিতি", "কম্পাস ও রুলার দিয়ে অঙ্কন করার পাঠ।"],
      ["ssc-m-circle", "বৃত্ত", "বৃত্তের চাপ, জ্যা ও কোণ নিয়ে পাঠ।"],
      ["ssc-m-trig", "ত্রিকোণমিতিক অনুপাত", "সমকোণী ত্রিভুজে অনুপাত চেনার পাঠ।"],
      ["ssc-m-height", "দূরত্ব ও উচ্চতা", "কোণ দিয়ে দূরত্ব ও উচ্চতা মাপার পাঠ।"],
      ["ssc-m-ratio", "বীজগাণিতিক অনুপাত ও সমানুপাত", "অনুপাত ও সমানুপাতের বীজগাণিতিক পাঠ।"],
      ["ssc-m-two-var", "দুই চলকবিশিষ্ট সরল সহসমীকরণ", "দুটি অজানা মিলিয়ে সমাধানের পাঠ।"],
      ["ssc-m-series", "সসীম ধারা", "শেষ আছে এমন ধারার যোগফলের পাঠ।"],
      ["ssc-m-similarity", "অনুপাত, সদৃশতা ও প্রতিসমতা", "আকৃতি মেলানো ও প্রতিসাম্যের পাঠ।"],
      ["ssc-m-area", "ক্ষেত্রফল সম্পর্কিত উপপাদ্য ও সম্পাদ্য", "ক্ষেত্রফলের উপপাদ্য ও অঙ্কনের পাঠ।"],
      ["ssc-m-mensuration", "পরিমিতি", "ক্ষেত্র ও ঘনের মাপ নেওয়ার পাঠ।"],
      ["ssc-m-stats", "পরিসংখ্যান", "উপাত্ত সাজিয়ে গড় ও ছবি বানানোর পাঠ।"],
    ]),
  },
  {
    slug: "ssc-higher-math",
    subject: "ssc-math",
    title: "উচ্চতর গণিত",
    subtitle: "নবম–দশম উচ্চতর গণিত বইয়ের চৌদ্দটি অধ্যায়।",
    sort: 18,
    chapters: chapters([
      ["ssc-hm-set", "সেট ও ফাংশন", "সেটের কাজ ও ফাংশনের নিয়ম চেনার পাঠ।"],
      ["ssc-hm-algebra", "বীজগাণিতিক রাশি", "রাশি সরল ও উৎপাদকে ভাঙার পাঠ।"],
      ["ssc-hm-geometry", "জ্যামিতি", "জ্যামিতিক ধারণা ও প্রমাণের পাঠ।"],
      ["ssc-hm-drawing", "জ্যামিতিক অঙ্কন", "নির্দিষ্ট মাপে চিত্র আঁকার পাঠ।"],
      ["ssc-hm-equation", "সমীকরণ", "নানা রকম সমীকরণ সমাধানের পাঠ।"],
      ["ssc-hm-inequality", "অসমতা", "বড়-ছোট সম্পর্ক ও অসমতার পাঠ।"],
      ["ssc-hm-series", "অসীম ধারা", "শেষ নেই এমন ধারার পাঠ।"],
      ["ssc-hm-trig", "ত্রিকোণমিতি", "কোণ ও ত্রিকোণমিতিক অনুপাতের পাঠ।"],
      ["ssc-hm-exp", "সূচকীয় ও লগারিদমীয় ফাংশন", "ঘাত ও লগারিদমের ফাংশন চেনার পাঠ।"],
      ["ssc-hm-binomial", "দ্বিপদী বিস্তৃতি", "দুই পদের ঘাত খুলে লেখার পাঠ।"],
      ["ssc-hm-coordinate", "স্থানাঙ্ক জ্যামিতি", "সমতলে বিন্দু ও রেখার পাঠ।"],
      ["ssc-hm-vector", "সমতলীয় ভেক্টর", "সমতলে ভেক্টরের যোগ ও গুণনের পাঠ।"],
      ["ssc-hm-solid", "ঘন জ্যামিতি", "স্থানে তল, রেখা ও ঘনবস্তুর পাঠ।"],
      ["ssc-hm-probability", "সম্ভাবনা", "ঘটনা ঘটার সম্ভাবনা মাপার পাঠ।"],
    ]),
  },
  {
    slug: "ssc-physics",
    subject: "ssc-physics",
    title: "পদার্থবিজ্ঞান",
    subtitle: "নবম–দশম পদার্থবিজ্ঞান বইয়ের তেরোটি অধ্যায়।",
    sort: 19,
    chapters: chapters([
      ["ssc-ph-measure", "ভৌত রাশি এবং তাদের পরিমাপ", "রাশি মাপা, একক ও ত্রুটি চেনার পাঠ।"],
      ["ssc-ph-motion", "গতি", "সরল গতি ও তার রাশি নিয়ে পাঠ।"],
      ["ssc-ph-force", "বল", "বল, ভর ও গতির পরিবর্তন নিয়ে পাঠ।"],
      ["ssc-ph-energy", "কাজ, ক্ষমতা ও শক্তি", "কাজ, ক্ষমতা ও শক্তির রূপ নিয়ে পাঠ।"],
      ["ssc-ph-pressure", "পদার্থের অবস্থা ও চাপ", "কঠিন, তরল, গ্যাস ও চাপ নিয়ে পাঠ।"],
      ["ssc-ph-heat", "বস্তুর ওপর তাপের প্রভাব", "তাপে প্রসারণ ও অবস্থার বদল নিয়ে পাঠ।"],
      ["ssc-ph-wave", "তরঙ্গ ও শব্দ", "তরঙ্গ ও শব্দের চলাচল নিয়ে পাঠ।"],
      ["ssc-ph-reflect", "আলোর প্রতিফলন", "আলো ফিরে আসা ও দর্পণ নিয়ে পাঠ।"],
      ["ssc-ph-refract", "আলোর প্রতিসরণ", "আলো বেঁকে যাওয়া ও লেন্স নিয়ে পাঠ।"],
      ["ssc-ph-static", "স্থির বিদ্যুৎ", "স্থির চার্জ ও তার বল নিয়ে পাঠ।"],
      ["ssc-ph-current", "চল বিদ্যুৎ", "বদ্ধ বর্তনীতে তড়িৎপ্রবাহ নিয়ে পাঠ।"],
      ["ssc-ph-magnet", "বিদ্যুতের চৌম্বক ক্রিয়া", "তড়িৎপ্রবাহের চৌম্বক ফল নিয়ে পাঠ।"],
      ["ssc-ph-nuclear", "তেজস্ক্রিয়তা ও ইলেকট্রনিক্স", "তেজস্ক্রিয়তা ও সরল ইলেকট্রনিক যন্ত্র নিয়ে পাঠ।"],
    ]),
  },
  {
    slug: "ssc-chemistry",
    subject: "ssc-chemistry",
    title: "রসায়ন",
    subtitle: "নবম–দশম রসায়ন বইয়ের বারোটি অধ্যায়।",
    sort: 20,
    chapters: chapters([
      ["ssc-ch-idea", "রসায়নের ধারণা", "রসায়ন কী নিয়ে কাজ করে, এই পরিচয়ের পাঠ।"],
      ["ssc-ch-state", "পদার্থের অবস্থা", "কঠিন, তরল ও গ্যাসের পাঠ।"],
      ["ssc-ch-structure", "পদার্থের গঠন", "পরমাণু ও অণুর গঠন চেনার পাঠ।"],
      ["ssc-ch-periodic", "পর্যায় সারণি", "মৌল সাজানোর ছক চেনার পাঠ।"],
      ["ssc-ch-bond", "রাসায়নিক বন্ধন", "পরমাণু কীভাবে জোড়া লাগে, এই পাঠ।"],
      ["ssc-ch-mole", "মোলের ধারণা ও রাসায়নিক গণনা", "মোল দিয়ে পরিমাণ গণনার পাঠ।"],
      ["ssc-ch-reaction", "রাসায়নিক বিক্রিয়া", "বিক্রিয়ার ধরন ও সমীকরণের পাঠ।"],
      ["ssc-ch-energy", "রসায়ন ও শক্তি", "বিক্রিয়ায় তাপ ও শক্তির পাঠ।"],
      ["ssc-ch-acid", "এসিড-ক্ষারক সমতা", "এসিড, ক্ষারক ও তাদের সমতার পাঠ।"],
      ["ssc-ch-metal", "খনিজ সম্পদ: ধাতু-অধাতু", "ধাতু ও অধাতু আহরণের পাঠ।"],
      ["ssc-ch-fossil", "খনিজ সম্পদ: জীবাশ্ম", "জীবাশ্ম জ্বালানির পাঠ।"],
      ["ssc-ch-life", "আমাদের জীবনে রসায়ন", "ঘর ও শিল্পে রসায়নের ব্যবহারের পাঠ।"],
    ]),
  },
  {
    slug: "ssc-biology",
    subject: "ssc-biology",
    title: "জীববিজ্ঞান",
    subtitle: "নবম–দশম জীববিজ্ঞান বইয়ের চৌদ্দটি অধ্যায়।",
    sort: 21,
    chapters: chapters([
      ["ssc-bio-life", "জীবন পাঠ", "জীব কাকে বলে, এই শুরুর পাঠ।"],
      ["ssc-bio-cell", "জীবকোষ ও টিস্যু", "কোষ ও টিস্যুর গঠন চেনার পাঠ।"],
      ["ssc-bio-division", "কোষ বিভাজন", "কোষ ভাগ হওয়ার পাঠ।"],
      ["ssc-bio-energy", "জীবনীশক্তি", "জীব কীভাবে শক্তি জোগায়, এই পাঠ।"],
      ["ssc-bio-food", "খাদ্য, পুষ্টি এবং পরিপাক", "খাদ্য ভাঙা ও পুষ্টির পাঠ।"],
      ["ssc-bio-transport", "জীবে পরিবহণ", "উদ্ভিদ ও প্রাণীর পরিবহণের পাঠ।"],
      ["ssc-bio-gas", "গ্যাসীয় বিনিময়", "শ্বাস ও গ্যাস বিনিময়ের পাঠ।"],
      ["ssc-bio-excretion", "রেচন প্রক্রিয়া", "বর্জ্য বের করার পাঠ।"],
      ["ssc-bio-move", "দৃঢ়তা প্রদান ও চলন", "হাড়, পেশি ও চলনের পাঠ।"],
      ["ssc-bio-coord", "সমন্বয়", "স্নায়ু ও হরমোন দিয়ে সমন্বয়ের পাঠ।"],
      ["ssc-bio-repro", "জীবের প্রজনন", "জীব বংশ বাড়ানোর পাঠ।"],
      ["ssc-bio-heredity", "জীবের বংশগতি ও জৈব অভিব্যক্তি", "বংশগতি ও বিবর্তনের পাঠ।"],
      ["ssc-bio-env", "জীবের পরিবেশ", "জীব ও তার চারপাশের পাঠ।"],
      ["ssc-bio-tech", "জীবপ্রযুক্তি", "জীবকে কাজে লাগানো প্রযুক্তির পাঠ।"],
    ]),
  },
];

const expected = {
  "ssc-bangla-prothom": 55,
  "ssc-bangla-ditiyo": 13,
  "ssc-english-prothom": 16,
  "ssc-english-ditiyo": 11,
  "ssc-math-general": 17,
  "ssc-higher-math": 14,
  "ssc-physics": 13,
  "ssc-chemistry": 12,
  "ssc-biology": 14,
};

const seen = new Set();
const sqlPapers = [];
const sqlChapters = [];
mkdirSync(doodleDir, { recursive: true });

for (const paper of papers) {
  if (paper.chapters.length !== expected[paper.slug]) {
    throw new Error(`${paper.slug} has ${paper.chapters.length}, expected ${expected[paper.slug]}`);
  }
  if (seen.has(paper.slug)) throw new Error(`slug collision ${paper.slug}`);
  seen.add(paper.slug);
  sqlPapers.push(
    `('${paper.slug}', '${paper.subject}', '${paper.title.replaceAll("'", "''")}', '${paper.subtitle.replaceAll("'", "''")}', ${paper.sort})`,
  );
  paper.chapters.forEach((chapter, index) => {
    if (seen.has(chapter.slug) || !chapter.slug.startsWith("ssc-")) {
      throw new Error(`bad chapter slug ${chapter.slug}`);
    }
    seen.add(chapter.slug);
    writeFileSync(join(doodleDir, `${chapter.slug}.svg`), svg(chapter.scene));
    sqlChapters.push(
      `('${paper.slug}', '${chapter.slug}', ${index + 1}, '${chapter.title.replaceAll("'", "''")}', '${chapter.summary.replaceAll("'", "''")}')`,
    );
  });
}

const subjects = [
  ["ssc-bangla", "বাংলা", "সাহিত্য, ব্যাকরণ ও নির্মিতি।", 1],
  ["ssc-english", "ইংরেজি", "English For Today, then grammar and composition.", 2],
  ["ssc-math", "গণিত", "গণিত ও উচ্চতর গণিত, বইয়ের অধ্যায় ধরে।", 3],
  ["ssc-physics", "পদার্থবিজ্ঞান", "নবম ও দশম শ্রেণির পদার্থবিজ্ঞান।", 4],
  ["ssc-chemistry", "রসায়ন", "নবম ও দশম শ্রেণির রসায়ন।", 5],
  ["ssc-biology", "জীববিজ্ঞান", "নবম ও দশম শ্রেণির জীববিজ্ঞান।", 6],
];

const sql = `-- SSC science shelf: six subjects, their papers, and every class 9-10 chapter.
-- Summaries are original one-line notes. Textbook sentences and printed figures are not copied.
-- Chapter titles follow public textbook contents and syllabus indexes, in book order.
-- The 2026 short exam cut is not used, so a heading stays even if it is off this year's paper.
-- HSC rows are not updated. SSC paper sort_order starts at 13 because papers.sort_order is unique.
-- Single-paper science books are one paper each. Under গণিত the two NCTB books are two papers.
-- ready is set true here. The HSC rule that needs two papers does not apply to these rows.

insert into public.subjects (track, slug, title_bn, summary_bn, sort_order, ready)
values
  ${subjects
    .map(
      ([slug, title, summary, sort]) =>
        `('ssc', '${slug}', '${title.replaceAll("'", "''")}', '${summary.replaceAll("'", "''")}', ${sort}, true)`,
    )
    .join(",\n  ")}
on conflict (track, slug) do update
set title_bn = excluded.title_bn,
    summary_bn = excluded.summary_bn,
    sort_order = excluded.sort_order,
    ready = true;

insert into public.papers (slug, title_bn, subtitle_bn, sort_order, subject_id)
select v.slug, v.title_bn, v.subtitle_bn, v.sort_order, s.id
from (values
  ${sqlPapers.join(",\n  ")}
) as v(slug, subject_slug, title_bn, subtitle_bn, sort_order)
join public.subjects s on s.track = 'ssc' and s.slug = v.subject_slug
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
`;

const out = process.argv[2];
if (!out) throw new Error("pass the migration sql path");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, sql);
const counts = {};
for (const paper of papers) counts[paper.slug] = paper.chapters.length;
console.log(JSON.stringify({ chapters: sqlChapters.length, counts }, null, 2));
