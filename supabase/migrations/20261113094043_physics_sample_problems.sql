-- Original sample problems for HSC Physics, first paper, chapters 1 and 2.
-- Idempotent: chapter ids are resolved by slug, and slugs do not duplicate on rerun.

insert into public.problems (
  chapter_id,
  slug,
  title_bn,
  reference_label,
  statement_md,
  hint_md,
  solution_md,
  sort_order,
  published
)
select
  chapters.id,
  'sample-cube-density',
  'ঘনকের ঘনত্ব',
  'নমুনা',
  $p1_statement$একটি ধাতব ঘনকের বাহুর দৈর্ঘ্য ও ভর মাপা হয়েছে। ঘনত্বকে কিলোগ্রাম প্রতি ঘনমিটারে নির্ণয় করো।

$$
a = 2.50\,\mathrm{cm}, \qquad m = 48.75\,\mathrm{g}
$$
$p1_statement$,
  $p1_hint$দৈর্ঘ্যকে মিটারে এবং ভরকে কিলোগ্রামে নাও। ঘনত্ব $\rho = m/a^3$।$p1_hint$,
  $p1_solution$বাহুর দৈর্ঘ্যকে মিটারে নিই।

$$
a = 2.50\,\mathrm{cm} = 2.50 \times 10^{-2}\,\mathrm{m} = 0.0250\,\mathrm{m}
$$

আয়তন,

$$
V = a^3 = (0.0250)^3 = 1.5625 \times 10^{-5}\,\mathrm{m^3}
$$

ভর,

$$
m = 48.75\,\mathrm{g} = 4.875 \times 10^{-2}\,\mathrm{kg}
$$

তাই ঘনত্ব,

$$
\rho = \frac{m}{V} = \frac{4.875 \times 10^{-2}}{1.5625 \times 10^{-5}} = 3120\,\mathrm{kg\,m^{-3}}
$$
$p1_solution$,
  1,
  true
from public.chapters
join public.papers on papers.id = chapters.paper_id
where papers.slug = 'prothom'
  and chapters.slug = 'voutojagat'
on conflict (slug) do update
set
  chapter_id = excluded.chapter_id,
  title_bn = excluded.title_bn,
  reference_label = excluded.reference_label,
  statement_md = excluded.statement_md,
  hint_md = excluded.hint_md,
  solution_md = excluded.solution_md,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.problems (
  chapter_id,
  slug,
  title_bn,
  reference_label,
  statement_md,
  hint_md,
  solution_md,
  sort_order,
  published
)
select
  chapters.id,
  'sample-pressure-dimension',
  'চাপের মাত্রা',
  'নমুনা',
  $p2_statement$চাপের মাত্রা নির্ণয় করো। তারপর দেখাও যে নিচের সমীকরণ মাত্রিকভাবে সামঞ্জস্যপূর্ণ। এখানে $P$ চাপ, $\rho$ ঘনত্ব, $g$ অভিকর্ষজ ত্বরণ এবং $h$ উচ্চতা।

$$
P = \rho g h
$$
$p2_statement$,
  $p2_hint$চাপ হলো ক্ষেত্রফল প্রতি বল। বলের মাত্রা $\mathrm{MLT^{-2}}$।$p2_hint$,
  $p2_solution$বলের মাত্রা $\mathrm{MLT^{-2}}$ এবং ক্ষেত্রফলের মাত্রা $\mathrm{L^2}$। সুতরাং চাপের মাত্রা,

$$
[P] = \frac{[F]}{[A]} = \frac{\mathrm{MLT^{-2}}}{\mathrm{L^2}} = \mathrm{ML^{-1}T^{-2}}
$$

ডানপক্ষের মাত্রা,

$$
[\rho g h] = (\mathrm{ML^{-3}})(\mathrm{LT^{-2}})(\mathrm{L}) = \mathrm{ML^{-1}T^{-2}}
$$

দুই পাশের মাত্রা একই, তাই সমীকরণটি মাত্রিকভাবে সামঞ্জস্যপূর্ণ। মাত্রা মিললেই সমীকরণটি সত্য প্রমাণিত হয় না; শুধু বোঝা যায় যে দুই পাশ একই ভৌত রাশি বহন করে।
$p2_solution$,
  2,
  true
from public.chapters
join public.papers on papers.id = chapters.paper_id
where papers.slug = 'prothom'
  and chapters.slug = 'voutojagat'
