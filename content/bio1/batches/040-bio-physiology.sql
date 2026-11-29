insert into public.topics (chapter_id, slug, title_bn, body_md, sort_order, published)
select c.id, v.slug, v.title_bn, v.body_md, v.sort_order::int, v.published::boolean
from (values
('bio-physiology', 'bio1-ethylene', 'ইথিলিন', $bio1md$![ইথিলিন](/diagrams/bio1/bio1-ethylene.svg)

ইথিলিন গ্যাস। অন্য হরমোন তরল হিসেবে চলে, এটা বাতাসে ছড়ায়। পাকা ফল বানায় এবং পাশের কাঁচা ফলকেও পাকায়। তাই একটি পাকা কলা পুরো ঝুড়িকে পাকিয়ে দেয়।

পাতা ও ফুল ঝরাতে ডাঁটার গোড়ায় ভাঙনের স্তর জাগায়। চারা মাটির নিচে বাধা পেলে ইথিলিনে কাণ্ড খাটো ও মোটা হয়, বাধা এড়িয়ে বেরোতে সুবিধা। ফল পাকানোর ঘরে নিয়ন্ত্রিত গ্যাস ব্যবহার হয়।

গ্যাস বলে ঢাকনা খোলা রাখলে প্রভাব কমে। পরীক্ষায় পাকা ফলের পাশে কাঁচা ফল রাখলে পাক ধরে, এটাই সহজ প্রমাণ।

## মনে রাখো

- একমাত্র গ্যাস হরমোন।
- ফল পাকায়।
- পাতা ঝরাতে সাহায্য করে।
- একটি পাকা ফল পাশের ফল পাকায়।
$bio1md$, 25, true),
('bio-physiology', 'bio1-aba', 'অ্যাবসিসিক অ্যাসিড', $bio1md$![অ্যাবসিসিক অ্যাসিড](/diagrams/bio1/bio1-aba.svg)

অ্যাবসিসিক অ্যাসিড বৃদ্ধি থামানোর হরমোন। খরা বা ঠান্ডায় পাতায় বাড়ে। রক্ষীকোষ থেকে পটাশিয়াম বের করে পত্ররন্ধ্র বন্ধ করে, তাই পানি বাঁচে।

বীজের সুপ্তাবস্থা ধরে রাখে, যাতে বৃষ্টির আগে অঙ্কুর না হয়। জিবেরেলিন জাগায়, এই হরমোন ঘুম করায়। কুঁড়ির আঁশ ও পাতা ঝরাতেও ভূমিকা আছে। নামে অ্যাবসিশন থাকলেও পাতা ঝরানোর প্রধান গ্যাস ইথিলিন।

চাপের সময় গাছ বাড়া বন্ধ করে বাঁচাকে গুরুত্ব দেয়। তাই একে স্ট্রেস হরমোন বলা হয়। বৃদ্ধির হরমোনের উল্টো দিকের উত্তরে এই নামটা আসে।

## মনে রাখো

- খরায় রন্ধ্র বন্ধ করে।
- বীজকে সুপ্ত রাখে।
- জিবেরেলিনের বিপরীত।
- পাতা ঝরানোর প্রধান গ্যাস ইথিলিন।
$bio1md$, 26, true)
) as v(chapter_slug, slug, title_bn, body_md, sort_order, published)
join public.chapters c on c.slug = v.chapter_slug
join public.papers p on p.id = c.paper_id and p.slug = 'biology-prothom'
on conflict (slug) do update
set chapter_id = excluded.chapter_id,
    title_bn = excluded.title_bn,
    body_md = excluded.body_md,
    sort_order = excluded.sort_order,
    published = excluded.published;
