insert into public.topics (chapter_id, slug, title_bn, body_md, sort_order, published)
select c.id, v.slug, v.title_bn, v.body_md, v.sort_order::int, v.published::boolean
from (values
('bio-algae-fungi', 'bio1-lichen', 'লাইকেন', $bio1md$![লাইকেন](/diagrams/bio1/bio1-lichen.svg)

লাইকেন একটি জীব নয়, দুই জীবের একত্র বাস। একটি অংশীদার শৈবাল, অন্যটি ছত্রাক। শৈবালের ক্লোরোফিল খাদ্য বানায়। ছত্রাকের হাইফা শৈবালকে ঘিরে রাখে, পানি ও খনিজ আটকে রাখে এবং শুকনো বাতাস থেকে আড়াল দেয়। দুজনেই লাভবান, তাই এই সম্পর্কের নাম পারস্পরিক সহযোগ। শৈবালকে সরিয়ে নিলে ছত্রাক নিজে খাদ্য বানাতে পারে না। আলাদা থাকলে দুজনের এই দেহ গড়ে না।

চেহারা তিন রকম। ক্রাস্টোজ লাইকেন পাথর বা বাকলের গায়ে পাতলা খোসার মতো লেগে থাকে, আলাদা করে তোলা কঠিন। ফোলিওজ লাইকেন চ্যাপ্টা পাতার মতো, কিনারা একটু ওঠে। ফ্রুটিকোজ লাইকেন ঝোপ বা ঝুলন্ত সুতোর মতো ডালপালা গড়ে। তিন চেহারাতেই ভেতরে শৈবাল ও ছত্রাক মেশানো থাকে। বাইরের রূপ দেখে ভেতরের জোড়া বদলায় না।

খালি পাথরে মাটি না থাকলেও লাইকেন বসতে পারে। এটি পথিকৃৎ। ছত্রাক পাথরের গা ক্ষয় করে, মরা লাইকেন পচে সামান্য জৈব পদার্থ জমায়। পরে মস ও ছোট গাছ সেই স্তরে বাঁচার সুযোগ পায়। বায়ু খুব খারাপ হলে কিছু লাইকেন কমে যায়। শৈবাল যোগ ছত্রাক, পারস্পরিক সহযোগ, তিন রূপ ও পথিকৃৎ স্বভাব—লাইকেনের মূল কথা এই চারটি।

## মনে রাখো

- লাইকেন শৈবাল ও ছত্রাকের একত্র বাস।
- শৈবাল খাদ্য দেয়, ছত্রাক আশ্রয় ও পানি দেয়।
- রূপ তিনটি: ক্রাস্টোজ, ফোলিওজ, ফ্রুটিকোজ।
- খালি পাথরে পথিকৃৎ হিসেবে আগে বসে।
$bio1md$, 16, true)
) as v(chapter_slug, slug, title_bn, body_md, sort_order, published)
join public.chapters c on c.slug = v.chapter_slug
join public.papers p on p.id = c.paper_id and p.slug = 'biology-prothom'
on conflict (slug) do update
set chapter_id = excluded.chapter_id,
    title_bn = excluded.title_bn,
    body_md = excluded.body_md,
    sort_order = excluded.sort_order,
    published = excluded.published;