on conflict (slug) do update
set
  chapter_id = excluded.chapter_id,
  title_bn = excluded.title_bn,
  reference_label = excluded.reference_label,
  statement_md = excluded.statement_md,
  hint_md = excluded.hint_md,
  solution_md = excluded.solution_md,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.problems (
  chapter_id,
  slug,
  title_bn,
  reference_label,
  statement_md,
  hint_md,
  solution_md,
  sort_order,
  published
)
select
  chapters.id,
  'sample-sphere-volume-error',
  'গোলকের আয়তনে শতকরা ত্রুটি',
  'নমুনা',
  $p3_statement$একটি নিরেট গোলকের ব্যাসার্ধ মাপা হয়েছে। আয়তন নির্ণয়ে শতকরা ত্রুটি কত?

$$
r = (4.20 \pm 0.02)\,\mathrm{cm}
$$
$p3_statement$,
  $p3_hint$আয়তন $V = \dfrac{4}{3}\pi r^3$ হলে আপেক্ষিক ত্রুটি $\dfrac{\Delta V}{V} = 3\dfrac{\Delta r}{r}$।$p3_hint$,
  $p3_solution$গোলকের আয়তন $V = \dfrac{4}{3}\pi r^3$। ধ্রুবক $\dfrac{4}{3}\pi$ ত্রুটিতে যোগ করে না, আর $V$ ব্যাসার্ধের ঘনঘাতের সমানুপাতী। তাই

$$
\frac{\Delta V}{V} = 3\frac{\Delta r}{r}
$$

এখানে $\Delta r = 0.02\,\mathrm{cm}$ এবং $r = 4.20\,\mathrm{cm}$।

$$
\frac{\Delta V}{V} = 3 \times \frac{0.02}{4.20} = 3 \times \frac{1}{210} = \frac{1}{70}
$$

শতকরা ত্রুটি,

$$
\frac{\Delta V}{V} \times 100\% = \frac{10}{7}\% \approx 1.43\%
$$
$p3_solution$,
  3,
  true
from public.chapters
join public.papers on papers.id = chapters.paper_id
where papers.slug = 'prothom'
  and chapters.slug = 'voutojagat'
on conflict (slug) do update
set
  chapter_id = excluded.chapter_id,
  title_bn = excluded.title_bn,
  reference_label = excluded.reference_label,
  statement_md = excluded.statement_md,
  hint_md = excluded.hint_md,
  solution_md = excluded.solution_md,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.problems (
  chapter_id,
  slug,
  title_bn,
  reference_label,
  statement_md,
  hint_md,
  solution_md,
  sort_order,
  published
)
select
  chapters.id,
  'sample-vector-magnitude',
  'উপাংশ থেকে মান ও দিক',
  'নমুনা',
  $p4_statement$একটি সরণ ভেক্টরের উপাংশ নিচে দেওয়া আছে। ভেক্টরটির মান এবং ধনাত্মক x-অক্ষের সঙ্গে কোণ নির্ণয় করো।

$$
A_x = 8\,\mathrm{m}, \qquad A_y = -6\,\mathrm{m}
$$
$p4_statement$,
  $p4_hint$মান $\sqrt{A_x^2 + A_y^2}$। $A_y$ ঋণাত্মক বলে কোণটি চতুর্থ পাদে।$p4_hint$,
  $p4_solution$মান,

$$
A = \sqrt{A_x^2 + A_y^2} = \sqrt{8^2 + (-6)^2} = \sqrt{64 + 36} = \sqrt{100} = 10\,\mathrm{m}
$$

ধনাত্মক $x$-অক্ষ থেকে কোণ,

$$
\theta = \tan^{-1}\left(\frac{A_y}{A_x}\right) = \tan^{-1}\left(\frac{-6}{8}\right) = \tan^{-1}(-0.75)
$$

$\tan^{-1}(0.75) \approx 36.9^\circ$। $A_x$ ধনাত্মক এবং $A_y$ ঋণাত্মক, তাই ভেক্টরটি চতুর্থ পাদে। ধনাত্মক $x$-অক্ষের নিচে কোণ,

$$
\theta \approx -36.9^\circ
$$
$p4_solution$,
  1,
  true
from public.chapters
join public.papers on papers.id = chapters.paper_id
where papers.slug = 'prothom'
  and chapters.slug = 'vector'
