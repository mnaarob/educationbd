export function PageHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
      <h1 className="font-serif text-[1.65rem] leading-[1.25] font-bold tracking-[-0.03em] text-ink sm:text-[1.85rem]">
        {title}
      </h1>
      {subtitle ? <p className="mt-3 text-[0.98rem] leading-7 text-body">{subtitle}</p> : null}
    </div>
  );
}

export function SetupNotice() {
  return (
    <p className="mx-auto max-w-xl text-center leading-8 text-body">
      অধ্যায়ের তালিকা এখনো ডেটাবেসে নেই। Supabase-এর SQL editor-এ মাইগ্রেশন ফাইলটি চালালে এই পাতা ভরে যাবে।
    </p>
  );
}
