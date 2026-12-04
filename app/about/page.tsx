import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[751px]">
      <h1 className="font-serif text-[1.75rem] leading-tight font-bold tracking-[-0.03em] text-ink">
        About
      </h1>
      <div className="mt-8 space-y-5 text-[1.02rem] leading-8">
        <p>
          পদার্থ এইচএসসির সমাধান রাখার জায়গা। বাংলা, ইংরেজি, গণিত, পদার্থবিজ্ঞান, রসায়ন ও জীববিজ্ঞান — ছয়টি বিষয়ের পত্র ও অধ্যায় খোলা আছে। পদার্থবিজ্ঞানে প্রথম পত্রের দশটি অধ্যায় আর দ্বিতীয় পত্রের এগারোটি অধ্যায়, এনসিটিবির যে ক্রমে পড়ানো হয় সেই ক্রমে।
        </p>
        <p>
          প্রতিটি সমস্যায় আগে প্রশ্ন। নিজে করার পর সংকেত খোলা যায়, তারপর পুরো সমাধান। সমাধান বাংলায়, আর সমীকরণগুলো আলাদা করে বসানো।
        </p>
        <p>
          অ্যাকাউন্ট খোলার সময় জানতে চাওয়া হয় কোন পরীক্ষার জন্য পড়া হচ্ছে: এইচএসসি, এসএসসি, বিসিএস, না মেডিকেল ভর্তি। এখন সমাধান আছে এইচএসসিতে। কোন সমস্যা শেষ হয়েছে, কোনটা বুকমার্কে আছে, আর শেষবার কোনটা খোলা হয়েছিল — সেটা অগ্রগতির পাতায় থাকে।
        </p>
        <p>
          সমস্যা যোগ করেন সম্পাদক। প্রকাশের আগে খসড়া থাকে, তাই আধা-লেখা সমাধান কেউ দেখে না।
        </p>
        <p>
          <Link href="/subject/physics" className="text-accent no-underline hover:underline">পদার্থবিজ্ঞান</Link>
          {" থেকে শুরু করুন, অথবা "}
          <Link href="/auth" className="text-accent no-underline hover:underline">Sign in</Link>
          {" করে নিজের খাতা খুলুন।"}
        </p>
      </div>
    </main>
  );
}
