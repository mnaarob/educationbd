-- HSC chapter maps for Bangla, English, Higher Mathematics, Chemistry, and Biology.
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
  ('bangla-prothom', 'bangla', 'প্রথম পত্র', 'সাহিত্যপাঠ ও সহপাঠ: গদ্য, পদ্য, উপন্যাস ও নাটক।', 3),
  ('bangla-ditiyo', 'bangla', 'দ্বিতীয় পত্র', 'ব্যাকরণ, তারপর নির্মিতি — ২০২৬ সালের প্রশ্নপত্রের ক্রমে।', 4),
  ('english-prothom', 'english', 'First Paper', 'English For Today: twelve units, then reading for pleasure.', 5),
  ('english-ditiyo', 'english', 'Second Paper', 'Grammar first, then composition, in the order of the question paper.', 6),
  ('math-prothom', 'math', 'প্রথম পত্র', 'উচ্চতর গণিত — ম্যাট্রিক্স, জ্যামিতি, ত্রিকোণমিতি ও ক্যালকুলাস।', 7),
  ('math-ditiyo', 'math', 'দ্বিতীয় পত্র', 'উচ্চতর গণিত — সংখ্যা, কনিক, বলবিদ্যা ও সম্ভাবনা।', 8),
  ('chemistry-prothom', 'chemistry', 'প্রথম পত্র', 'পরীক্ষাগার, গুণগত রসায়ন, বন্ধন ও রাসায়নিক পরিবর্তন।', 9),
  ('chemistry-ditiyo', 'chemistry', 'দ্বিতীয় পত্র', 'পরিবেশ, জৈব, পরিমাণ, তড়িৎ ও অর্থনৈতিক রসায়ন।', 10),
  ('biology-prothom', 'biology', 'প্রথম পত্র', 'উদ্ভিদবিজ্ঞান — কোষ থেকে পরিবেশ পর্যন্ত।', 11),
  ('biology-ditiyo', 'biology', 'দ্বিতীয় পত্র', 'প্রাণিবিজ্ঞান — শ্রেণিবিন্যাস থেকে আচরণ পর্যন্ত।', 12)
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
  ('bangla-prothom', 'bn-nabya', 1, 'বাঙ্গালার নব্য লেখকদিগের প্রতি নিবেদন', 'নতুন লেখকের দায় ও সাহিত্যের মান নিয়ে এই গদ্যপাঠ সাজানো।'),
  ('bangla-prothom', 'bn-oporichita', 2, 'অপরিচিতা', 'অচেনা পরিচয়ের ভেতর মানুষকে বোঝার একটি গল্পপাঠ।'),
  ('bangla-prothom', 'bn-sahitye-khela', 3, 'সাহিত্যে খেলা', 'সাহিত্যকে হালকা খেলার ছলে দেখার একটি প্রবন্ধপাঠ।'),
  ('bangla-prothom', 'bn-bilasi', 4, 'বিলাসী', 'একটি গ্রামীণ চরিত্রের ভাগ্য ও স্বভাব নিয়ে গল্পপাঠ।'),
  ('bangla-prothom', 'bn-ordhangi', 5, 'অর্ধাঙ্গী', 'নারীর জায়গা ও ঘরের সম্পর্ক নিয়ে একটি গদ্যপাঠ।'),
  ('bangla-prothom', 'bn-jouboner-gan', 6, 'যৌবনের গান', 'যৌবনের উচ্ছ্বাস ও ডাক নিয়ে একটি গদ্যপাঠ।'),
  ('bangla-prothom', 'bn-jibon-o-brikkho', 7, 'জীবন ও বৃক্ষ', 'জীবনকে গাছের বৃদ্ধির সঙ্গে মিলিয়ে দেখার প্রবন্ধপাঠ।'),
  ('bangla-prothom', 'bn-gantobbo-kabul', 8, 'গন্তব্য কাবুল', 'দূরের পথ ও ভ্রমণের অভিজ্ঞতা নিয়ে একটি গদ্যপাঠ।'),
  ('bangla-prothom', 'bn-masi-pisi', 9, 'মাসি-পিসি', 'আত্মীয়তার টানাপোড়েন নিয়ে একটি ছোটগল্পপাঠ।'),
  ('bangla-prothom', 'bn-kopildas', 10, 'কপিলদাস মুর্মুর শেষ কাজ', 'একজন মানুষের শেষ সিদ্ধান্ত নিয়ে গল্পপাঠ।'),
  ('bangla-prothom', 'bn-necklace', 11, 'নেকলেস', 'একটি অলংকারকে ঘিরে ভুল ও মূল্য নিয়ে গল্পপাঠ।'),
  ('bangla-prothom', 'bn-raincoat', 12, 'রেইনকোট', 'বৃষ্টিভেজা শহরের এক সন্ধ্যা নিয়ে গল্পপাঠ।'),
  ('bangla-prothom', 'bn-ritu-bornon', 13, 'ঋতু বর্ণন', 'ঋতুর বদল ও প্রকৃতির রূপ নিয়ে একটি পদ্যপাঠ।'),
  ('bangla-prothom', 'bn-bibhishon', 14, 'বিভীষণের প্রতি মেঘনাদ', 'যুদ্ধের মাঠে আত্মসম্মান ও সম্পর্ক নিয়ে পদ্যপাঠ।'),
  ('bangla-prothom', 'bn-sonar-tori', 15, 'সোনার তরী', 'ফসল, নদী ও পারাপার নিয়ে একটি কবিতাপাঠ।'),
  ('bangla-prothom', 'bn-bidrohi', 16, 'বিদ্রোহী', 'বাঁধ ভাঙার ঘোষণা নিয়ে একটি কবিতাপাঠ।'),
  ('bangla-prothom', 'bn-suchetana', 17, 'সুচেতনা', 'ইতিহাসের স্রোত ও মানুষের জেগে ওঠা নিয়ে কবিতাপাঠ।'),
  ('bangla-prothom', 'bn-protidan', 18, 'প্রতিদান', 'গ্রাম, স্নেহ ও ফেরত দেওয়ার ভাব নিয়ে কবিতাপাঠ।'),
  ('bangla-prothom', 'bn-taharei', 19, 'তাহারেই পড়ে মনে', 'হারিয়ে যাওয়া মুখ মনে পড়ার একটি কবিতাপাঠ।'),
  ('bangla-prothom', 'bn-padma', 20, 'পদ্মা', 'নদীর বিস্তার ও তীরের জীবন নিয়ে কবিতাপাঠ।'),
  ('bangla-prothom', 'bn-atharo-bochor', 21, 'আঠারো বছর বয়স', 'তরুণ বয়সের সাহস ও স্বপ্ন নিয়ে কবিতাপাঠ।'),
  ('bangla-prothom', 'bn-february-1969', 22, 'ফেব্রুয়ারি ১৯৬৯', 'ভাষা আন্দোলনের সময় ও রাজপথ নিয়ে কবিতাপাঠ।'),
  ('bangla-prothom', 'bn-kingbodonti', 23, 'আমি কিংবদন্তির কথা বলছি', 'মুক্তিযুদ্ধের স্মৃতি ও বীরত্ব নিয়ে কবিতাপাঠ।'),
  ('bangla-prothom', 'bn-prottaborton', 24, 'প্রত্যাবর্তনের লজ্জা', 'ফিরে আসার দ্বিধা ও লজ্জা নিয়ে কবিতাপাঠ।'),
  ('bangla-prothom', 'bn-lalshalu', 25, 'লালসালু', 'গ্রামের বিশ্বাস ও ক্ষমতা নিয়ে একটি উপন্যাসপাঠ।'),
  ('bangla-prothom', 'bn-siraj', 26, 'সিরাজ-উদ-দৌলা', 'ইতিহাসের একটি রাজদরবার নিয়ে নাটকপাঠ।'),
  ('bangla-ditiyo', 'bn2-uchcharon', 1, 'বাংলা উচ্চারণ', 'ধ্বনি ও উচ্চারণের নিয়ম চেনার অনুশীলন।'),
  ('bangla-ditiyo', 'bn2-banan', 2, 'বাংলা বানান', 'প্রমিত বানান চেনা ও ভুল বানান শোধরানোর অনুশীলন।'),
  ('bangla-ditiyo', 'bn2-shobdosreni', 3, 'ব্যাকরণিক শব্দশ্রেণি', 'বাক্যের শব্দকে শ্রেণিতে ভাগ করার অনুশীলন।'),
  ('bangla-ditiyo', 'bn2-shobdogothon', 4, 'উপসর্গ, প্রত্যয় ও সমাস', 'শব্দ কীভাবে গড়ে ওঠে তা চেনার অনুশীলন।'),
  ('bangla-ditiyo', 'bn2-bakko', 5, 'বাক্যতত্ত্ব', 'বাক্যের গড়ন ও রূপান্তর চেনার অনুশীলন।'),
  ('bangla-ditiyo', 'bn2-opoproyog', 6, 'অপপ্রয়োগ ও শুদ্ধ প্রয়োগ', 'ভুল প্রয়োগ ধরে শুদ্ধ রূপ লেখার অনুশীলন।'),
  ('bangla-ditiyo', 'bn2-poribhasha', 7, 'পারিভাষিক শব্দ ও অনুবাদ', 'পারিভাষিক শব্দ ও ইংরেজি থেকে বাংলা অনুবাদের অনুশীলন।'),
  ('bangla-ditiyo', 'bn2-dinlipi', 8, 'দিনলিপি, ভাষণ ও প্রতিবেদন', 'দিনলিপি, ভাষণ বা প্রতিবেদন সাজানোর অনুশীলন।'),
  ('bangla-ditiyo', 'bn2-chithi', 9, 'বৈদ্যুতিন চিঠি, পত্র ও আবেদনপত্র', 'চিঠি, ইমেল বা আবেদনপত্র লেখার অনুশীলন।'),
  ('bangla-ditiyo', 'bn2-sarangsho', 10, 'সারাংশ ও ভাবসম্প্রসারণ', 'মূল ভাব সংক্ষেপে ও বিস্তারে লেখার অনুশীলন।'),
  ('bangla-ditiyo', 'bn2-songlap', 11, 'সংলাপ ও ক্ষুদে গল্প', 'কথোপকথন বা ছোট গল্প গড়ে তোলার অনুশীলন।'),
  ('bangla-ditiyo', 'bn2-probandho', 12, 'প্রবন্ধ রচনা', 'একটি বিষয় ধরে প্রবন্ধ সাজানোর অনুশীলন।'),
  ('english-prothom', 'en-education-life', 1, 'Education and Life', 'Reading about school, technology, and taking part in civic life.'),
  ('english-prothom', 'en-art-craft', 2, 'Art and Craft', 'Reading about beauty, folk music, and making things by hand.'),
  ('english-prothom', 'en-myths-literature', 3, 'Myths and Literature', 'Reading myths and legends from Bengal and beyond.'),
  ('english-prothom', 'en-history', 4, 'History', 'Reading speeches and the lives of people who shaped events.'),
  ('english-prothom', 'en-human-rights', 5, 'Human Rights', 'Reading about rights to health, education, and a fair life.'),
  ('english-prothom', 'en-dreams', 6, 'Dreams', 'Reading what a dream is, in life and in literature.'),
  ('english-prothom', 'en-youthful-achievers', 7, 'Youthful Achievers', 'Reading about young people who crossed a hard limit.'),
  ('english-prothom', 'en-relationships', 8, 'Relationships', 'Reading about family, warmth, and care between people.'),
  ('english-prothom', 'en-adolescence', 9, 'Adolescence', 'Reading about growing up, pressure, and saying no to bullying.'),
  ('english-prothom', 'en-lifestyle', 10, 'Lifestyle', 'Reading about manners, food, fitness, and how people spend.'),
  ('english-prothom', 'en-peace-conflict', 11, 'Peace and Conflict', 'Reading about conflict, war, and the wish for peace.'),
  ('english-prothom', 'en-environment', 12, 'Environment and Nature', 'Reading about water, species, and justice for the environment.'),
  ('english-prothom', 'en-pleasure-stories', 13, 'Reading for Pleasure: Short Stories', 'Stories set aside for reading that is not tied to a unit test.'),
  ('english-prothom', 'en-pleasure-poems', 14, 'Reading for Pleasure: Poems', 'Poems set aside for unhurried reading.'),
  ('english-prothom', 'en-pleasure-drama', 15, 'Reading for Pleasure: Drama', 'A play set aside for reading aloud in the mind.'),
  ('english-ditiyo', 'en2-articles', 1, 'Articles', 'Choosing a, an, the, or no article in a passage.'),
  ('english-ditiyo', 'en2-prepositions', 2, 'Prepositions', 'Filling the small words that tie a sentence together.'),
  ('english-ditiyo', 'en2-phrases', 3, 'Phrases', 'Using fixed phrases such as had better or let alone.'),
  ('english-ditiyo', 'en2-completing-sentences', 4, 'Completing sentences', 'Finishing a sentence with the right clause.'),
  ('english-ditiyo', 'en2-verbs', 5, 'Right form of verbs', 'Putting the verb in the form the sentence needs.'),
  ('english-ditiyo', 'en2-transformation', 6, 'Transformation of sentences', 'Rewriting a sentence as the instruction asks.'),
  ('english-ditiyo', 'en2-narration', 7, 'Narration', 'Moving speech between direct and indirect form.'),
  ('english-ditiyo', 'en2-pronouns', 8, 'Pronoun reference', 'Making each pronoun point at the right noun.'),
  ('english-ditiyo', 'en2-modifiers', 9, 'Modifiers', 'Adding the word that narrows a noun or a verb.'),
  ('english-ditiyo', 'en2-connectors', 10, 'Sentence connectors', 'Joining ideas with the linking word that fits.'),
  ('english-ditiyo', 'en2-synonym-antonym', 11, 'Synonyms and antonyms', 'Matching a word with one of similar or opposite sense.'),
  ('english-ditiyo', 'en2-punctuation', 12, 'Punctuation', 'Marking pauses, stops, and speech in a passage.'),
  ('english-ditiyo', 'en2-letter', 13, 'Formal letter and email', 'Writing a formal letter, email, or application.'),
  ('english-ditiyo', 'en2-report', 14, 'Report writing', 'Writing a short news report with a clear lead.'),
  ('english-ditiyo', 'en2-paragraph', 15, 'Paragraph', 'Writing one paragraph that stays on a single idea.'),
  ('english-ditiyo', 'en2-composition', 16, 'Composition', 'Writing a short essay on the topic the paper sets.'),
  ('math-prothom', 'math-matrix', 1, 'ম্যাট্রিক্স ও নির্ণায়ক', 'সারি-কলাম সাজিয়ে নির্ণায়ক বের করার অঙ্ক।'),
  ('math-prothom', 'math-vector', 2, 'ভেক্টর', 'দিক ও মান নিয়ে যোগ-বিয়োগের অঙ্ক।'),
  ('math-prothom', 'math-straight-line', 3, 'সরলরেখা', 'ঢাল, ছেদ ও দুই রেখার সম্পর্কের অঙ্ক।'),
  ('math-prothom', 'math-circle', 4, 'বৃত্ত', 'কেন্দ্র, ব্যাসার্ধ ও স্পর্শকের অঙ্ক।'),
  ('math-prothom', 'math-permutation', 5, 'বিন্যাস ও সমাবেশ', 'সাজানো ও বেছে নেওয়ার গণনার অঙ্ক।'),
  ('math-prothom', 'math-trig-ratio', 6, 'ত্রিকোণমিতিক অনুপাত', 'কোণের অনুপাত ও পরিচিতির অঙ্ক।'),
  ('math-prothom', 'math-compound-angle', 7, 'সংযুক্ত কোণের ত্রিকোণমিতিক অনুপাত', 'দুই কোণ জুড়ে সাইন-কোসাইনের অঙ্ক।'),
  ('math-prothom', 'math-function', 8, 'ফাংশন ও ফাংশনের লেখচিত্র', 'ফাংশনের মান ও লেখ আঁকার অঙ্ক।'),
  ('math-prothom', 'math-differentiation', 9, 'অন্তরীকরণ', 'ঢাল ও পরিবর্তনের হার বের করার অঙ্ক।'),
  ('math-prothom', 'math-integration', 10, 'যোগজীকরণ', 'ক্ষেত্রফল ও বিপরীত অন্তরীকরণের অঙ্ক।'),
  ('math-ditiyo', 'math2-real-numbers', 1, 'বাস্তব সংখ্যা ও অসমতা', 'বাস্তব সংখ্যা ও অসমতার সমাধানের অঙ্ক।'),
  ('math-ditiyo', 'math2-linear-programming', 2, 'যোগাশ্রয়ী প্রোগ্রাম', 'সীমারেখা এঁকে সর্বোচ্চ মান বের করার অঙ্ক।'),
  ('math-ditiyo', 'math2-complex', 3, 'জটিল সংখ্যা', 'আর্গান্ড তলে জটিল সংখ্যার অঙ্ক।'),
  ('math-ditiyo', 'math2-polynomial', 4, 'বহুপদী ও বহুপদী সমীকরণ', 'মূল ও সহগের সম্পর্ক বের করার অঙ্ক।'),
  ('math-ditiyo', 'math2-binomial', 5, 'দ্বিপদী বিস্তৃতি', 'দ্বিপদী রাশির পদ বের করার অঙ্ক।'),
  ('math-ditiyo', 'math2-conics', 6, 'কনিক', 'পরাবৃত্ত, উপবৃত্ত ও অধিবৃত্তের লেখের অঙ্ক।'),
  ('math-ditiyo', 'math2-inverse-trig', 7, 'বিপরীত ত্রিকোণমিতিক ফাংশন ও ত্রিকোণমিতিক সমীকরণ', 'বিপরীত অনুপাত ও সমীকরণের সমাধান।'),
  ('math-ditiyo', 'math2-statics', 8, 'স্থিতিবিদ্যা', 'বল, ভ্রামক ও সাম্যের অঙ্ক।'),
  ('math-ditiyo', 'math2-particle-motion', 9, 'সমতলে বস্তুকণার গতি', 'সমতলে বেগ, ত্বরণ ও প্রাসের অঙ্ক।'),
  ('math-ditiyo', 'math2-probability', 10, 'বিস্তার পরিমাপ ও সম্ভাবনা', 'বিচ্যুতি ও ঘটনার সম্ভাবনার অঙ্ক।'),
  ('chemistry-prothom', 'chem-lab-safety', 1, 'ল্যাবরেটরির নিরাপদ ব্যবহার', 'ল্যাবে সতর্কতা, চিহ্ন ও দুর্ঘটনা এড়ানোর কাজ।'),
  ('chemistry-prothom', 'chem-qualitative', 2, 'গুণগত রসায়ন', 'পরমাণুর গঠন ও লবণ চেনার ধারণা।'),
  ('chemistry-prothom', 'chem-periodic', 3, 'মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন', 'পর্যায় সারণি ও বন্ধনের ধরন চেনা।'),
  ('chemistry-prothom', 'chem-chemical-change', 4, 'রাসায়নিক পরিবর্তন', 'বিক্রিয়ার হার, সাম্য ও অম্ল-ক্ষারকের হিসাব।'),
  ('chemistry-prothom', 'chem-applied', 5, 'কর্মমুখী রসায়ন', 'খাবার, রক্ত ও কলয়েডের মতো প্রয়োগের রসায়ন।'),
  ('chemistry-ditiyo', 'chem2-environment', 1, 'পরিবেশ রসায়ন', 'গ্যাস, বায়ু ও পানির দূষণ নিয়ে হিসাব ও ধারণা।'),
  ('chemistry-ditiyo', 'chem2-organic', 2, 'জৈব রসায়ন', 'হাইড্রোকার্বন ও জৈব যৌগের বিক্রিয়া চেনা।'),
  ('chemistry-ditiyo', 'chem2-quantitative', 3, 'পরিমাণগত রসায়ন', 'মোল, ঘনমাত্রা ও টাইট্রেশনের হিসাব।'),
  ('chemistry-ditiyo', 'chem2-electro', 4, 'তড়িৎ রসায়ন', 'তড়িৎবিশ্লেষণ ও কোষের হিসাব।'),
  ('chemistry-ditiyo', 'chem2-economic', 5, 'অর্থনৈতিক রসায়ন', 'সার, সিমেন্ট ও জ্বালানির শিল্পপ্রক্রিয়া।'),
  ('biology-prothom', 'bio-cell', 1, 'কোষ ও এর গঠন', 'কোষপ্রাচীর, অঙ্গাণু ও বংশগতীয় বস্তু চেনা।'),
  ('biology-prothom', 'bio-division', 2, 'কোষ বিভাজন', 'এক কোষ থেকে দুই কোষ হওয়ার ধাপ।'),
  ('biology-prothom', 'bio-cell-chemistry', 3, 'কোষ রসায়ন', 'কোষের অণু ও তাদের কাজ চেনা।'),
  ('biology-prothom', 'bio-microbes', 4, 'অণুজীব', 'ভাইরাস ও ব্যাকটেরিয়ার মতো ক্ষুদ্র জীব চেনা।'),
  ('biology-prothom', 'bio-algae-fungi', 5, 'শৈবাল ও ছত্রাক', 'শৈবাল ও ছত্রাকের গঠন ও ভূমিকা।'),
  ('biology-prothom', 'bio-bryophyta', 6, 'ব্রায়োফাইটা ও টেরিডোফাইটা', 'মস ও ফার্নজাতীয় উদ্ভিদের পরিচয়।'),
  ('biology-prothom', 'bio-gymnosperm', 7, 'নগ্নবীজী ও আবৃতবীজী উদ্ভিদ', 'বীজের আবরণ অনুসারে উদ্ভিদ চেনা।'),
  ('biology-prothom', 'bio-tissue', 8, 'টিস্যু ও টিস্যুতন্ত্র', 'উদ্ভিদ দেহের কলা ও তাদের বিন্যাস।'),
  ('biology-prothom', 'bio-physiology', 9, 'উদ্ভিদ শারীরতত্ত্ব', 'পানি, খাদ্য তৈরি ও বৃদ্ধির প্রক্রিয়া।'),
  ('biology-prothom', 'bio-reproduction', 10, 'উদ্ভিদ প্রজনন', 'ফুল, বীজ ও বংশবৃদ্ধির ধাপ।'),
  ('biology-prothom', 'bio-biotech', 11, 'জীবপ্রযুক্তি', 'জীবের কৌশল কাজে লাগানোর ধারণা।'),
  ('biology-prothom', 'bio-conservation', 12, 'জীবের পরিবেশ, বিস্তার ও সংরক্ষণ', 'উদ্ভিদ কোথায় থাকে এবং কীভাবে রক্ষা পায়।'),
  ('biology-ditiyo', 'bio2-diversity', 1, 'প্রাণীর বিভিন্নতা ও শ্রেণিবিন্যাস', 'প্রাণীকে পর্ব ও শ্রেণিতে ভাগ করার কাজ।'),
  ('biology-ditiyo', 'bio2-introduction', 2, 'প্রাণীর পরিচিতি', 'হাইড্রা, ঘাসফড়িং ও রুই মাছের গঠন চেনা।'),
  ('biology-ditiyo', 'bio2-digestion', 3, 'মানব শারীরতত্ত্ব: পরিপাক ও শোষণ', 'খাদ্য ভাঙা ও শোষণের পথ।'),
  ('biology-ditiyo', 'bio2-blood', 4, 'মানব শারীরতত্ত্ব: রক্ত ও সঞ্চালন', 'রক্তের উপাদান ও হৃৎপিণ্ডের কাজ।'),
  ('biology-ditiyo', 'bio2-respiration', 5, 'মানব শারীরতত্ত্ব: শ্বাসক্রিয়া ও শ্বসন', 'শ্বাস নেওয়া ও কোষে শক্তি ছাড়ার পথ।'),
  ('biology-ditiyo', 'bio2-excretion', 6, 'মানব শারীরতত্ত্ব: বর্জ্য ও নিষ্কাশন', 'দেহ থেকে বর্জ্য বের করার পথ।'),
  ('biology-ditiyo', 'bio2-locomotion', 7, 'মানব শারীরতত্ত্ব: চলন ও অঙ্গচালনা', 'হাড়, পেশি ও সন্ধির কাজ।'),
  ('biology-ditiyo', 'bio2-coordination', 8, 'মানব শারীরতত্ত্ব: সমন্বয় ও নিয়ন্ত্রণ', 'স্নায়ু, ইন্দ্রিয় ও হরমোনের সমন্বয়।'),
  ('biology-ditiyo', 'bio2-continuity', 9, 'মানব জীবনের ধারাবাহিকতা', 'প্রজনন ও বংশের ধারা বজায় রাখার পথ।'),
  ('biology-ditiyo', 'bio2-defense', 10, 'মানবদেহের প্রতিরক্ষা', 'দেহ কীভাবে রোগের বিরুদ্ধে দাঁড়ায়।'),
  ('biology-ditiyo', 'bio2-genetics', 11, 'জিনতত্ত্ব ও বিবর্তন', 'বৈশিষ্ট্যের উত্তরাধিকার ও প্রজাতির বদল।'),
  ('biology-ditiyo', 'bio2-behavior', 12, 'প্রাণীর আচরণ', 'সহজাত ও শেখা আচরণ চেনা।')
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