on conflict (slug) do update
set
  chapter_id = excluded.chapter_id,
  title_bn = excluded.title_bn,
  reference_label = excluded.reference_label,
  statement_md = excluded.statement_md,
  hint_md = excluded.hint_md,
  solution_md = excluded.solution_md,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.problems (
  chapter_id,
  slug,
  title_bn,
  reference_label,
  statement_md,
  hint_md,
  solution_md,
  sort_order,
  published
)
select
  chapters.id,
  'sample-two-force-resultant',
  'দুটি লম্ব বলের লব্ধি',
  'নমুনা',
  $p5_statement$একটি বস্তুর ওপর দুটি বল কাজ করছে। প্রথম বল ধনাত্মক x-অক্ষ বরাবর এবং দ্বিতীয় বল ধনাত্মক y-অক্ষ বরাবর। লব্ধি বলের মান ও দিক নির্ণয় করো।

$$
F_1 = 12\,\mathrm{N}, \qquad F_2 = 5\,\mathrm{N}
$$
$p5_statement$,
  $p5_hint$পরস্পর লম্ব দুটি ভেক্টরের লব্ধি $R = \sqrt{F_1^2 + F_2^2}$।$p5_hint$,
  $p5_solution$দুটি বল পরস্পর লম্ব, তাই লব্ধির উপাংশ সরাসরি বল দুটি।

$$
R_x = 12\,\mathrm{N}, \qquad R_y = 5\,\mathrm{N}
$$

লব্ধির মান,

$$
R = \sqrt{12^2 + 5^2} = \sqrt{144 + 25} = \sqrt{169} = 13\,\mathrm{N}
$$

ধনাত্মক $x$-অক্ষ থেকে $y$-অক্ষের দিকে কোণ,

$$
\theta = \tan^{-1}\left(\frac{R_y}{R_x}\right) = \tan^{-1}\left(\frac{5}{12}\right) \approx 22.6^\circ
$$

লব্ধি $13\,\mathrm{N}$ এবং এটি ধনাত্মক $x$-অক্ষের সঙ্গে প্রায় $22.6^\circ$ কোণ করে।
$p5_solution$,
  2,
  true
from public.chapters
join public.papers on papers.id = chapters.paper_id
where papers.slug = 'prothom'
  and chapters.slug = 'vector'
on conflict (slug) do update
set
  chapter_id = excluded.chapter_id,
  title_bn = excluded.title_bn,
  reference_label = excluded.reference_label,
  statement_md = excluded.statement_md,
  hint_md = excluded.hint_md,
  solution_md = excluded.solution_md,
  sort_order = excluded.sort_order,
  published = excluded.published;

insert into public.problems (
  chapter_id,
  slug,
  title_bn,
  reference_label,
  statement_md,
  hint_md,
  solution_md,
  sort_order,
  published
)
select
  chapters.id,
  'sample-unit-vector-scale',
  'একক ভেক্টর',
  'নমুনা',
  $p6_statement$নিচের সরণ ভেক্টরের একক ভেক্টর নির্ণয় করো। একই দিকে দশ মিটার মানের ভেক্টরটিও লেখো।

$$
\vec{r} = (3\hat{\imath} - 4\hat{\jmath})\,\mathrm{m}
$$
$p6_statement$,
  $p6_hint$একক ভেক্টর $\hat{r} = \vec{r}/|\vec{r}|$। চাওয়া ভেক্টর হলো এই একক ভেক্টরের $10\,\mathrm{m}$ গুণ।$p6_hint$,
  $p6_solution$সরণের মান,

$$
|\vec{r}| = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = \sqrt{25} = 5\,\mathrm{m}
$$

একক ভেক্টর,

$$
\hat{r} = \frac{\vec{r}}{|\vec{r}|} = \frac{3}{5}\hat{\imath} - \frac{4}{5}\hat{\jmath}
$$

একই দিকে $10\,\mathrm{m}$ মানের ভেক্টর,

$$
\vec{R} = (10\,\mathrm{m})\,\hat{r} = (6\hat{\imath} - 8\hat{\jmath})\,\mathrm{m}
$$
$p6_solution$,
  3,
  true
from public.chapters
join public.papers on papers.id = chapters.paper_id
where papers.slug = 'prothom'
  and chapters.slug = 'vector'
on conflict (slug) do update
set
  chapter_id = excluded.chapter_id,
  title_bn = excluded.title_bn,
  reference_label = excluded.reference_label,
  statement_md = excluded.statement_md,
  hint_md = excluded.hint_md,
  solution_md = excluded.solution_md,
  sort_order = excluded.sort_order,
  published = excluded.published;
