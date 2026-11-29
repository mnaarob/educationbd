-- Place unit-vector hats on dotless i and j. Idempotent: each slug is set to the corrected markdown.

update public.problems
set
  statement_md = $statement$নিচের সরণ ভেক্টরের একক ভেক্টর নির্ণয় করো। একই দিকে দশ মিটার মানের ভেক্টরটিও লেখো।

$$
\vec{r} = (3\hat{\imath} - 4\hat{\jmath})\,\mathrm{m}
$$
$statement$,
  solution_md = $solution$সরণের মান,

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
$solution$
where slug = 'sample-unit-vector-scale';
